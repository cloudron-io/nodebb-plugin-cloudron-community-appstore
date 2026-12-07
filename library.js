'use strict';

const routeHelpers = require.main.require('./src/routes/helpers');
const webserver = require.main.require('./src/webserver');

const lookup = require('./lib/lookup');
const store = require('./lib/store');

const plugin = {};

plugin.init = async ({ router }) => {
	routeHelpers.setupAdminPageRoute(router, '/admin/plugins/community-appstore', renderAdminPage);
	// Server-to-server endpoint, deliberately outside /api/v3 so no session or CSRF middleware runs
	router.post('/api/community-appstore/lookup', lookup.handler);
};

plugin.addAdminNavigation = (header) => {
	header.plugins.push({
		route: '/plugins/community-appstore',
		icon: 'fa-cubes',
		name: 'Community Appstore',
	});
	return header;
};

plugin.defineWidgets = (widgets) => {
	widgets.push({
		widget: 'community_appstore_apps',
		name: 'Community Appstore apps',
		description: 'Lists the Community Appstore apps of the profile owner. Place it in a profile widget area.',
		content: '',
	});
	return widgets;
};

plugin.renderAppsWidget = async (widget) => {
	const userslug = widget.templateData && widget.templateData.userslug;
	const apps = userslug ? await store.getAppsByUserslug(userslug) : [];
	widget.html = apps.length ?
		await webserver.app.renderAsync('widgets/community-appstore-apps', { apps }) :
		'';
	return widget;
};

function renderAdminPage(req, res) {
	res.render('admin/plugins/community-appstore', { title: 'Community Appstore' });
}

module.exports = plugin;
