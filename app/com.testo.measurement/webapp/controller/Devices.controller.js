sap.ui.define(["./BaseController", "sap/ui/model/Filter", "sap/ui/model/FilterOperator", "sap/ui/model/json/JSONModel"], function (BaseController, Filter, FilterOperator, JSONModel) {
	"use strict";

	return BaseController.extend("com.testo.measurement.controller.Devices", {
		onInit: function () {
			var oViewModel = new JSONModel({deleteVisible: false});
			this.getView().setModel(oViewModel, "devices");	
		},

		onDeviceSearch: function (oEvent) {
			var sQuery = oEvent.getParameter("query");
			var oTable = this.byId("devicesTable");
			var oBinding = oTable.getBinding("items");

			if(sQuery){
				var oFilter = new Filter({
					path: "name",
					operator: FilterOperator.Contains,
					value1: sQuery.toLowerCase(),
					caseSensitive: false
				});
				oBinding.filter([oFilter]);
			}else{
				oBinding.filter([]);
			}
		},

		onOpenCreateDialog: function () {
			this.byId("createDeviceDialog").open();
		},

		onCloseCreateDialog: function () {
			this.byId("createDeviceDialog").close();
		},

		onCreateDevice: function () {
			var oNameInput = this.byId("deviceName");
    		var oTypeInput = this.byId("deviceType");

    		var sName = oNameInput.getValue();
    		var sType = oTypeInput.getValue();

    		// Validate
    		var bValid = true;

			if (!sName) {
        		oNameInput.setValueState("Error");
        		oNameInput.setValueStateText("Name is required");
        		bValid = false;
    		} else {
        		oNameInput.setValueState("None");
    		}

    		if (!sType) {
        		oTypeInput.setValueState("Error");
        		oTypeInput.setValueStateText("Type is required");
        		bValid = false;
    		} else {
        		oTypeInput.setValueState("None");
    		}

			if (!bValid) return;

    		var oBinding = this.byId("devicesTable").getBinding("items");
    		oBinding.create({ name: sName, type: sType });

    		oNameInput.setValue("");
    		oTypeInput.setValue("");
    		oNameInput.setValueState("None");
    		oTypeInput.setValueState("None");
			
			this.byId("createDeviceDialog").close();
		},

		onSelectionChange: function () {
    		var oTable = this.byId("devicesTable");
    		var bSelected = !!oTable.getSelectedItem();
    		var bIsAdmin = this.getOwnerComponent().getModel("currentUser").getProperty("/isAdmin");
    		this.getView().getModel("devices").setProperty("/deleteVisible", bSelected && bIsAdmin);
		},

		onDeleteDevice: function () {
			var oTable = this.byId("devicesTable");
			var oToDelete = oTable.getSelectedItem();

			var oContext = oToDelete.getBindingContext();
			oContext.delete();

			this.getView().getModel("devices").setProperty("/deleteVisible", false);
		}
	});
});
