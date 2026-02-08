
function Form_onload() {
    Xrm.Page.getControl("new_status").setVisible(false);
    Xrm.Page.getControl("new_shemmishpaha").setVisible(false);
    Xrm.Page.getControl("new_shemprati").setVisible(false);
    Xrm.Page.getControl("new_zakay").setVisible(false);
    var new_metaarih = Xrm.Page.getAttribute("new_metaarih").getValue();
    if ((new_metaarih == null) || (Xrm.Page.ui.getFormType() == 1)) {
        Xrm.Page.getAttribute("new_metaarih").setValue(new Date());
    }
    if (Xrm.Page.getAttribute("new_status").getValue() == true) {
        disableScreen();
    }
}
function Form_onsave(context) {
    var saveEvent = context.getEventArgs();
    var new_nahag = Xrm.Page.getAttribute("new_nahag").getValue()[0].id;
    if (Xrm.Page.ui.getFormType() == 1) {
        if (getOpenCcAndUpdateIt(new_nahag)) {
            UpdateDriver(new_nahag);
        }
        else {
            saveEvent.preventDefault();
        }
    }
    else if (Xrm.Page.ui.getFormType() == 2) {
        var new_status = Xrm.Page.getAttribute("new_status").getValue()
        if (new_nahag && new_status == false) {
            UpdateDriver(new_nahag);
        }
    }
    var windowOptions = {
        openInNewWindow: true
    };
    Xrm.Utility.openEntityForm("account", new_nahag, null, windowOptions);
}

function disableScreen() {
    var allAttributes = Xrm.Page.data.entity.attributes.get();
    for (var i in allAttributes) {
        var myattribute = Xrm.Page.data.entity.attributes.get(allAttributes[i].getName());
        var myname = myattribute.getName();
        if (Xrm.Page.getControl(myname))
            Xrm.Page.getControl(myname).setDisabled(true);
    }
}

function parentRise(keepParentIdEl) {
    var parentDriverURL = keepParentIdEl.innerText;
    if (window.opener.closed) {
        window.open(parentDriverURL);
    }
    else {
        window.opener.parent.close();
        window.open(parentDriverURL);
    }
}

function getOpenCcAndUpdateIt(parentDriverId) {
    var new_costcenters = IntoIt.Global.retrieveMultiple("New_costcenter", "New_metaarih,New_costcenterId", "new_nahag/Id eq guid'" + parentDriverId + "' and  New_status eq false");
    if (new_costcenters && new_costcenters.length > 0) {
        for (var i = 0; i < new_costcenters.length; i++) {
            var idValue = new_costcenters[i].New_costcenterId;
            var from = new Date(parseInt(new_costcenters[i].New_metaarih.substr(6)));
            var fromDateNew = Xrm.Page.getAttribute("new_metaarih").getValue();
            if (from >= fromDateNew) {
                alert('Start date cannot be earlier or at ' + from + '.');
                return false;
            }
            var new_costcenter = new Object();
            new_costcenter.New_adtaarih = fromDateNew;
            IntoIt.Global.update(idValue, new_costcenter, "New_costcenter");
            return true;
        }
    }
    else {
        var msg = "No cost centers were found.";
        alert(msg);
        return true;
    }
}

function UpdateDriver(parentDriverId) {
    try {
        var new_name = Xrm.Page.getAttribute("new_name").getValue();
        if (new_name) {
            var account = new Object();
            account.New_CC = new_name;
            IntoIt.Global.update(parentDriverId, account, "Account");
        }
    }
    catch (e) { alert("update error"); }
}
