sap.ui.define(["./BaseController", "sap/ui/model/json/JSONModel", "sap/ui/model/Sorter"], function (BaseController, JSONModel, Sorter) {
    "use strict";

    return BaseController.extend("com.testo.measurement.controller.Dashboard", {
        onInit: function () {
            var oViewModel = new JSONModel({
                deviceCount: 0,
                measurementCount: 0,
                latestValue: "-",
                latestDevice: "-",
                latestTimestamp: "-"
            });
            this.getView().setModel(oViewModel, "dashboard");
            this.getOwnerComponent().getRouter().getRoute("dashboard")
                .attachPatternMatched(this._loadStats, this);
        },

        _loadStats: function () {
            var oModel = this.getView().getModel();

            // Count Devices
            var oDeviceBinding = oModel.bindList("/Devices");
            oDeviceBinding.requestContexts().then(function (aContexts) {
                this.getView().getModel("dashboard").setProperty("/deviceCount", aContexts.length);
            }.bind(this));

            // Count Measurements + get latest
            var oMeasurementBinding = oModel.bindList("/Measurements", null,
                [new Sorter("timestamp", true)]);
            
            oMeasurementBinding.requestContexts().then(function (aContexts){
                var oDashboard = this.getView().getModel("dashboard");
                oDashboard.setProperty("/measurementCount", aContexts.length);

                if(aContexts.length > 0) {
                    var oLatest = aContexts[0].getObject();
                    oDashboard.setProperty("/latestValue", oLatest.value);
                    var oDate = new Date(oLatest.timestamp);
                    var sFormatted = oDate.toLocaleDateString("en-GB") + " " + oDate.toLocaleTimeString("en-GB", {hour: '2-digit', minute: '2-digit'});
                    oDashboard.setProperty("/latestTimestamp", sFormatted);
                }
            }.bind(this));
        }
    });
});