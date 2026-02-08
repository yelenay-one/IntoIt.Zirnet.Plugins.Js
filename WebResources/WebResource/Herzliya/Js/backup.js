/// <reference path="MSXRMTOOLS.Xrm.Page.2016.js" />
/// <reference path="new_IntoIt.Global.js" />
var tz = null;

function onLoad() {

    attachEvents();

    if (Xrm.Page.ui.getFormType() == CRM_FORM_TYPE_CREATE) {
        new_kartisrehev_id_onChange();
    }

    if (IntoIt.Page.get("new_hatima_id") && (IntoIt.Page.get("new_filled_while") == null || IntoIt.Page.get("new_filled_while") == 100000001)) { //100000001 = החזרה
        if (tz != null && tz.Name == "1" || tz.Name == "058907072")
            kabala();
        else
            hahzara();
    }
    else {
        kabala();
    }
}

function kabala() {
    IntoIt.Page.setVisibleField("new_returned_on", false);
    IntoIt.Page.setRequiredLevel("new_returned_on", "none");
    IntoIt.Page.setDisabledField("new_recieved_on", false);
}

function hahzara() {
    IntoIt.Page.setVisibleField("new_returned_on", true);
    IntoIt.Page.setRequiredLevel("new_returned_on", "required");
    IntoIt.Page.setDisabledField("new_recieved_on", true);
}

function attachEvents() {
    Xrm.Page.getAttribute("new_kartisrehev_id").addOnChange(new_kartisrehev_id_onChange);
}

function new_kartisrehev_id_onChange() {
    var car = Xrm.Page.getAttribute("new_kartisrehev_id").getValue();
    if (car) {
        var cols = "New_HatimaId, New_name, New_MeTaarih, new_rehevhatima, new_teudatzehut, new_vehicle_damage_description_from_recieve";
        var filter = "new_hatima/Id eq (guid'" + car[0].id + "') and New_StatusHatima eq false";
        var res = IntoIt.Global.retrieveMultiple("New_Hatima", cols, filter);
        if (res && res.length > 0) {
            var hatima = res[0];
            if (hatima.New_HatimaId)
                IntoIt.Page.setLookup("new_hatima_id", hatima.New_HatimaId, hatima.New_name, "New_Hatima");
            if (hatima.New_MeTaarih)
                IntoIt.Page.set("new_recieved_on", IntoIt.Global.convertRestDateToDateTime(hatima.New_MeTaarih));
            if (hatima.new_rehevhatima && hatima.new_rehevhatima.Id)
                IntoIt.Page.setLookup("new_kartisrehev_id", hatima.new_rehevhatima.Id, hatima.new_rehevhatima.Name, hatima.new_rehevhatima.LogicalName);
            if (hatima.new_teudatzehut && hatima.new_teudatzehut.Id)
                tz = hatima.new_teudatzehut;
            //IntoIt.Page.setLookup("new_account_id", hatima.new_teudatzehut.Id, hatima.new_teudatzehut.Name, hatima.new_teudatzehut.LogicalName);
            if (hatima.new_vehicle_damage_description_from_recieve)
                IntoIt.Page.set("new_vehicle_damage_description_from_signature", hatima.new_vehicle_damage_description_from_recieve);
        }
    }
}

function onSave(execContext) {
    if (!checkKm())
        execContext.getEventArgs().preventDefault();
}

function checkKm() {
    var new_meter_reading = Xrm.Page.getAttribute("new_meter_reading").getValue();
    var new_kartisrehev_id = Xrm.Page.getAttribute("new_kartisrehev_id").getValue();
    if (new_kartisrehev_id && new_meter_reading) {
        var new_KartisRehev = IntoIt.Global.retrieve("New_KartisRehev", new_kartisrehev_id[0].id, "New_kilometers");
        if (new_KartisRehev && new_KartisRehev.New_kilometers) {
            if (parseFloat(new_KartisRehev.New_kilometers) > new_meter_reading) {
                alert("קילומטראז' לא יכול קטן מ" + "-" + parseFloat(new_KartisRehev.New_kilometers).toFixed(2) + " קמ'ש");
                return false;
            }
        }
    }
    return true;
}

function RunReportforSelectedRecords() {

    var Id = Xrm.Page.data.entity.getId();
    var rdlName = "ReportVehicle.rdl";
    //var reportGuid = "C166BAB4-F80B-E811-9871-00155D370D04"; // Report GUID - Replace with your report GUID// DEV
    var reportGuid = "F978E701-C010-E811-9872-00155D370D04"; // Report GUID - Replace with your report GUID// PROD
    var url = Xrm.Page.context.getClientUrl() + "/crmreports/viewer/viewer.aspx?action=filter&helpID=" + rdlName + "&id={" + reportGuid + "}" + "&p:idTr=" + Id;
    //window.open(url, null, 800, 600, true, false, null);
    window.open(url);
}