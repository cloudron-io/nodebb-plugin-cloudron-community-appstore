'use strict';

(async () => {
	const hooks = await app.require('hooks');

	// Harmony has no widget area inside the profile stats, so move the app cards there from the about-me area
	hooks.on('action:ajaxify.end', () => {
		if (ajaxify.data.template.name !== 'account/profile') {
			return;
		}
		const apps = document.querySelector('[data-widget-area] .community-appstore-apps');
		const statsRow = document.querySelector('.account-stats > .row');
		if (apps && statsRow) {
			statsRow.append(...apps.querySelectorAll('.stat'));
			apps.remove();
		}
	});
})();
