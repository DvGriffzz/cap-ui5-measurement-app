sap.ui.define(["./BaseController"], function (BaseController) {
	"use strict";

	return BaseController.extend("com.testo.measurement.controller.Shell", {
		onInit: function () {
			this.getView().addStyleClass(this.getOwnerComponent().getContentDensityClass());
			this.byId("sideNavigation").setSelectedKey("dashboard");
		},

		onToggleSideNav: function () {
			var oToolPage = this.byId("toolPage");
			oToolPage.setSideExpanded(!oToolPage.getSideExpanded());
		},

		onNavItemSelect: function (oEvent) {
			var sKey = oEvent.getParameter("item").getKey();
			this.getRouter().navTo(sKey);
		}
	});
});
