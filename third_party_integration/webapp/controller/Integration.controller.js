sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"

], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("com.tpintegrations.thirdpartyintegration.controller.Integration", {
        onInit() {
            var oData = {
                "items": [
                    {
                        "icon": "Images/Outlook.png",
                        "title": "Microsoft Outlook",
                        "subtitle": "Integrates your AISP platform with Microsoft Outlook for enhanced email management and automation."
                    },
                    {
                        "icon": "Images/teams.png",
                        "title": "Microsoft Teams",
                        "subtitle": "Enables seamless collaboration and communication within AISP through Microsoft Teams interation for team coordinations."
                    },
                    {
                        "icon": "Images/appolo.png",
                        "title": "Apollo.io",
                        "subtitle": "Connects your AISP system with Apollo.io for advanced sales automation, lead management, and CRM."
                    },
                    {
                        "icon": "Images/maps.png",
                        "title": "Google Maps",
                        "subtitle": "Leverages Google Maps to integrate real-time geolocation services within AISP for route planning and delivery logistics."
                    },
                    {
                        "icon": "Images/gmail.png",
                        "title": "Gmail",
                        "subtitle": "Seamlessly integrates Gmail for email-based workflow automation, syncing contacts and communications within AISP."
                    }
                ]
            };
            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "integrations");
        }
    });
});