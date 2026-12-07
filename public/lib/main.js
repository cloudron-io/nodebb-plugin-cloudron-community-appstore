'use strict';

(async () => {
	const hooks = await app.require('hooks');

	// Harmony has no widget area below the profile stats, so move the section there from the about-me area
	hooks.on('action:ajaxify.end', () => {
		if (ajaxify.data.template.name !== 'account/profile') {
			return;
		}
		const apps = document.querySelector('[data-widget-area] .community-appstore-apps');
		const stats = document.querySelector('.account-stats');
		if (apps && stats) {
			stats.after(apps);
		}
	});
})();
