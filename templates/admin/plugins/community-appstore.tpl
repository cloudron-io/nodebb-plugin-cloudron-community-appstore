<form role="form" class="community-appstore-settings">
	<div class="row">
		<div class="col-sm-2 col-xs-12 settings-header">
			<h4>{{tx("community-appstore:admin.title")}}</h4>
		</div>
		<div class="col-sm-10 col-xs-12">
			<div class="alert alert-info">{{tx("community-appstore:admin.intro")}}</div>
			<div class="mb-3">
				<label class="form-label" for="storeUrl">{{tx("community-appstore:admin.store-url")}}</label>
				<input type="url" class="form-control" id="storeUrl" name="storeUrl" placeholder="https://apps.example.com" />
				<div class="form-text">{{tx("community-appstore:admin.store-url-help")}}</div>
			</div>
			<div class="mb-3">
				<label class="form-label" for="apiSecret">{{tx("community-appstore:admin.api-secret")}}</label>
				<div class="input-group">
					<input type="text" class="form-control font-monospace" id="apiSecret" name="apiSecret" autocomplete="off" />
					<button type="button" class="btn btn-outline-secondary" id="generateSecret">{{tx("community-appstore:admin.generate")}}</button>
				</div>
				<div class="form-text">{{tx("community-appstore:admin.api-secret-help")}}</div>
			</div>
		</div>
	</div>
	<hr/>
	<div class="row">
		<div class="col-sm-2 col-xs-12"></div>
		<div class="col-sm-10 col-xs-12">
			<button id="save" type="button" class="btn btn-primary btn-sm fw-semibold ff-secondary w-100 text-center text-nowrap">{{tx("admin/admin:save-changes")}}</button>
		</div>
	</div>
</form>
