'use strict';

const winston = require.main.require('winston');

const meta = require.main.require('./src/meta');
const cacheCreate = require.main.require('./src/cache/lru');

const REFRESH_INTERVAL_MS = 10 * 60 * 1000;
const MAX_AGE_MS = 24 * 60 * 60 * 1000;
const FETCH_TIMEOUT_MS = 5000;

// Entries expire MAX_AGE_MS after the last successful fetch, so failed refreshes keep serving the last good list until then
const cache = cacheCreate({
	name: 'community-appstore',
	max: 5,
	ttl: MAX_AGE_MS,
});

const store = module.exports;

store.getStoreUrl = async function () {
	const settings = await meta.settings.get('community-appstore');
	return String(settings.storeUrl || '').trim().replace(/\/+$/, '');
};

async function fetchApps(storeUrl) {
	const response = await fetch(`${storeUrl}/api/apps`, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
	if (!response.ok) {
		throw new Error(`GET ${storeUrl}/api/apps returned ${response.status}`);
	}
	const body = await response.json();
	if (!body || !Array.isArray(body.apps)) {
		throw new Error(`GET ${storeUrl}/api/apps returned no apps list`);
	}
	return body.apps;
}

async function refresh(storeUrl) {
	try {
		const apps = await fetchApps(storeUrl);
		cache.set(storeUrl, { apps, attemptedAt: Date.now() });
		return apps;
	} catch (err) {
		winston.warn(`[plugin/community-appstore] ${err.message}`);
		return null;
	}
}

async function getApps(storeUrl) {
	const entry = cache.get(storeUrl);
	if (!entry) {
		const apps = await refresh(storeUrl);
		if (apps) {
			return apps;
		}
		// Nothing good to serve: remember the failure so only one request per interval waits for the timeout
		cache.set(storeUrl, { apps: [], attemptedAt: Date.now() }, REFRESH_INTERVAL_MS);
		return [];
	}

	if (Date.now() - entry.attemptedAt >= REFRESH_INTERVAL_MS) {
		// Mutating the entry keeps its expiry and stops concurrent requests from starting the same refresh
		entry.attemptedAt = Date.now();
		refresh(storeUrl);
	}
	return entry.apps;
}

store.getAppsByUserslug = async function (userslug) {
	const storeUrl = await store.getStoreUrl();
	if (!storeUrl) {
		return [];
	}

	const apps = await getApps(storeUrl);
	return apps
		.filter(app => app && app.manifest && app.slug && app.maintainer && app.maintainer.userslug === userslug)
		.map(app => ({
			title: app.manifest.title,
			tagline: app.manifest.tagline || '',
			url: `${storeUrl}/app/${encodeURIComponent(app.slug)}`,
			iconUrl: `${storeUrl}/icons/${encodeURIComponent(app.slug)}`,
		}));
};
