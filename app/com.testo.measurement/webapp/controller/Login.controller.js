sap.ui.define(["./BaseController", "sap/m/MessageToast"], function (BaseController, MessageToast) {
	"use strict";

	return BaseController.extend("com.testo.measurement.controller.Login", {
		onInit: function () {
            this.getView().addStyleClass(this.getOwnerComponent().getContentDensityClass());
        },

        onLogin: function () {
            var sUsername = this.byId("username").getValue();
            var sPassword = this.byId("password").getValue();

            fetch("/odata/v4/measurement/currentUser()", {
				headers: {
                    "Authorization": "Basic " + btoa(sUsername + ":" + sPassword),
					"Content-Type": "application/json"
				}
			})
            .then((oResponse) => {
                if(oResponse.ok) {
                    oResponse.json().then((oData) => {
                        var oUserModel = this.getOwnerComponent().getModel("currentUser");
                        oUserModel.setProperty("/user", oData.user);
                        oUserModel.setProperty("/isAdmin", !!oData.roles["admin"]);
                        oUserModel.setProperty("/isWorker", !!oData.roles["worker"]);
                        oUserModel.setProperty("/isViewer", !!oData.roles["viewer"]);
                        oUserModel.setProperty("/canEditMeasurements", !!oData.roles["admin"] || !!oData.roles["worker"]);
                        this.getRouter().navTo("dashboard");
                    })
                } else {
                    MessageToast.show("Invalid username or password");
                }
            })
        }
	});
});