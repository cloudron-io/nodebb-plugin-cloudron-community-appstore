<div class="community-appstore-apps container mb-5">
	<h3 class="fs-5 fw-semibold mb-3"><i class="text-muted fa-solid fa-cubes me-1"></i> {{tx("community-appstore:widget.title")}}</h3>
	<div class="row row-cols-2 row-cols-xl-3 row-cols-xxl-4 g-2">
		{{{ each apps }}}
		<div class="stat">
			<a class="align-items-center justify-content-center card card-header p-3 border-0 rounded-1 h-100 gap-2 text-reset text-decoration-none" href="{./url}" target="_blank" rel="noopener">
				<img class="community-appstore-icon" src="{./iconUrl}" alt="" loading="lazy" />
				<span class="text-center text-break w-100 px-2 fs-6 ff-secondary">{./title}</span>
				{{{ if ./tagline }}}<span class="community-appstore-tagline text-center text-xs text-muted w-100 px-2">{./tagline}</span>{{{ end }}}
			</a>
		</div>
		{{{ end }}}
	</div>
</div>
