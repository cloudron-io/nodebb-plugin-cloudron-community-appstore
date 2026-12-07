'use strict';

const crypto = require('crypto');

const nconf = require.main.require('nconf');
const winston = require.main.require('winston');

const meta = require.main.require('./src/meta');
const user = require.main.require('./src/user');
const utils = require.main.require('./src/utils');

const MAX_EMAILS = 500;

const lookup = module.exports;

function isAuthorized(header, secret) {
	if (!secret || typeof header !== 'string' || !header.startsWith('Bearer ')) {
		return false;
	}
	const given = crypto.createHash('sha256').update(header.slice(7)).digest();
	const expected = crypto.createHash('sha256').update(secret).digest();
	return crypto.timingSafeEqual(given, expected);
}

function absoluteUrl(value) {
	if (!value) {
		return '';
	}
	try {
		return new URL(value, `${nconf.get('url')}/`).href;
	} catch (_err) {
		return '';
	}
}

// Same rules as getCustomUserFields() in src/controllers/accounts/helpers.js for a guest viewer
function publicLinks(userData, linkFields) {
	const reputationDisabled = !!meta.config['reputation:disabled'];
	return linkFields
		.filter(field => reputationDisabled || (parseInt(userData.reputation, 10) || 0) >= (parseInt(field['min:rep'], 10) || 0))
		.map(field => ({ key: field.key, value: String(userData[field.key] || '') }))
		.filter(link => link.value && utils.isSafeHref(link.value));
}

lookup.findUsers = async function (emails) {
	const uids = await user.getUidsByEmails(emails);
	const matches = emails.map((email, index) => ({ email, uid: uids[index] })).filter(match => match.uid);
	if (!matches.length) {
		return {};
	}

	const banned = await user.bans.isBanned(matches.map(match => match.uid));
	const active = matches.filter((_, index) => !banned[index]);

	const linkFields = (await user.customFields.getFields())
		.filter(field => field.type === 'input-link' && (field.visibility || 'all') === 'all');
	const fields = ['uid', 'username', 'userslug', 'picture', 'reputation', 'joindate', 'lastonline', ...linkFields.map(field => field.key)];
	const users = await user.getUsersFields(active.map(match => match.uid), fields);

	return Object.fromEntries(active.map((match, index) => {
		const userData = users[index];
		return [match.email, {
			uid: userData.uid,
			username: userData.username,
			userslug: userData.userslug,
			url: `${nconf.get('url')}/user/${encodeURIComponent(userData.userslug)}`,
			picture: absoluteUrl(userData.picture),
			reputation: parseInt(userData.reputation, 10) || 0,
			joindate: parseInt(userData.joindate, 10) || 0,
			lastonline: parseInt(userData.lastonline, 10) || 0,
			links: publicLinks(userData, linkFields),
		}];
	}));
};

lookup.handler = async function (req, res) {
	try {
		const settings = await meta.settings.get('community-appstore');
		if (!isAuthorized(req.get('authorization'), settings.apiSecret)) {
			return res.status(401).json({ error: 'unauthorized' });
		}

		const emails = req.body && req.body.emails;
		if (!Array.isArray(emails) || emails.length > MAX_EMAILS || !emails.every(email => typeof email === 'string' && email.length <= 254)) {
			return res.status(400).json({ error: `emails must be an array of at most ${MAX_EMAILS} strings` });
		}

		res.json({ users: await lookup.findUsers(emails) });
	} catch (err) {
		winston.error(`[plugin/community-appstore] lookup failed: ${err.stack}`);
		res.status(500).json({ error: 'internal error' });
	}
};
