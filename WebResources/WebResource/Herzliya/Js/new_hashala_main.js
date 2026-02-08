function Form_onload() {
    Xrm.Page.getControl("new_statushashala").setVisible(!1),
        Xrm.Page.getControl("new_adshaa").setVisible(!1),
        reverse = function (e, t) { return e }, ashalaCrossPeriodValidation = function (e)
        {
            try {
                var t = IntoIt.Global.retrieveMultiple("New_Hashala", "New_Adtaarih", "new_rehev1/Id eq (guid'" + e + "') and New_StatusHashala eq false");
                if (0 == t.length) return !0; for (i = 0; i < results.length; i++)
                {
                    var a = IntoIt.Global.convertRestDateToDateTime(t[i].New_Adtaarih), r = Xrm.Page.getAttribute("new_metaarih"), n = reverse(a, !0);
                    if (n > r.getValue()) return alert("Start date cannot be earlier than " + n + "."), !1
                }
            } catch (e) { return !0 } return !0
        }; var e = new Date; null == Xrm.Page.getAttribute("new_metaarih").getValue()
        && Xrm.Page.getAttribute("new_metaarih").setValue(e);
    var t = Xrm.Page.getAttribute("new_statushashala").getValue();
    1 != Xrm.Page.ui.getFormType() && 5 != Xrm.Page.ui.getFormType() || Xrm.Page.getControl("new_adtaarih").setDisabled(!0),
        0 == t && Xrm.Page.ui.controls.forEach(function (e, t) { e && e.getDisabled && !e.getDisabled() && e.setDisabled(!0) })
} function Form_onsave(e) {
    var t = null; null != Xrm.Page.getAttribute("new_rehev1").getValue() && (t = Xrm.Page.getAttribute("new_rehev1").getValue()[0].id),
        1 == Xrm.Page.ui.getFormType() || 5 == Xrm.Page.ui.getFormType() ? (Xrm.Page.getAttribute("new_statushashala").setValue(!0), ashalaCrossPeriodValidation(t)

            || e.getEventArgs().preventDefault()) : (Xrm.Page.getAttribute("new_statushashala").setValue(!1),
            Xrm.Page.getAttribute("new_metaarih").getValue() >= Xrm.Page.getAttribute("new_adtaarih").getValue() &&
            (alert("תאריך סיום ההשאלה לא יכול להיות קטן מתאריך ההתחלה"), e.getEventArgs().preventDefault())), Xrm.Page.getAttribute("new_statushashala").setSubmitMode("always")
} function new_teudatzeut_onchange() {
    if (null != Xrm.Page.getAttribute("new_teudatzeut").getValue()) {
        var e = Xrm.Page.getAttribute("new_teudatzeut").getValue()[0],
            t = IntoIt.Global.retrieve("Account", e.id, "Name, AccountId,New_ShemPrati, New_ShemMishpaha"), a = "", r = "", n = "";
        null != t ? (t.New_ShemPrati && (a = t.New_ShemPrati), t.New_ShemMishpaha && (r = t.New_ShemMishpaha), n = a + " " + r) : alert("Insert correct driver id!"),
            Xrm.Page.getAttribute("new_shemhanaag").setValue(n)
    }
} function new_shemhanaag_onchange() { Xrm.Page.getAttribute("new_teudatzeut").fireOnChange() } function new_metaarih_onchange()
{ null != Xrm.Page.getAttribute("new_metaarih").getValue() && 1 != Xrm.Page.ui.getFormType() || Xrm.Page.getAttribute("new_metaarih").setValue(new Date) } function new_adtaarih_onchange() { }