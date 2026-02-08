function Form_onsave(e)
{
    if (1 == Xrm.Page.ui.getFormType() && Xrm.Page.getAttribute("new_teudatzehut") && null != Xrm.Page.getAttribute("new_teudatzehut").getValue())
    {
        Xrm.Page.getAttribute("new_statushatima").setSubmitMode("always");
        var t = Xrm.Page.getAttribute("new_teudatzehut").getValue();
        t && (t = t[0].id);
        var a = Xrm.Page.getAttribute("new_rehevhatima").getValue();
        if (null != Xrm.Page.getAttribute("new_kilometraj_behatima").getValue())
            var r = Xrm.Page.getAttribute("new_kilometraj_behatima").getValue();
        else r = "0";
        if (8 == IntoIt.Global.retrieve("Account", t, "AccountId, New_StatusNaag").New_StatusNaag.Value)
        {
            var i = Xrm.Page.getAttribute("new_metaarih").getValue();
            a && (getOpenHatimaAndUpdateIt(a[0].id, r, i) ? (UpdateCar(a[0].id),
                top.opener && top.opener.top.location.reload()) : e.getEventArgs().preventDefault())
        }
        else
        {
            var u,
                g = IntoIt.Global.retrieveMultiple("New_Hatima", "New_HatimaId,New_MeTaarih,New_Kilometraj_behatima", "new_teudatzehut/Id eq (guid'" + t + "') and New_StatusHatima eq false");
            if (g && g.length > 0 && g[0].New_Hatima) u = g[0].New_Hatima.Name,
                e.getEventArgs().preventDefault(),
                alert("לא ניתן לפתוח יותר מחתימה אחת לנהג זה. על מנת לפתוח חתימה חדשה נא לסגור חתימה הקודמת מספר רכב :" + u);
            else
            {
                if (null != Xrm.Page.getAttribute("new_kilometraj_behatima").getValue())
                    r = Xrm.Page.getAttribute("new_kilometraj_behatima").getValue();
                else
                    r = "0";
                i = Xrm.Page.getAttribute("new_metaarih").getValue();
                null != a && getOpenHatimaAndUpdateIt(a[0].id, r, i) ? (UpdateCar(a[0].id),
                    top.opener && top.opener.top.location.reload()) : e.getEventArgs().preventDefault()
            }
        }
    }
}

function Form_onload()
{
    Xrm.Page.getControl("new_statushatima") && Xrm.Page.getControl("new_statushatima").setVisible(!1);
    var e = 0;
    null != Xrm.Page.getAttribute("new_metaarih").getValue() && 1 != Xrm.Page.ui.getFormType() ||
        Xrm.Page.getAttribute("new_metaarih").setValue(new Date),
        1 != Xrm.Page.ui.getFormType() && 5 != Xrm.Page.ui.getFormType() && (Xrm.Page.getControl("new_metaarih").setDisabled(!0),
            Xrm.Page.getControl("new_kilometraj_behatima").setDisabled(!0)),
        getCar = function (e, t)
        {
        var a = 0,
            r = 0;
        try {
            var i = IntoIt.Global.retrieve("New_KartisRehev", e, "New_kilometers, New_mihsat_km");
            if (null != i && i.New_kilometers)
                return a = i.New_kilometers, i.New_mihsat_km && (r = i.New_mihsat_km), a = "getkm" == t ? parseFloat(a) : parseFloat(r)
        }
        catch (e)
        {
            alert("error")
        }
        return a
        },
        getOpenHatimaAndUpdateIt = function (e, t, a)
        {
        try
        {
            if (null == (o = IntoIt.Global.retrieveMultiple("New_Hatima", "New_HatimaId,New_MeTaarih,New_Kilometraj_behatima", "new_hatima/Id eq (guid'" + e + "') and New_StatusHatima eq false")) || 0 == o.length)
                return msg = "No contacts were found in " + searchCity + ".", alert(msg), !0;
            for (i = 0; i < o.length; i++)
            {
                var r = o[i].New_HatimaId,
                    u = IntoIt.Global.convertRestDateToDateTime(o[i].New_MeTaarih),
                    g = o[i].New_Kilometraj_behatima,
                    l = Xrm.Page.getAttribute("new_metaarih"),
                    m = Xrm.Page.getAttribute("new_kilometraj_behatima");
                if (parseFloat(g) > m.getValue())
                    return alert("קילומטראז' לא יכול קטן מ-" + g + " קמ'ש"), !1;
                var n = u;
                if (n >= l.getValue())
                    return alert("תאריך תחילת החתימה לא יכול להיות קטן או שווה לתאריך ההתחלה של החתימה הקודמת " + n + "."), !1;
                try
                {
                    var _ = { New_StatusHatima: !0 };
                    _.New_Kilometraj_behatima = parseFloat(t).toFixed(2), _.New_AdTaarih = a;
                    var o = IntoIt.Global.update(r, _, "New_Hatima")
                }
                catch (e)
                {
                    alert("fail in update   " + o)
                }
            }
        }
        catch (e)
        {
            return !0
        }
        return !0
        },
        UpdateCar = function (t)
        {
        var a, r, i = "", u = "", g = "", l = "", m = "", n = "", _ = "", o = 0, w = getCar(t, "getmichsa");
        r = e = e > Xrm.Page.getAttribute("new_kilometraj_behatima").getValue() ? e : Xrm.Page.getAttribute("new_kilometraj_behatima").getValue(),
            w > 0 && (o = w - r),
            null != Xrm.Page.getAttribute("new_shemprati").getValue() && (i = Xrm.Page.getAttribute("new_shemprati").getValue()),
            null != Xrm.Page.getAttribute("new_shemmishpaha").getValue() && (u = Xrm.Page.getAttribute("new_shemmishpaha").getValue()),
            null != Xrm.Page.getAttribute("new_misparoved").getValue() && (g = Xrm.Page.getAttribute("new_misparoved").getValue()),
            null != Xrm.Page.getAttribute("new_hevra").getValue() && (l = Xrm.Page.getAttribute("new_hevra").getValue()),
            null != Xrm.Page.getAttribute("new_mahlaka").getValue() && (m = Xrm.Page.getAttribute("new_mahlaka").getValue()),
            null != Xrm.Page.getAttribute("new_costcenter").getValue() && (n = Xrm.Page.getAttribute("new_costcenter").getValue()),
            null != Xrm.Page.getAttribute("new_makomavoda").getValue() && (_ = Xrm.Page.getAttribute("new_makomavoda").getValue()),
            Xrm.Page.getAttribute("new_metaarih").getValue(),
            a = Xrm.Page.getAttribute("new_taarihhidushrishayon").getValue();
        try {
            var h = {};
            h.new_teudatzehut1 = { Id: Xrm.Page.getAttribute("new_teudatzehut").getValue()[0].id, LogicalName: "account" },
                h.New_ShemPrati = i, h.New_ShemMishpaha = u, h.New_MisparOved = g, h.New_Hevra = l, h.New_Mahlaka = m,
                h.New_kilometraj_behatima = parseFloat(Xrm.Page.getAttribute("new_kilometraj_behatima").getValue()).toFixed(0),
                h.New_kilometers = parseFloat(r).toFixed(0),
                h.New_Taarihhidushrishayon = a,
                h.New_CostCenter = n, h.New_makomavoda = _, h.New_etrat_mehsat_km = parseFloat(o).toFixed(0); IntoIt.Global.update(t, h, "New_KartisRehev")
        }
        catch (e)
        { }
        },
        disableScreen = function ()
        {
        Xrm.Page.ui.controls.forEach(function (e, t)
        {
            e && e.getDisabled && !e.getDisabled() && e.setDisabled(!0)
        })
        },
        1 == Xrm.Page.getAttribute("new_statushatima").getValue() && disableScreen(),
        1 != Xrm.Page.ui.getFormType() && 5 != Xrm.Page.ui.getFormType() || Xrm.Page.getAttribute("new_hatima")
    && Xrm.Page.getAttribute("new_hatima").getValue()
    && (objectId = Xrm.Page.getAttribute("new_hatima").getValue()[0].id, e = getCar(objectId, "getkm"))
}
function new_teudatzehut_onchange()
{
    if (1 == Xrm.Page.ui.getFormType() && null != Xrm.Page.getAttribute("new_teudatzehut").getValue())
    {
        (a = Xrm.Page.getAttribute("new_teudatzehut").getValue()) && (a = a[0].id);
        var e; Xrm.Page.getAttribute("new_hatima").getValue();
        if (8 != IntoIt.Global.retrieve("Account", a, "AccountId, New_StatusNaag").New_StatusNaag.Value)
            (t = IntoIt.Global.retrieveMultiple("New_Hatima", "new_hatima", "new_teudatzehut/Id eq (guid'" + a + "') and New_StatusHatima eq false"))
                && (t.new_hatima && (e = t.new_hatima.Name),
                    alert("לא ניתן לפתוח יותר מחתימה אחת לנהג זה. על מנת לפתוח חתימה חדשה נא לסגור חתימה הקודמת מספר רכב :" + e),
                    Xrm.Page.getAttribute("new_teudatzehut").setValue(null));
        if (null != Xrm.Page.getAttribute("new_teudatzehut").getValue())
        {
            var t, a = Xrm.Page.getAttribute("new_teudatzehut").getValue()[0].id;
            if (
                t = IntoIt.Global.retrieve("Account", a, "AccountId, Name, New_ShemPrati,New_ShemMishpaha,New_MisparOved,New_Firm,New_Department,New_BetokefAd,New_CC,New_makomavodatxt"))
            {
                if (null != t.New_ShemPrati ? Xrm.Page.getAttribute("new_shemprati").setValue(t.New_ShemPrati) : Xrm.Page.getAttribute("new_shemprati").setValue(null),
                    null != t.New_ShemMishpaha ? Xrm.Page.getAttribute("new_shemmishpaha").setValue(t.New_ShemMishpaha) : Xrm.Page.getAttribute("new_shemmishpaha").setValue(null),
                    null != t.New_MisparOved ? Xrm.Page.getAttribute("new_misparoved").setValue(t.New_MisparOved) : Xrm.Page.getAttribute("new_misparoved").setValue(null),
                    null != t.New_Firm ? Xrm.Page.getAttribute("new_hevra").setValue(t.New_Firm) : Xrm.Page.getAttribute("new_hevra").setValue(null),
                    null != t.New_Department ? Xrm.Page.getAttribute("new_mahlaka").setValue(t.New_Department) : Xrm.Page.getAttribute("new_mahlaka").setValue(null),
                    null != t.New_BetokefAd) {
                        var r = IntoIt.Global.convertRestDateToDateTime(t.New_BetokefAd); Xrm.Page.getAttribute("new_taarihhidushrishayon").setValue(r)
                }
                else Xrm.Page.getAttribute("new_taarihhidushrishayon").setValue(null);
                null != t.New_CC ? Xrm.Page.getAttribute("new_costcenter").setValue(t.New_CC) : Xrm.Page.getAttribute("new_costcenter").setValue(null),
                    null != t.New_makomavodatxt ? Xrm.Page.getAttribute("new_makomavoda").setValue(t.New_makomavodatxt) : Xrm.Page.getAttribute("new_makomavoda").setValue(null)
            }
            else
                alert("Insert correct driver id!")
        }
    }
} function new_shemprati_onchange()
{
    Xrm.Page.getAttribute("new_teudatzehut").fireOnChange()
}
function new_shemmishpaha_onchange()
{
    Xrm.Page.getAttribute("new_teudatzehut").fireOnChange()
}
function new_metaarih_onchange()
{
    null != Xrm.Page.getAttribute("new_metaarih").getValue() && 1 != Xrm.Page.ui.getFormType() || Xrm.Page.getAttribute("new_metaarih").setValue(new Date)

}