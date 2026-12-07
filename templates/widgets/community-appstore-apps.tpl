<div class="community-appstore-apps mb-3">
	<h6 class="fw-semibold mb-2">{{tx("community-appstore:widget.title")}}</h6>
	<ul class="list-unstyled d-flex flex-column gap-2 mb-0">
		{{{ each apps }}}
		<li>
			<a class="d-flex align-items-center gap-2 text-reset text-decoration-none" href="{./url}" target="_blank" rel="noopener">
				<img class="community-appstore-icon rounded" src="{./iconUrl}" alt="" loading="lazy" />
				<span class="d-flex flex-column">
					<span class="fw-semibold">{./title}</span>
					{{{ if ./tagline }}}<span class="text-muted text-sm">{./tagline}</span>{{{ end }}}
				</span>
			</a>
		</li>
		{{{ end }}}
	</ul>
</div>
