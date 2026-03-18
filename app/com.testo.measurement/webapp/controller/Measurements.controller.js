sap.ui.define(["./BaseController", "sap/ui/core/ListItem", "sap/ui/model/json/JSONModel"], function (BaseController, ListItem, JSONModel) {
    "use strict";

    return BaseController.extend("com.testo.measurement.controller.Measurements", {
        onInit: function () {
            var oViewModel = new JSONModel({deleteVisible: false});
            this.getView().setModel(oViewModel, "measurements");	

            this.getOwnerComponent().getRouter().getRoute("measurements")
                .attachPatternMatched(this._onRouteMatched, this);
        },

        _onRouteMatched: function () {
            this.byId("measurementsTable").getBinding("items").refresh();
            var oSelect = this.byId("deviceSelect");
            oSelect.bindItems({
                path: "/Devices",
                template: new ListItem({
                    key: "{ID}",
                    text: "{name}"
                })
            });
        },

        onOpenAddDialog: function () {
            this.byId("addMeasurementDialog").open();
        },

        onCloseAddDialog: function () {
            this.byId("addMeasurementDialog").close();
        },

        onAddMeasurement: function () {
            var oValueInput = this.byId("measurementValue");
            var oTimestamp = this.byId("measurementTimestamp");
            var oDeviceSelect = this.byId("deviceSelect");

            var fValue = parseFloat(oValueInput.getValue());
            var sTimestamp = oTimestamp.getValue();
            var sDeviceId = oDeviceSelect.getSelectedKey();

            var bValid = true;

			if (isNaN(fValue) || oValueInput.getValue() === "") {
        		oValueInput.setValueState("Error");
        		oValueInput.setValueStateText("Value is required");
        		bValid = false;
    		} else {
        		oValueInput.setValueState("None");
    		}

            if (!sTimestamp){
                oTimestamp.setValueState("Error");
                oTimestamp.setValueStateText("Timestamp is required");
        		bValid = false;
            } else {
                oTimestamp.setValueState("None");
            }

            if (!sDeviceId) {
                oDeviceSelect.setValueState("Error");
                oDeviceSelect.setValueStateText("Device is required");
                bValid = false;
            } else {
                oDeviceSelect.setValueState("None");
            }

            if(!bValid) return;
            
            var oBinding = this.byId("measurementsTable").getBinding("items");

			oBinding.create({
				value: fValue,
				timestamp: sTimestamp,
                device_ID: sDeviceId
			});

            this.byId("measurementValue").setValue("");
            this.byId("measurementTimestamp").setDateValue(null);
            this.byId("deviceSelect").setSelectedItem(null);

            this.byId("addMeasurementDialog").close();
        },

        onSelectionChange: function () {
            var oTable = this.byId("measurementsTable");
            var bSelected = !!oTable.getSelectedItem();
            var bCanEdit = this.getOwnerComponent().getModel("currentUser").getProperty("/canEditMeasurements");
            this.getView().getModel("measurements").setProperty("/deleteVisible", bSelected && bCanEdit);
        },

        onDeleteMeasurement: function () {
            var oTable = this.byId("measurementsTable");
			var oToDelete = oTable.getSelectedItem();

			var oContext = oToDelete.getBindingContext();
			oContext.delete();

			this.getView().getModel("measurements").setProperty("/deleteVisible", false);
        }

    });
});