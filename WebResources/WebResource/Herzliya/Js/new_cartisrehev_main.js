var keepStatus = "-1"
    , keepArray = "-1"
    , keepDeactivation = "-1";
function Form_onload() {
    debugger; if (ashalaStatus = !1,
        getOpenHashalaAndUpdateIt = function (e, t) {
            try {
                var a = Xrm.Page.data.entity.getId()
                    , n = IntoIt.Global.retrieveMultiple("New_Hashala", "New_HashalaId", "new_rehev1/Id eq (guid'" + a + "') and New_StatusHashala eq 1");
                if (null == n || 0 == n.length)
                    return;
                for (i = 0; i < n.length; i++)
                    try {
                        var r = {};
                        r.New_ad_kilometraj = parseFloat(t).toFixed(2),
                            r.New_Adtaarih = e,
                            IntoIt.Global.update(n[i].New_HashalaId, r, "New_Hashala")
                    } catch (e) { }
            } catch (e) { }
        }
        ,
        getOpenHatimaAndUpdateIt = function (e, t, a) {
            try {
                var n = IntoIt.Global.retrieveMultiple("New_Hatima", "New_HatimaId", "new_hatima/Id eq (guid'" + e + "') and New_StatusHatima eq 0")
                    , r = "";
                if (null == n || 0 == n.length)
                    return r = "No contacts were found in " + searchCity + ".",
                        void alert(r);
                for (i = 0; i < n.length; i++)
                    try {
                        var u = {};
                        u.New_KilometrajBehahzara = t,
                            u.New_AdTaarih = a,
                            IntoIt.Global.update(n[i].New_HatimaId, u, "New_Hatima")
                    } catch (e) {
                        alert("fail in update   " + r)
                    }
            } catch (e) { }
        }
        ,
        OpenSelectedSection = function (e, t, a) {
            var i = "none" != a;
            IntoIt.Page.setVisibleSection("tab" + e, t, i)
        }
        ,
        CloseOpenAllSectionInTab = function (e, t) {
            var a = "none" != t;
            Xrm.Page.ui.tabs.get(e).sections.forEach(function (e, t) {
                e.setVisible(a)
            })
        }
        ,
        FocusAndUnfocus = function (e, t) {
            for (var a = t.split(","), i = 0; i < a.length; i++)
                IntoIt.Page.setRequiredLevel(a[i], e)
        }
        ,
        bdikot = function (e, t) {
            if (1 == Xrm.Page.getAttribute(t).getValue()) {
                var a = "block";
                OpenSelectedSection(3, e, a)
            } else {
                a = "none";
                OpenSelectedSection(3, e, a)
            }
        }
        ,
        FocusAndUnfocus = function (e) {
            engine = function (e, t) {
                for (var a = e.split(","), i = 0; i < a.length; i++)
                    IntoIt.Page.setRequiredLevel(a[i], t)
            }
                ,
                "-1" == keepArray ? (engine(e, "required"),
                    keepArray = e) : (engine(keepArray, "none"),
                        engine(e, "required"),
                        keepArray = e)
        }
        ,
        dateSumm = function (e, t) {
            var a = new Date;
            a = Xrm.Page.getAttribute(e).getValue();
            var i = parseInt(t)
                , n = a.getMonth();
            return a.setMonth(n + i),
                a
        }
        ,
        summKilometrs = function () {
            Xrm.Page.getAttribute("new_etrat_mehsat_km").setValue(Xrm.Page.getAttribute("new_mihsat_km").getValue() - Xrm.Page.getAttribute("new_kilometers").getValue())
        }
        ,
        1 != Xrm.Page.ui.getFormType() && (CloseOpenAllSectionInTab(2, "none"),
            Xrm.Page.getAttribute("new_degemrehev").fireOnChange(),
            Xrm.Page.getAttribute("new_tipultkufati").fireOnChange(),
            Xrm.Page.getAttribute("new_bdikatkufatit").fireOnChange(),
            Xrm.Page.getAttribute("new_bdikatmehandes").fireOnChange(),
            Xrm.Page.getAttribute("new_bdikatkiyul2").fireOnChange(),
            "" != Xrm.Page.getAttribute("new_status").getText())) {
        var e = Xrm.Page.getAttribute("new_status").getValue();
        keepStatus = e,
            OpenSelectedSection(2, e - 1, "block")
    }
    IntoIt.Page.setDisabledField("new_teudatzehut1", !0),
        IntoIt.Page.setDisabledField("new_shemprati", !0),
        IntoIt.Page.setDisabledField("new_shemmishpaha", !0),
        IntoIt.Page.setDisabledField("new_misparoved", !0),
        IntoIt.Page.setDisabledField("new_kilometraj_behatima", !0),
        IntoIt.Page.setDisabledField("new_hevra", !0),
        IntoIt.Page.setDisabledField("new_mahlaka", !0),
        IntoIt.Page.setDisabledField("new_taarihhidushrishayon", !0),
        IntoIt.Page.setDisabledField("new_costcenter", !0),
        IntoIt.Page.setDisabledField("new_makomavoda", !0),
        IntoIt.Page.setDisabledField("new_yatzran", !0),
        IntoIt.Page.setDisabledField("new_nefahmanoa2", !0),
        IntoIt.Page.setDisabledField("new_kvutza1", !0),
        IntoIt.Page.setDisabledField("new_mirvah_tipulim_bekilometrim", !0),
        IntoIt.Page.setDisabledField("new_mirvahtipulimbehodashim", !0),
        IntoIt.Page.setDisabledField("new_bdikatblamim", !0),
        checkAshala()
}
function checkAshala() {
    var e = Xrm.Page.data.entity.getId()
        , t = IntoIt.Global.retrieveMultiple("New_Hashala", "New_Adtaarih", "new_rehev1/Id eq (guid'" + e + "') and New_StatusHashala eq true");
    t && t.length > 0 && Xrm.Page.ui.setFormNotification(" רכב בהשאלה", "WARNING")
}
function Form_onsave() {
    if (1 != Xrm.Page.ui.getFormType() && "" != Xrm.Page.getAttribute("new_status").getText() && "-1" != keepStatus) {
        var e = parseInt(keepStatus)
            , t = Xrm.Page.getAttribute("new_status").getValue();
        "-1" == keepDeactivation && t && e != t && (confirm("?הנך עומד לשנות את סטטוס הרכב, האם להמשיך") ? OpenSelectedSection(2, t - 1, "block") : (OpenSelectedSection(2, e - 1, "block"),
            Xrm.Page.getAttribute("new_status").setValue(e)))
    }
    if (null != Xrm.Page.getAttribute("new_status").getValue())
        var a = Xrm.Page.getAttribute("new_status").getValue();
    if ((3 == a || 4 == a || 5 == a || 6 == a) && "-1" == keepDeactivation) {
        Xrm.Page.getAttribute("new_teudatzehut1").setValue(null),
            Xrm.Page.getAttribute("new_shemprati").setValue(null),
            Xrm.Page.getAttribute("new_shemmishpaha").setValue(null),
            Xrm.Page.getAttribute("new_misparoved").setValue(null),
            Xrm.Page.getAttribute("new_hevra").setValue(null),
            Xrm.Page.getAttribute("new_mahlaka").setValue(null),
            Xrm.Page.getAttribute("new_makomavoda").setValue(null),
            Xrm.Page.getAttribute("new_taarihhidushrishayon").setValue(null),
            Xrm.Page.getAttribute("new_costcenter").setValue(null);
        var i = Xrm.Page.data.entity.getId();
        if (null != Xrm.Page.getAttribute("new_kilometers").getValue())
            var n = Xrm.Page.getAttribute("new_kilometers").getValue();
        else
            n = "0";
        switch (a) {
            case 3:
                var r = Xrm.Page.getAttribute("new_taarihhahzara").getValue();
                Xrm.Page.getAttribute("new_inactive").setValue(!0);
                break;
            case 4:
                r = Xrm.Page.getAttribute("new_taarihmehira").getValue();
                Xrm.Page.getAttribute("new_inactive").setValue(!0);
                break;
            case 5:
                r = Xrm.Page.getAttribute("new_taarihteuna").getValue();
                Xrm.Page.getAttribute("new_inactive").setValue(!0);
                break;
            case 6:
                r = Xrm.Page.getAttribute("new_taarihgniva").getValue();
                Xrm.Page.getAttribute("new_inactive").setValue(!0);
                break;
            default:
                Xrm.Page.getAttribute("new_inactive").setValue(!1)
        }
        getOpenHatimaAndUpdateIt(i, n, r),
            getOpenHashalaAndUpdateIt(r, n)
    }
    Xrm.Page.getAttribute("new_teudatzehut1").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_shemprati").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_shemmishpaha").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_misparoved").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_kilometraj_behatima").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_hevra").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_mahlaka").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_taarihhidushrishayon").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_costcenter").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_makomavoda").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_yatzran").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_shnaton").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_nefahmanoa2").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_kvutza1").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_mirvah_tipulim_bekilometrim").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_mirvahtipulimbehodashim").setSubmitMode("always"),
        Xrm.Page.getAttribute("new_bdikatblamim").setSubmitMode("always")
}
function new_name_onchange() { }
function new_status_onchange() {
    if (CloseOpenAllSectionInTab(2, "none"),
        "" != Xrm.Page.getAttribute("new_status").getText()) {
        var e = Xrm.Page.getAttribute("new_status").getValue();
        OpenSelectedSection(2, e - 1, "block"),
            Xrm.Page.ui.tabs.get(2).setFocus()
    }
    switch (Xrm.Page.getAttribute("new_status").getValue()) {
        case "1":
            FocusAndUnfocus("new_statusmishni,new_taarihhaskara,new_taarihsiyumhaskara,new_tkufatshirutbehodashim");
            break;
        case "2":
            FocusAndUnfocus("new_statusmishnipail,new_taarihrahisha,new_alutrahisha");
            break;
        case "3":
            FocusAndUnfocus("new_statusmishnihahzaratrehev,new_taarihhahzara");
            break;
        case "4":
            FocusAndUnfocus("new_statusmishnimehiratrehev,new_taarihmehira");
            break;
        case "5":
            FocusAndUnfocus("new_statusmishnitotallos,new_taarihteuna");
            break;
        case "6":
            FocusAndUnfocus("new_statusmishnignivatrehev,new_taarihgniva")
    }
}
function new_degemrehev_onchange() {
    if (null != Xrm.Page.getAttribute("new_degemrehev").getValue()) {
        var e = Xrm.Page.getAttribute("new_degemrehev").getValue()[0].id
            , t = IntoIt.Global.retrieve("New_Dgamim", e, "new_yatzran, New_NefahManoa, New_KvutzatShoviShimush, New_kilometers, New_month, New_maakavbdikatblamim1, New_Shnaton");
        t && (null != t.New_NefahManoa && Xrm.Page.getAttribute("new_nefahmanoa2").setValue(t.New_NefahManoa),
            null != t.New_KvutzatShoviShimush && Xrm.Page.getAttribute("new_kvutza1").setValue(t.New_KvutzatShoviShimush),
            null != t.New_kilometers && Xrm.Page.getAttribute("new_mirvah_tipulim_bekilometrim").setValue(t.New_kilometers),
            null != t.New_month && Xrm.Page.getAttribute("new_mirvahtipulimbehodashim").setValue(t.New_month),
            null != t.New_maakavbdikatblamim1 ? (t.New_maakavbdikatblamim1,
                IntoIt.Page.setDisabledField("new_bdikatblamim", !1),
                Xrm.Page.getAttribute("new_bdikatblamim").setValue(!1)) : (IntoIt.Page.setDisabledField("new_bdikatblamim", !1),
                    Xrm.Page.getAttribute("new_bdikatblamim").setValue(!1)),
            Xrm.Page.getAttribute("new_taarihbdikatblamimahrona").fireOnChange(),
            Xrm.Page.getAttribute("new_kilometraj_hanohehi").fireOnChange(),
            Xrm.Page.getAttribute("new_taarihbdikaahrona").fireOnChange(),
            Xrm.Page.getAttribute("new_bdikatblamim").fireOnChange(),
            IntoIt.Page.setDisabledField("new_bdikatblamim", !0),
            null != t.new_yatzran && Xrm.Page.getAttribute("new_yatzran").setValue(t.new_yatzran.Name))
    }
}
function new_yatzran_onchange() { }
function new_mihsat_km_onchange() {
    Xrm.Page.getAttribute("new_etrat_mehsat_km").fireOnChange()
}
function new_kilometers_onchange() {
    Xrm.Page.getAttribute("new_etrat_mehsat_km").fireOnChange()
}
function new_etrat_mehsat_km_onchange() {
    null != Xrm.Page.getAttribute("new_kilometers").getValue() && null != Xrm.Page.getAttribute("new_mihsat_km").getValue() && summKilometrs()
}
function new_teudatzehut1_onchange() {
    if (null != Xrm.Page.getAttribute("new_teudatzehut1").getValue()) {
        var e = Xrm.Page.getAttribute("new_teudatzehut1").getValue();
        if (e) {
            var t = IntoIt.Global.retrieve("Account", e[0].id, "Name, AccountId, New_Shemrati, New_ShemMishpaha");
            t ? (Xrm.Page.getAttribute("new_shemprati").setValue(t.New_Shemrati),
                Xrm.Page.getAttribute("new_shemmishpaha").setValue(t.New_ShemMishpaha)) : alert("Insert correct driver id!")
        }
    }
}
function new_shemprati_onchange() {
    Xrm.Page.getAttribute("new_teudatzehut1").fireOnChange()
}
function new_shemmishpaha_onchange() {
    Xrm.Page.getAttribute("new_teudatzehut1").fireOnChange()
}
function new_ahuzmaammukar_onchange() {
    if (null != Xrm.Page.getAttribute("new_ahuzmaammukar").getValue()) {
        var e = Xrm.Page.getAttribute("new_ahuzmaammukar").getValue()[0].id;
        try {
            var t = IntoIt.Global.retrieveMultiple("New_ahuzeymaammukar", "New_name", "new_ahuzmaammukar/Id eq (guid'" + e + "') and New_statusahuzmaam eq false");
            if (null == t)
                Xrm.Page.getAttribute("new_ahuzmaam").setValue(0);
            else {
                var a = t[0].New_name;
                Xrm.Page.getAttribute("new_ahuzmaam").setValue(parseFloat(a))
            }
        } catch (e) {
            Xrm.Page.getAttribute("new_ahuzmaam").setValue(0)
        }
    }
}
function new_taarihsiyumhaskara_onchange() {
    Xrm.Page.getAttribute("new_taarihhaskara").fireOnChange()
}
function new_taarihhaskara_onchange() {
    if (null != Xrm.Page.getAttribute("new_tkufat_shirut_behodashim").getValue() && null != Xrm.Page.getAttribute("new_taarihhaskara").getValue()) {
        var e = parseInt(Xrm.Page.getAttribute("new_tkufat_shirut_behodashim").getValue());
        Xrm.Page.getAttribute("new_taarihsiyumhaskara").setValue(dateSumm("new_taarihhaskara", e))
    }
}
function new_tkufat_shirut_behodashim_onchange() {
    Xrm.Page.getAttribute("new_taarihhaskara").fireOnChange()
}
function new_tipultkufati_onchange() {
    bdikot(1, "new_tipultkufati")
}
function new_bdikatblamim_onchange() {
    bdikot(5, "new_bdikatblamim"),
        Xrm.Page.getAttribute("new_taarihbdikatblamimahrona").fireOnChange(),
        Xrm.Page.getAttribute("new_kilometraj_hanohehi").fireOnChange()
}
function new_bdikatkufatit_onchange() {
    bdikot(2, "new_bdikatkufatit")
}
function new_bdikatkiyul2_onchange() {
    bdikot(4, "new_bdikatkiyul2")
}
function new_bdikatmehandes_onchange() {
    bdikot(3, "new_bdikatmehandes")
}
function new_kilometraj_hanohehi_onchange() {
    if (null != Xrm.Page.getAttribute("new_kilometraj_hanohehi").getValue() && null != Xrm.Page.getAttribute("new_mirvah_tipulim_bekilometrim").getValue()) {
        var e = Xrm.Page.getAttribute("new_kilometraj_hanohehi").getValue() + Xrm.Page.getAttribute("new_mirvah_tipulim_bekilometrim").getValue();
        Xrm.Page.getAttribute("new_kilometraj_betipul_haba").setValue(e)
    }
}
function new_taarihbdikaahrona_onchange() {
    null != Xrm.Page.getAttribute("new_mirvahtipulimbehodashim").getValue() && null != Xrm.Page.getAttribute("new_taarihbdikaahrona").getValue() && Xrm.Page.getAttribute("new_taarihbdikahabaa").setValue(dateSumm("new_taarihbdikaahrona", Xrm.Page.getAttribute("new_mirvahtipulimbehodashim").getValue()))
}
function new_mirvah_tipulim_bekilometrim_onchange() {
    Xrm.Page.getAttribute("new_kilometraj_hanohehi").fireOnChange()
}
function new_mirvahtipulimbehodashim_onchange() {
    Xrm.Page.getAttribute("new_taarihbdikaahrona").fireOnChange()
}
function new_kilometraj_betipul_haba_onchange() {
    Xrm.Page.getAttribute("new_kilometraj_hanohehi").fireOnChange()
}
function new_taarihbdikahabaa_onchange() {
    Xrm.Page.getAttribute("new_taarihbdikaahrona").fireOnChange()
}
function new_hefresh_km_letipul_onchange() { }
function new_taarihbdikatkufatit_onchange() {
    if (null != Xrm.Page.getAttribute("new_tvahbehodashim").getText() && null != Xrm.Page.getAttribute("new_taarihbdikatkufatit").getValue()) {
        var e = parseInt(Xrm.Page.getAttribute("new_tvahbehodashim").getText());
        Xrm.Page.getAttribute("new_taarihbdikatkuftithabaa").setValue(dateSumm("new_taarihbdikatkufatit", e))
    }
}
function new_tvahbehodashim_onchange() {
    Xrm.Page.getAttribute("new_taarihbdikatkufatit").fireOnChange()
}
function new_taarihbdikatkuftithabaa_onchange() {
    Xrm.Page.getAttribute("new_taarihbdikatkufatit").fireOnChange()
}
function new_taarihtokefbdikatmehandes_onchange() {
    if ("" != Xrm.Page.getAttribute("new_mirvahbdikotmehandesbehodashim").getText() && null != Xrm.Page.getAttribute("new_taarihtokefbdikatmehandes").getValue()) {
        var e = parseInt(Xrm.Page.getAttribute("new_mirvahbdikotmehandesbehodashim").getText());
        Xrm.Page.getAttribute("new_taarihbdikatmehandeshabaa").setValue(dateSumm("new_taarihtokefbdikatmehandes", e))
    }
}
function new_taarihbdikatmehandeshabaa_onchange() {
    Xrm.Page.getAttribute("new_taarihtokefbdikatmehandes").fireOnChange()
}
function new_mirvahbdikotmehandesbehodashim_onchange() {
    Xrm.Page.getAttribute("new_taarihtokefbdikatmehandes").fireOnChange()
}
function new_taarihbdikatkiyulahrona_onchange() {
    if ("" != Xrm.Page.getAttribute("new_mirvahbdikotkiyulbahodshim").getText() && null != Xrm.Page.getAttribute("new_taarihbdikatkiyulahrona").getValue()) {
        var e = parseInt(Xrm.Page.getAttribute("new_mirvahbdikotkiyulbahodshim").getText());
        Xrm.Page.getAttribute("new_taarihbdikatkiyul").setValue(dateSumm("new_taarihbdikatkiyulahrona", e))
    }
}
function new_mirvahbdikotkiyulbahodshim_onchange() {
    Xrm.Page.getAttribute("new_taarihbdikatkiyulahrona").fireOnChange()
}
function new_taarihbdikatkiyul_onchange() {
    Xrm.Page.getAttribute("new_taarihbdikatkiyulahrona").fireOnChange()
}
function new_taarihbdikatblamimahrona_onchange() {
    if ("" != Xrm.Page.getAttribute("new_mirvahbdikotblamimbehodashim").getText() && null != Xrm.Page.getAttribute("new_taarihbdikatblamimahrona").getValue()) {
        var e = parseInt(Xrm.Page.getAttribute("new_mirvahbdikotblamimbehodashim").getText());
        Xrm.Page.getAttribute("new_taarihbdikatblamimhabaa").setValue(dateSumm("new_taarihbdikatblamimahrona", e))
    }
}
function new_mirvahbdikotblamimbehodashim_onchange() {
    Xrm.Page.getAttribute("new_taarihbdikatblamimahrona").fireOnChange()
}
function new_taarihbdikatblamimhabaa_onchange() {
    Xrm.Page.getAttribute("new_taarihbdikatblamimahrona").fireOnChange()
}
