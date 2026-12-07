'use strict';

import { save, load } from 'settings';

function generateSecret() {
	const bytes = new Uint8Array(32);
	crypto.getRandomValues(bytes);
	return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}

export function init() {
	load('community-appstore', $('.community-appstore-settings'));

	$('#generateSecret').on('click', () => {
		$('#apiSecret').val(generateSecret());
	});

	$('#save').on('click', () => {
		save('community-appstore', $('.community-appstore-settings'));
	});
}
