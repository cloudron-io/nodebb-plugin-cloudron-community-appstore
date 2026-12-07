<div class="community-appstore-apps container mb-5">
	<div class="row row-cols-2 row-cols-xl-3 row-cols-xxl-4 g-2">
		{{{ each apps }}}
		<div class="stat">
			<a class="align-items-center justify-content-center card card-header p-3 border-0 rounded-1 h-100 gap-2 text-reset text-decoration-none" href="{./url}" title="{./tagline}" target="_blank" rel="noopener">
				<span class="stat-label text-xs fw-semibold"><i class="text-muted fa-solid fa-cube"></i> <span>{{tx("community-appstore:widget.label")}}</span></span>
				<img class="community-appstore-icon" src="{./iconUrl}" alt="" loading="lazy" />
				<span class="text-center text-break w-100 px-2 fs-6 ff-secondary">{./title}</span>
			</a>
		</div>
		{{{ end }}}
	</div>
</div>
