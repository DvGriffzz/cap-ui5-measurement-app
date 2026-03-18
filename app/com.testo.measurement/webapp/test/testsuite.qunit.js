sap.ui.define(function () {
	"use strict";

	return {
		name: "QUnit test suite for the UI5 Application: com.testo.measurement",
		defaults: {
			page: "ui5://test-resources/com/testo/measurement/Test.qunit.html?testsuite={suite}&test={name}",
			qunit: {
				version: 2
			},
			sinon: {
				version: 1
			},
			ui5: {
				language: "EN",
				theme: "sap_horizon"
			},
			coverage: {
				only: "com/testo/measurement/",
				never: "test-resources/com/testo/measurement/"
			},
			loader: {
				paths: {
					"com/testo/measurement": "../"
				}
			}
		},
		tests: {
			"unit/unitTests": {
				title: "Unit tests for com.testo.measurement"
			},
			"integration/opaTests": {
				title: "Integration tests for com.testo.measurement"
			}
		}
	};
});
