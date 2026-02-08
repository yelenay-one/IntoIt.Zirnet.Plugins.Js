var new_schirut;
function Form_onload() {
    collector = 0;
    collection = new Array();
    new_reference = "";
    new_costcenter = "";
    new_costcenterid = "";
    new_text = "";
    new_invoice = "";
    new_misparheshbonit = "";
    new_invoicedate = "";
    new_vendor = "";
    new_zakay = false;
    new_glvendorid = "";
    new_totalamount = 0;
    new_taxcodeid = "";
    new_tax = 0;
    new_glacctid = "";
    new_amount = 0;
    new_glzikuy_id = "";
    new_cczikuy = "";
    new_achzaka = 0;
    new_schirut = 0;
    new_lelo_maam = 0;
    new_totalwithoutvat = 0;
    new_vatnotallowed = 0;
    new_totalexp = 0;
    new_avisachzaka = 0;
    new_hefreshachzaka = 0;
    new_avisschirut = 0;
    new_hefreshschirut = 0;
    new_agratrishui = 0;
    new_insurence = 0;
    new_ribit = 0;
    if ((Xrm.Page.ui.getFormType() == 1) || (Xrm.Page.ui.getFormType() == 5)) {
        var accounts = IntoIt.Global.retrieveMultiple("Account", "AccountId", "Name eq '11111111'");
        if (accounts && accounts.length > 0) {
            IntoIt.Page.setLookup("customerid", accounts[0].AccountId, "11111111", "Account");
        }
        else
            alert("You should create an account '11111111'");

        var pricelevels = IntoIt.Global.retrieveMultiple("PriceLevel", "PriceLevelId", "Name eq '" + encodeURIComponent("מחירון ברירת מחדל") + "'");
        if (pricelevels && pricelevels.length > 0) {
            IntoIt.Page.setLookup("pricelevelid", pricelevels[0].PriceLevelId, "מחירון ברירת מחדל", "PriceLevel");
        }
        else
            alert("You should create a pricelist 'מחירון ברירת מחדל'");
        defaultRegulator('totalamountlessfreight');
        defaultRegulator('totaltax');
        defaultRegulator('freightamount');
        defaultRegulator('new_mehirahreymaam');
        defaultRegulator('discountamount');
        defaultRegulator('new_mehirlifneymaam');
        defaultRegulator('new_maam');
    }
    if (Xrm.Page.ui.getFormType() == 1) {
        Xrm.Page.getControl("new_huhavar").setVisible(false);
    }
    else {
        if (!IntoIt.Global.isUserHasRole("מנהל מערכת") && !IntoIt.Global.isUserHasRole("Finance")) {
            Xrm.Page.getControl("new_huhavar").setVisible(false);
        }
        Xrm.Page.getControl("new_huhavar").setVisible(true);
    }
    attachEvents();
    totalCalc();
    if (Xrm.Page.data.entity.getIsDirty())
        Xrm.Page.data.entity.save();
}
function attachEvents() {
    Xrm.Page.getAttribute("new_makorheshbonit").addOnChange(new_makorheshbonit_onchange);
    Xrm.Page.getAttribute("new_huhavar").addOnChange(new_huhavar_onchange);
    Xrm.Page.getAttribute("totalamountlessfreight").addOnChange(totalamountlessfreight_onchange);
    Xrm.Page.getAttribute("totaltax").addOnChange(totaltax_onchange);
    Xrm.Page.getAttribute("freightamount").addOnChange(freightamount_onchange);
    Xrm.Page.getAttribute("discountamount").addOnChange(discountamount_onchange);
    Xrm.Page.getAttribute("totalamount").addOnChange(totalamount_onchange);
    Xrm.Page.getAttribute("new_mehirahreymaam").addOnChange(new_mehirahreymaam_onchange);
    Xrm.Page.getAttribute("new_mehirlifneymaam").addOnChange(new_mehirlifneymaam_onchange);
    Xrm.Page.getAttribute("new_maam").addOnChange(new_mehirlifneymaam_onchange);
    Xrm.Page.data.entity.addOnSave(form_onSave);
}

function form_onSave() {
    totalCalc();
}
function new_heshbonitzikuy_onchange() {
    var new_heshbonitzikuy = Xrm.Page.getAttribute("new_heshbonitzikuy").getValue();
    if (new_heshbonitzikuy === true) {
        Xrm.Page.ui.tabs.get("genral_tab").sections.get("total_section_name").setVisible(false);
    }
    else {
        Xrm.Page.ui.tabs.get("genral_tab").sections.get("total_section_name").setVisible(true);
    }
}
function new_makorheshbonit_onchange() {
    alert(Xrm.Page.getAttribute("new_makorheshbonit").getValue());
}
function totalamountlessfreight_onchange() {
    totalCalc();
}
function totaltax_onchange() {
    totalCalc();
}
function freightamount_onchange() {
    totalCalc();
}
function discountamount_onchange() {
    totalCalc();
}
function totalamount_onchange() {
    totalCalc();
}
function new_huhavar_onchange() {
    new_vendorId = "";
    invoice_vendor_hebrewName = "";
    carsCollection = new Array();
    invDetails = new Array();
    driverName = "";
    new_reference = "";
    new_invoice = "";
    new_misparheshbonit = "";
    new_cczikuy = "";
    ParmMaam = 0;
    keep_amount = 0;
    keep_tax = 0;
    keep_total = 0;
    new_glzikuy_keep = 0;
    new_cczikuy_keep = 0;
    refreshVariables()
    if (Xrm.Page.ui.getFormType() == 1) {
        alert("Please, save the invoice first.");
        Xrm.Page.getAttribute(new_huhavar).setValue(false);
    }
    else {
        StartUpdate();
    }
}
function new_mehirlifneymaam_onchange() {
    totalCalc();
}
function new_mehirahreymaam_onchange() {
    totalCalc();
}
function new_maam_onchange() {
    totalCalc();
}

function createIt() {
    var new_finance = new Object();
    if (new_costcenterid && new_costcenterid !== '0')
        new_finance.new_costcenterid = {
            Id: new_costcenterid,
            LogicalName: "new_costcenter"
        };
    if (new_invoicedate)
        new_finance.New_InvoiceDate = new_invoicedate;
    if (new_vendor)
        new_finance.New_Vendor = new_vendor;
    if (new_glvendorid)
        new_finance.new_glvendorid = {
            Id: new_glvendorid,
            LogicalName: "new_glaccountcode"
        };
    if (new_taxcodeid)
        new_finance.new_taxcodeid = {
            Id: new_taxcodeid,
            LogicalName: "new_glaccountcode"
        };
    if (new_glacctid)
        new_finance.new_glacctid = {
            Id: new_glacctid,
            LogicalName: "new_glaccountcode"
        };
    if (new_glzikuy_id)
        new_finance.new_glzikuy = {
            Id: new_glzikuy_id,
            LogicalName: "new_glaccountcode"
        };
    if (new_cczikuy)
        new_finance.New_CCzikuy = new_cczikuy;
    if (new_achzaka)
        new_finance.New_achzaka = {
            Value: parseFloat(new_achzaka).toFixed(2)
        };
    if (new_schirut)
        new_finance.New_Schirut = {
            Value: parseFloat(new_schirut).toFixed(2)
        };
    if (new_lelo_maam)
        new_finance.New_lelo_maam = {
            Value: parseFloat(new_lelo_maam).toFixed(2)
        };
    if (new_totalwithoutvat)
        new_finance.New_TotalWithoutVat = {
            Value: parseFloat(new_totalwithoutvat).toFixed(2)
        };
    if (new_vatnotallowed)
        new_finance.New_VATnotallowed = {
            Value: parseFloat(new_vatnotallowed).toFixed(2)
        };
    if (new_totalexp)
        new_finance.New_TotalExp = {
            Value: parseFloat(new_totalexp).toFixed(2)
        };
    if (new_avisachzaka)
        new_finance.New_avisachzaka = {
            Value: parseFloat(new_avisachzaka).toFixed(2)
        };
    if (new_hefreshachzaka)
        new_finance.New_hefreshachzaka = {
            Value: parseFloat(new_hefreshachzaka).toFixed(2)
        };
    if (new_avisschirut)
        new_finance.New_avisschirut = {
            Value: parseFloat(new_avisschirut).toFixed(2)
        };
    if (new_hefreshschirut)
        new_finance.New_hefreshschirut = {
            Value: parseFloat(new_hefreshschirut).toFixed(2)
        };
    if (new_agratrishui)
        new_finance.New_agratrishui = {
            Value: parseFloat(new_agratrishui).toFixed(2)
        };
    if (new_insurence)
        new_finance.New_insurence = {
            Value: parseFloat(new_insurence).toFixed(2)
        };
    if (new_ribit)
        new_finance.New_ribit = {
            Value: parseFloat(new_ribit).toFixed(2)
        };
    new_finance.New_Reference = new_reference;
    new_finance.New_Text = new_text;
    new_finance.new_invoice = {
        Id: new_invoice,
        LogicalName: "invoice"
    };
    new_finance.New_misparheshbonit = new_misparheshbonit;
    if (new_zakay != null)
        new_finance.New_zakay = new_zakay;
    if (new_totalamount)
        new_finance.New_TotalAmount = {
            Value: parseFloat(new_totalamount).toFixed(4)
        };
    else
        new_finance.New_TotalAmount = {
            Value: parseFloat(0).toFixed(4)
        };
    if (new_tax)
        new_finance.New_Tax = {
            Value: parseFloat(new_tax).toFixed(4)
        };
    else
        new_finance.New_Tax = {
            Value: parseFloat(0).toFixed(4)
        };
    if (new_amount)
        new_finance.New_Amount = {
            Value: parseFloat(new_amount).toFixed(4)
        };
    else
        new_finance.New_Amount = {
            Value: parseFloat(0).toFixed(4)
        };
    var new_financeid = IntoIt.Global.create("New_finance", new_finance);
    return new_financeid;
}
function deleteIt(entityId) {
    IntoIt.Global.deleteEntity(entityId, "New_finance");
}
function defaultRegulator(fname) {
    var fName = Xrm.Page.getAttribute(fname).getValue();
    if (fName == null) {
        Xrm.Page.getAttribute(fname).setValue(0);
    }
}
function totalCalc() {
    if (Xrm.Page.ui.getFormType() != 1 && Xrm.Page.ui.getFormType() != 5) {
        var id = Xrm.Page.data.entity.getId();
        var fetxhXml = '<fetch version="1.0" output-format="xml-platform" mapping="logical" distinct="false">'
            + '  <entity name="invoicedetail">'
            + '    <attribute name="invoicedetailid" />'
            + '    <attribute name="new_zikuy_mehir_leehida" />'
            + '    <attribute name="new_zikuy_maam" />'
            + '    <filter type="and">'
            + '      <condition attribute="invoiceid" operator="eq" value="' + id + '" />'
            + '    </filter>'
            + '  </entity>'
            + '</fetch>';
        var invoicedetails = IntoIt.Global.fetchRequest(fetxhXml);
        if (invoicedetails) {
            var new_mehirlifneymaam = CalculateResult(invoicedetails, "new_zikuy_mehir_leehida");
            Xrm.Page.getAttribute("new_mehirlifneymaam").setValue(new_mehirlifneymaam);
            var new_maam = CalculateResult(invoicedetails, "new_zikuy_maam");
            Xrm.Page.getAttribute("new_maam").setValue(new_maam);
            Xrm.Page.getAttribute("new_mehirahreymaam").setValue(new_maam + new_mehirlifneymaam);
            var totalamount = Xrm.Page.getAttribute("totalamountlessfreight").getValue() +
                Xrm.Page.getAttribute("totaltax").getValue() +
                Xrm.Page.getAttribute("freightamount").getValue() +
                Xrm.Page.getAttribute("new_mehirahreymaam").getValue() -
                Xrm.Page.getAttribute("discountamount").getValue();
            Xrm.Page.getAttribute("totalamount").setValue(totalamount);
        }
    }
}
function CalculateResult(res, fildeName) {
    var total = 0;
    for (var i = 0; i < res.length; i++) {
        if (res[i][fildeName] && !isNaN(res[i][fildeName].value))
            total += parseFloat(res[i][fildeName].value);
    }
    return total;
}
function refreshVariables() {
    new_amount = 0;
    new_totalamount = 0;
    new_tax = 0;
    new_text = "";
    new_zakay = false;
    new_taxcodeid = 0;
    new_glacctid = "0";
    new_costcenter = "0";
    new_costcenterid = "0";
    driverName = "";
    new_achzaka = 0;
    new_schirut = 0;
    new_lelo_maam = 0;
    new_totalwithoutvat = 0;
    new_vatnotallowed = 0;
    new_totalexp = 0;
    new_avisachzaka = 0;
    new_hefreshachzaka = 0;
    new_avisschirut = 0;
    new_hefreshschirut = 0;
    new_agratrishui = 0;
    new_insurence = 0;
    new_ribit = 0;
}
function createForFuel(invDetailsCollection, carsArray) {
    var flg = 0;
    refreshVariables();
    for (var i = 0; i < invDetailsCollection.length; i++) {
        var tax;
        var priceperunit;
        var invDet = IntoIt.Global.retrieve("InvoiceDetail", invDetailsCollection[i][0], "New_zikuy_maam,New_Zikuy_mehir_leehida,Tax,PricePerUnit");
        //   var maam = parseInt(invDetailsCollection[i][1]);
        var maam = invDetailsCollection[i][1];
        new_costcenterid = invDetailsCollection[i][3];
        if (invDetailsCollection[i][2] == "yes") {
            flg = 0;
            var new_zikuy;
            if (invDet && invDet.New_zikuy_maam)
                new_zikuy = invDet.New_zikuy_maam.Value;
            if (new_zikuy && (new_zikuy == 1 || new_zikuy == "כן")) {
                tax = parseFloat(new_zikuy);
                if (invDet && invDet.New_Zikuy_mehir_leehida)
                    priceperunit = parseFloat(invDet.New_Zikuy_mehir_leehida.Value);
            }
            else {
                if (invDet && invDet.Tax)
                    tax = parseFloat(invDet.Tax.Value);
                if (invDet && invDet.PricePerUnit)
                    priceperunit = parseFloat(invDet.PricePerUnit.Value);
            }
            if (maam > 0)
                new_tax += (tax) * maam / 100;
            new_amount += priceperunit + (tax) * (100 - maam) / 100;
        }
        else {
            flg = 1;
            new_amount = keep_amount;
            new_totalamount = keep_amount;
            new_tax = 0;
        }
    }
    if (flg == 0)
        new_totalamount += new_amount + new_tax;
    new_taxcodeid = carsArray[2];
    new_text = carsArray[4];
    new_glacctid = carsArray[5];
    new_zakay = carsArray[6];
    new_glzikuy_id = carsArray[10];
    new_cczikuy = carsArray[9];
    createIt();
}
function deleteProducer() {
    var id = Xrm.Page.data.entity.getId();
    var fetxhXml = '<fetch version="1.0" output-format="xml-platform" mapping="logical" distinct="false">'
        + '  <entity name="new_finance">'
        + '    <attribute name="new_financeid" />'
        + '    <filter type="and">'
        + '      <condition attribute="new_invoice" operator="eq" value="' + id + '" />'
        + '    </filter>'
        + '  </entity>'
        + '</fetch>';
    var new_finances = IntoIt.Global.fetchRequest(fetxhXml);
    if (new_finances) {
        for (var i = 0; i < new_finances.length; i++) {
            if (new_finances[i].new_financeid)
                deleteIt(new_finances[i].new_financeid.value);
        }
    }
}
function createDefault(invDetailsCollection) {
    debugger;
    for (var i = 0; i < invDetailsCollection.length; i++) {
        var col = "New_achzaka,New_agratrishui,New_ahuzhiyuv,New_AVISachzaka,New_Avismaamachzaka,New_Avismaamhefreshschirut,New_AVISmaamschirut,"
            + "New_Avisschirut,New_CostCenter,New_hefreshachzaka,New_hefreshschirut,New_hiyuvoved,New_Insurence,New_lelo_maam,New_maam_achzaka,"
            + "New_maam_schirut,New_maamhefreshachzaka,New_maamribit,new_naagbehashala,new_nahag,new_rehev,New_ribit,New_schirut,New_shumhiyuv,"
            + "New_taarihtipul,New_zakay,New_Zikuy,New_zikuy_maam,New_Zikuy_mehir_leehida,PricePerUnit,ProductId,Tax,new_maam_hishtatfut_azmit,new_hishtatfut_azmit";
        var invDet = IntoIt.Global.retrieve("InvoiceDetail", invDetailsCollection[i].invoicedetailid.value, col);
        var carId;
        var carN;
        var productId;
        var product;
        var productName;
        var invDet_product_hebrewName;
        var inexId;
        var taarihTipul;
        var driverId = "";
        var invDet_product_hebrewName;
        var index;
        if (invDet) {
            if (invDet.new_rehev && invDet.new_rehev.Id) {
                carId = invDet.new_rehev.Id;
                carN = invDet.new_rehev.Name;
            }
            if (invDet.ProductId) {
                productId = invDet.ProductId.Id;
                product = IntoIt.Global.retrieve("Product", productId, "New_engname,New_maam,new_index");
                if (product) {
                    if (product.New_engname)
                        productName = product.New_engname;
                    invDet_product_hebrewName = invDet.ProductId.Name;
                    if (product.New_maam)
                        ParmMaam = product.New_maam;
                    if (product.new_index && product.new_index.Id)
                        inexId = product.new_index.Id;

                    if (inexId != 0) {
                        index = IntoIt.Global.retrieve("New_index", inexId, "new_glmaam,new_glzakay,new_gllozakay")
                        if (index && index.new_glmaam && index.new_glmaam.Id)
                            new_taxcodeid = index.new_glmaam.Id;
                    }
                    else {
                        new_taxcodeid = 0;
                        alert("There is no index in product named  " + invDet_product_hebrewName);
                    }
                }
            }
            if (invDet.New_taarihtipul) {
                taarihTipul = IntoIt.Global.convertRestDateToDateTime(invDet.New_taarihtipul);
                if (!taarihTipul)
                    alert("There is no operation date for car " + carN);
            }
            var x = 0;
            if (invDet.new_nahag && invDet.new_nahag.Id)
                driverId = invDet.new_nahag.Id;
            if (driverId != 0)
                x = 1;
            else {
                if (invDet.new_naagbehashala && invDet.new_naagbehashala.Id) {
                    driverId = invDet.new_naagbehashala.Id;
                    if (driverId != 0)
                        x = 1;
                }
            }
            if (x === 0) {
                alert("There is no driver attached in invoicedetails \n for car N " + carN + "\n from date: " + taarihTipul + "\n Records hasn't been created");
                deleteProducer();
                break;
            }
            else {
                if (driverId) {
                    var driver = IntoIt.Global.retrieve("Account", driverId, "New_ShemBeanglit");
                    if (driver.New_ShemBeanglit)
                        driverName = driver.New_ShemBeanglit;
                    else
                        driverName = "";
                }
                else
                    driverName = "";
            }
            if (invDet.New_CostCenter)
                new_costcenter = invDet.New_CostCenter;
            var new_costcenters = IntoIt.Global.retrieveMultiple("New_costcenter", "New_costcenterId,New_name", "New_name eq '" + new_costcenter + "' and new_nahag/Id eq guid'" + driverId + "'");
            if (new_costcenters && new_costcenters.length > 0) {
                new_costcenterid = new_costcenters[0].New_costcenterId;
                if (new_costcenters[0].New_name)
                    new_costcenter = new_costcenters[0].New_name;
            }
            else {
                new_costcenter = "0"
                new_costcenterid = "0";
            }
            if (invDet.ProductId)
                invDet_product_hebrewName = invDet.ProductId.Name;
            if (invDet.New_ahuzhiyuv)
                new_ahuzhiyuv = parseFloat(invDet.New_ahuzhiyuv);
            if (typeof taarihTipul != 'string')
                new_text = carN + " " + driverName + " " + productName + " " + taarihTipul.getFullYear() + "-" + (taarihTipul.getMonth() + 1) + "-" + taarihTipul.getDay();
            else {
                var taarihTipulArr = taarihTipul.split('/');
                new_text = carN + " " + driverName + " " + productName + " " + taarihTipulArr[2] + "-" + taarihTipulArr[1] + "-" + taarihTipulArr[0];
            }
            if (invDet.New_zakay != null)
                new_zakay = invDet.New_zakay;
            if (index) {
                if (new_zakay === true) {//ken
                    if (index.new_glzakay && index.new_glzakay.Id) {
                        new_glacctid = index.new_glzakay.Id;
                    }
                }
                else {
                    if (index.new_gllozakay && index.new_gllozakay.Id) {
                        new_glacctid = index.new_gllozakay.Id;
                    }
                }
            }
            var new_avisschirut = 0;
            var new_hefreshschirut = 0;
            var new_avisachzaka = 0;
            var new_hefreshachzaka = 0;
            var new_ribit = 0;
            //  var new_agratrishui = 0;
            var new_avismaamschirut = 0;
            var new_avismaamhefreshschirut = 0;
            var new_maamribit = 0;
            var new_avismaamachzaka = 0;
            var new_maamhefreshachzaka = 0;
            var new_maam_schirut = 0;
            var new_maam_achzaka = 0;
            var tax = 0;
            var new_shumhiyuv = 0;
            var priceperunit = 0;
            var new_hiyuvoved;
            var new_gl;
            var new_hishtatfut_azmit = 0;
            var new_maam_hishtatfut_azmit = 0;;
            if (invDet.new_hishtatfut_azmit && invDet.new_hishtatfut_azmit.Value)
                new_hishtatfut_azmit = parseFloat(invDet.new_hishtatfut_azmit.Value);
            if (invDet.new_maam_hishtatfut_azmit && invDet.new_maam_hishtatfut_azmit.Value)
                new_maam_hishtatfut_azmit = parseFloat(invDet.new_maam_hishtatfut_azmit.Value);

            if (invDet.New_Avisschirut && invDet.New_Avisschirut.Value)
                new_avisschirut = parseFloat(invDet.New_Avisschirut.Value);
            if (invDet.New_hefreshschirut && invDet.New_hefreshschirut.Value)
                new_hefreshschirut = parseFloat(invDet.New_hefreshschirut.Value);
            if (invDet.New_AVISachzaka && invDet.New_AVISachzaka.Value)
                new_avisachzaka = parseFloat(invDet.New_AVISachzaka.Value);
            if (invDet.New_hefreshachzaka && invDet.New_hefreshachzaka.Value)
                new_hefreshachzaka = parseFloat(invDet.New_hefreshachzaka.Value);
            if (invDet.New_ribit && invDet.New_ribit.Value)
                new_ribit = parseFloat(invDet.New_ribit.Value);
            if (invDet.New_agratrishui && invDet.New_agratrishui.Value)
                new_agratrishui = parseFloat(invDet.New_agratrishui.Value);
            if (invDet.New_AVISmaamschirut && invDet.New_AVISmaamschirut.Value)
                new_avismaamschirut = parseFloat(invDet.New_AVISmaamschirut.Value);
            if (invDet.New_Avismaamhefreshschirut && invDet.New_Avismaamhefreshschirut.Value)
                new_avismaamhefreshschirut = parseFloat(invDet.New_Avismaamhefreshschirut.Value);
            if (invDet.New_maamribit && invDet.New_maamribit.Value)
                new_maamribit = parseFloat(invDet.New_maamribit.Value);
            if (invDet.New_Avismaamachzaka && invDet.New_Avismaamachzaka.Value)
                new_avismaamachzaka = parseFloat(invDet.New_Avismaamachzaka.Value);
            if (invDet.New_maamhefreshachzaka && invDet.New_maamhefreshachzaka.Value)
                new_maamhefreshachzaka = parseFloat(invDet.New_maamhefreshachzaka.Value);
            if (invDet.New_Insurence && invDet.New_Insurence.Value)
                new_insurence = parseFloat(invDet.New_Insurence.Value);
            if (invDet.New_schirut && invDet.New_schirut.Value)
                new_schirut = parseFloat(invDet.New_schirut.Value);
            if (invDet.New_achzaka && invDet.New_achzaka.Value)
                new_achzaka = parseFloat(invDet.New_achzaka.Value);
            if (invDet.New_lelo_maam && invDet.New_lelo_maam.Value)
                new_lelo_maam = parseFloat(invDet.New_lelo_maam.Value);
            if (invDet.New_maam_schirut && invDet.New_maam_schirut.Value)
                new_maam_schirut = parseFloat(invDet.New_maam_schirut.Value);
            if (invDet.New_maam_achzaka && invDet.New_maam_achzaka.Value)
                new_maam_achzaka = parseFloat(invDet.New_maam_achzaka.Value);
            if (invDet.New_Zikuy == true) {
                if (invDet.New_zikuy_maam && invDet.New_zikuy_maam.Value)
                    tax = parseFloat(invDet.New_zikuy_maam.Value);
                if (invDet.New_Zikuy_mehir_leehida && invDet.New_Zikuy_mehir_leehida.Value)
                    priceperunit = parseFloat(invDet.New_Zikuy_mehir_leehida.Value);
            }
            else {
                if (invDet.Tax && invDet.Tax.Value)
                    tax = parseFloat(invDet.Tax.Value);
                if (invDet.PricePerUnit && invDet.PricePerUnit.Value)
                    priceperunit = parseFloat(invDet.PricePerUnit.Value);
            }
            if (invDet.New_shumhiyuv && invDet.New_shumhiyuv.Value)
                new_shumhiyuv = parseFloat(invDet.New_shumhiyuv.Value);
            var isSameProduct = false;
            if ((invDet_product_hebrewName == invoice_vendor_hebrewName) || ((invoice_vendor_hebrewName == "דלק" || invoice_vendor_hebrewName == "סונול") && invDet_product_hebrewName == "דלקן") || invoice_vendor_hebrewName == 'קשר רנט א קאר בע"מ' ||
                invoice_vendor_hebrewName == 'פסיפיק רכב ותחבורה בע"מ' || invoice_vendor_hebrewName == 'יו.טי.אס - יוניברסל פתרונות תחבורה בעמ' || invoice_vendor_hebrewName == 'יוניון מוביליטי בע"מ')
                isSameProduct = true;
            if (invDet.New_hiyuvoved)
                new_hiyuvoved = invDet.New_hiyuvoved;
            var isAvisDefault = false;
            if (invDet_product_hebrewName == "השתתפות עצמית" || invDet_product_hebrewName == "זכוי נזקים בגין גריעה")
                isAvisDefault = true;
            if ((new_hiyuvoved == "0" || new_hiyuvoved == "לא" || !new_hiyuvoved) && isSameProduct) {
                switch (invoice_vendor_hebrewName) {
                    case "יו.טי.אס - יוניברסל פתרונות תחבורה בעמ":
                    case "אוויס":  //avis
                        {
                            if (!isAvisDefault) {
                                new_amount = new_avisschirut + new_hefreshschirut + new_avisachzaka + new_hefreshachzaka + new_ribit +
                                    new_agratrishui + new_avismaamschirut + new_avismaamhefreshschirut + new_maamribit + new_insurence +
                                    (new_avismaamachzaka + new_maamhefreshachzaka) * (100 - ParmMaam) / 100;
                                if (ParmMaam > 0)
                                    new_tax = (new_avismaamachzaka + new_maamhefreshachzaka) * ParmMaam / 100;
                                else
                                    new_tax = 0;
                                new_totalwithoutvat = new_hefreshachzaka + new_avisschirut + new_hefreshschirut + new_agratrishui + new_insurence + new_ribit + new_avisachzaka;
                                new_vatnotallowed = new_avismaamschirut + new_avismaamhefreshschirut + new_maamribit + (new_avismaamachzaka + new_maamhefreshachzaka) * (100 - ParmMaam) / 100;
                                new_totalexp = new_totalwithoutvat + new_vatnotallowed;
                            }
                            else {
                                new_amount = priceperunit + (tax) * (100 - ParmMaam) / 100;

                                if (ParmMaam > 0)
                                    new_tax = (tax) * ParmMaam / 100;
                                else
                                    new_tax = 0;
                            }
                        } break;
                    case "אלבר":
                        {
                            new_amount = new_schirut + new_hefreshschirut + new_achzaka + new_lelo_maam +
                                new_maam_schirut + (new_maam_achzaka) * (100 - ParmMaam) / 100;
                            if (ParmMaam > 0)
                                new_tax = (new_maam_achzaka) * ParmMaam / 100;
                            else
                                new_tax = 0;
                            new_totalwithoutvat = new_achzaka + new_schirut + new_lelo_maam;
                            new_vatnotallowed = new_maam_schirut + (new_maam_achzaka) * (100 - ParmMaam) / 100;
                            new_totalexp = new_totalwithoutvat + new_vatnotallowed;
                        } break;
                    case 'פסיפיק רכב ותחבורה בע"מ':
                        {
                            new_amount = new_schirut + new_hefreshschirut + new_achzaka + new_lelo_maam +
                                new_maam_schirut + (new_maam_achzaka) * (100 - ParmMaam) / 100;
                            if (ParmMaam > 0)
                                new_tax = (new_maam_achzaka) * ParmMaam / 100;
                            else
                                new_tax = 0;
                            new_totalwithoutvat = new_achzaka + new_schirut + new_lelo_maam;
                            new_vatnotallowed = new_maam_schirut + (new_maam_achzaka) * (100 - ParmMaam) / 100;
                            new_totalexp = new_totalwithoutvat + new_vatnotallowed;
                        } break;
                    case 'אי וי דרייב בע"מ':
                        {
                            if (invoicemakor == 19)
                                new_amount = priceperunit + (tax);
                        } break;
                    case 'יוניון מוביליטי בע"מ':
                        {
                            var invoicemakor = Xrm.Page.getAttribute("new_makorheshbonit").getValue();
                            if (invoicemakor == 25)//חשבונית מקובץ יוניון מוביליטי בע"מ השכרה
                            {
                                debugger;
                                new_amount = new_lelo_maam + new_maam_schirut + new_maam_achzaka * (100 - ParmMaam) / 100
                                 //   new_schirut + new_maam_schirut + new_achzaka + new_insurence + new_agratrishui + new_maam_achzaka * (100 - ParmMaam) / 100

                                if (ParmMaam > 0)
                                    new_tax = (new_maam_achzaka) * ParmMaam / 100;
                                else
                                    new_tax = 0;

                                new_totalwithoutvat = new_lelo_maam;
                                new_vatnotallowed = new_schirut + (new_maam_achzaka) * (100 - ParmMaam) / 100;
                                new_totalexp = new_totalwithoutvat + new_vatnotallowed;
                            }
                            if (invoicemakor == 24)//'חשבונית מקובץ יוניון מוביליטי בע"מ כביש אגרה'
                            {
                                debugger;
                                new_amount = priceperunit + tax; // * (100 - ParmMaam) / 100
                                //if (ParmMaam > 0)
                                //    new_tax = (tax) * ParmMaam / 100;
                                //else
                                new_tax = 0;

                                new_totalwithoutvat = priceperunit + tax;
                                new_vatnotallowed = 0;// tax;
                                new_totalexp = new_totalwithoutvat;
                            }
                        } break;
                    case 'קשר רנט א קאר בע"מ':
                        {
                            debugger;

                            var invoicemakor = Xrm.Page.getAttribute("new_makorheshbonit").getValue();

                            //חשבונית מקובץ קשר רנט כביש אגרה 15
                            if (invoicemakor == 15) {
                                debugger;
                                new_amount = priceperunit + (tax) * (100 - ParmMaam) / 100
                                if (ParmMaam > 0)
                                    new_tax = (tax) * ParmMaam / 100;
                                else
                                    new_tax = 0;

                                new_totalwithoutvat = priceperunit;
                                new_vatnotallowed = tax;
                                new_totalexp = new_totalwithoutvat + new_vatnotallowed;

                            }
                            else if (invoicemakor == 13) {
                                //חשבונית מקובץ קשר רנט קשר רנט 13
                                //new_amount = new_schirut + new_hishtatfut_azmit + new_achzaka m;
                                debugger;
                               
                                new_amount = new_lelo_maam +
                                    new_maam_schirut + new_maam_hishtatfut_azmit + (new_maam_achzaka) * (100 - ParmMaam) / 100;
                                if (ParmMaam > 0)
                                    new_tax = (new_maam_achzaka) * ParmMaam / 100;
                                else
                                    new_tax = 0;

                                new_totalwithoutvat = new_achzaka + new_schirut + new_hishtatfut_azmit;
                                new_vatnotallowed = new_maam_schirut + new_maam_hishtatfut_azmit + (new_maam_achzaka) * (100 - ParmMaam) / 100;
                                new_totalexp = new_totalwithoutvat + new_vatnotallowed;


                            }
                            else if (invoicemakor == 6)//חשבונית מקליטה ידנית
                            {
                                debugger;
                                new_amount = priceperunit + (tax) * (100 - ParmMaam) / 100
                                if (ParmMaam > 0)
                                    new_tax = (tax) * ParmMaam / 100;
                                else
                                    new_tax = 0;

                                new_totalwithoutvat = priceperunit;
                                new_vatnotallowed = tax;
                                new_totalexp = new_totalwithoutvat + new_vatnotallowed;
                            }

                        } break;
                    case "ניו-קופל":
                        {
                            new_amount = new_schirut + new_hefreshschirut + new_achzaka + new_lelo_maam +
                                new_maam_schirut + (new_maam_achzaka) * (100 - ParmMaam) / 100;
                            if (ParmMaam > 0)
                                new_tax = (new_maam_achzaka) * ParmMaam / 100;
                            else
                                new_tax = 0;
                            new_totalwithoutvat = new_achzaka + new_schirut + new_lelo_maam;
                            new_vatnotallowed = new_maam_schirut + (new_maam_achzaka) * (100 - ParmMaam) / 100;
                            new_totalexp = new_totalwithoutvat + new_vatnotallowed;
                        } break;
                    default:
                        {
                            new_amount = priceperunit + (tax) * (100 - ParmMaam) / 100;
                            if (ParmMaam > 0)
                                new_tax = (tax) * ParmMaam / 100;
                            else
                                new_tax = 0;
                        } break;
                }
                new_totalamount = new_amount + new_tax;
            }
            else {
                new_amount = priceperunit + (tax) * (100 - ParmMaam) / 100;
                if (ParmMaam > 0)
                    new_tax = (tax) * ParmMaam / 100;
                else
                    new_tax = 0;
                new_totalamount = new_amount + new_tax;
            }
            var parameters = IntoIt.Global.retrieveMultiple("New_parameters", "new_gl", "New_name eq 'User G/L'");
            if (parameters && parameters.length > 0)
                new_gl = parameters[0].new_gl.Id;
            var new_sapak = Xrm.Page.getAttribute("new_sapak").getValue();
            new_vendorId = new_sapak[0].id;
            invoice_vendor_hebrewName = new_sapak[0].name;
            var new_sapakim = IntoIt.Global.retrieve("New_Sapakim", new_vendorId, "new_glsup,New_engname,New_CC,new_glid");
            var new_hiyuvoved;
            if (invDet.New_hiyuvoved != null)
                new_hiyuvoved = invDet.New_hiyuvoved;
            if (new_hiyuvoved === true && new_ahuzhiyuv == 100) {//ken
                new_amount = priceperunit + tax;
                new_glacctid = new_gl;
                new_taxcodeid = "";
                new_totalamount = new_amount;
                if (new_sapakim && new_sapakim.new_glsup && new_sapakim.new_glsup.Id)
                    new_glvendorid = new_sapakim.new_glsup.Id;
                new_cczikuy = "";
                new_glzikuy_id = "";
                new_tax = 0;
            }
            if ((new_hiyuvoved === true) && (new_ahuzhiyuv < 100) && (new_ahuzhiyuv > 0)) {
                if (new_sapakim && new_sapakim.new_glsup && new_sapakim.new_glsup.Id)
                    new_glvendorid = new_sapakim.new_glsup.Id;
                new_amount = new_shumhiyuv;
                new_glacctid = new_gl;
                new_totalamount = new_amount;
                new_tax = 0;
                var keep_new_cczikuy = new_cczikuy;
                var keep_new_glzikuy_id = new_glzikuy_id;
                var keep_new_taxcodeid = new_taxcodeid;
                new_cczikuy = "";
                new_glzikuy_id = "";
                new_taxcodeid = "";
                var new_glzikuy_name;
                createIt();
                var hiuvoved = priceperunit + tax - new_shumhiyuv;
                new_amount = ((hiuvoved) / (1 + tax / priceperunit))
                    + (hiuvoved / (1 + tax / priceperunit) * (tax / priceperunit) * (100 - ParmMaam) / 100);
                new_glacctid = new_gl;
                new_tax = hiuvoved / (1 + tax / priceperunit) * (tax / priceperunit) * ParmMaam / 100;
                new_totalamount = priceperunit + tax - new_shumhiyuv;
                if (invDet.New_zakay)
                    new_zakay = invDet.New_zakay;
                if (index) {
                    if (new_zakay === true) {//ken
                        if (index.new_glzakay && index.new_glzakay.Id)
                            new_glacctid = index.new_glzakay.Id;
                    }
                    else {
                        if (index.new_gllozakay && index.new_gllozakay.Id)
                            new_glacctid = index.new_gllozakay.Id;
                    }
                }
                if (new_sapakim.New_engname)
                    new_vendor = new_sapakim.New_engname;
                if (new_sapakim.New_CC)
                    new_cczikuy = new_sapakim.New_CC;
                if (new_sapakim.new_glid && new_sapakim.new_glid.Id) {
                    // new_glzikuy_name = new_sapakim.new_glid.Name;//YelenaMax 26062023
                    // new_glzikuy_id = new_sapakim.new_glid.Id;//YelenaMax 26062023
                }
                new_cczikuy = new_cczikuy_keep;
                // new_glzikuy_id = new_glzikuy_keep;//YelenaMax 26062023

                new_taxcodeid = keep_new_taxcodeid;
            }
            //YelenaMax 26062023
            if (new_zakay === true) {
                if (index && index.new_gllozakay && index.new_gllozakay.Id)
                    new_glzikuy_id = index.new_gllozakay.Id;
            }
            else {
                if (index && index.new_glzakay && index.new_glzakay.Id)
                    new_glzikuy_id = index.new_glzakay.Id;
            }
            //End YelenaMax 26062023
            createIt();
        }
    }
}
function collectInvoiceData() {
    new_invoice = Xrm.Page.data.entity.getId();
    new_misparheshbonit = Xrm.Page.getAttribute("new_misparheshbonit").getValue();
    new_reference = new_misparheshbonit;
    new_reference = new_reference.substring(new_reference.length - 6, new_reference.length);
    var new_taarihheshbonit = Xrm.Page.getAttribute("new_taarihheshbonit").getValue();
    if (new_taarihheshbonit)
        new_invoicedate = new_taarihheshbonit;
    var new_sapakId = Xrm.Page.getAttribute("new_sapak").getValue();
    if (new_sapakId)
        new_vendorId = new_sapakId[0].id;
    invoice_vendor_hebrewName = new_sapakId[0].name;
    var new_sapak = IntoIt.Global.retrieve("New_Sapakim", new_vendorId, "New_engname,new_glsup,New_CC,new_glid");
    if (new_sapak) {
        if (new_sapak.New_engname)
            new_vendor = new_sapak.New_engname;
        if (new_sapak.new_glsup && new_sapak.new_glsup.Id)
            new_glvendorid = new_sapak.new_glsup.Id;
        if (new_sapak.New_CC)
            new_cczikuy = new_sapak.New_CC;
        if (new_sapak.new_glid && new_sapak.new_glid.Id)
            new_glzikuy_id = new_sapak.new_glid.Id;
    }
    new_cczikuy_keep = new_cczikuy;
    new_glzikuy_keep = new_glzikuy_id;
}
function StartUpdate() {
    debugger;
    var new_huhavar = Xrm.Page.getAttribute("new_huhavar").getValue();
    if (new_huhavar === true) {
        collectInvoiceData();
        var id = Xrm.Page.data.entity.getId();
        var fetxhXml = '<fetch version="1.0" output-format="xml-platform" mapping="logical" distinct="false">'
            + '  <entity name="invoicedetail">'
            + '    <attribute name="invoicedetailid" />'
            + '    <attribute name="new_rehev" />'
            + '    <attribute name="new_taarihtipul" />'
            + '    <attribute name="productid" />'
            + '    <attribute name="priceperunit" />'
            + '    <attribute name="new_costcenter" />'
            + '    <attribute name="new_zakay" />'
            + '    <attribute name="tax" />'
            + '    <attribute name="new_nahag" />'
            + '    <attribute name="new_naagbehashala" />'
            + '    <filter type="and">'
            + '      <condition attribute="invoiceid" operator="eq" value="' + id + '" />'
            + '    </filter>'
            + '  </entity>'
            + '</fetch>';
        var invDetails = IntoIt.Global.fetchRequest(fetxhXml);
        var flg = 0;
        if (invoice_vendor_hebrewName == "דלק" || invoice_vendor_hebrewName == "סונול" || invoice_vendor_hebrewName == "שטיפומט" || invoice_vendor_hebrewName == "דרך ארץ") {
            if (invDetails && invDetails.length > 0) {
                for (var i = 0; i < invDetails.length; i++) {
                    var taarihTipul;
                    var carN;
                    var productId;
                    var productName;
                    var invDet_product_hebrewName;
                    var new_gl;
                    var product;
                    var x = 0;
                    var driverBusinessEntity_XML = "";
                    var driverId = "";
                    if (invDetails[i].new_rehev)
                        carN = invDetails[i].new_rehev.name;
                    if (invDetails[i].new_taarihtipul)
                        taarihTipul = invDetails[i].new_taarihtipul.date;
                    if (invDetails[i].productid) {
                        productId = invDetails[i].productid.value;
                        product = IntoIt.Global.retrieve("Product", productId, "New_engname,new_index,New_maam");
                        if (product && product.New_engname)
                            productName = product.New_engname;
                        invDet_product_hebrewName = invDetails[i].productid.name;
                    }
                    flg = 0;
                    var priceperunit;
                    new_cczikuy = new_cczikuy_keep;
                    new_glzikuy_id = new_glzikuy_keep;
                    if (invoice_vendor_hebrewName == "דרך ארץ" && invDet_product_hebrewName == "המצאת חשבון מפורט") {
                        flg = 1;
                        var parameters = IntoIt.Global.retrieveMultiple("New_parameters", "new_gl", "New_name eq 'Road 6'");
                        if (parameters && parameters.new_gl && parameters.new_gl.Id)
                            new_gl = parameters.new_gl.Id;
                        var new_sapak = IntoIt.Global.retrieve("New_Sapakim", new_vendorId, "new_glsup");
                        if (invDetails[i].priceperunit)
                            priceperunit = parseFloat(invDetails[i].priceperunit.value);
                        if (invDetails[i].tax)
                            tax = parseFloat(invDetails[i].tax.value);
                        new_amount = priceperunit + tax;
                        new_glacctid = new_gl;
                        new_taxcodeid = "";
                        new_totalamount = new_amount;
                        if (new_sapak && new_sapak.new_glsup && new_sapak.new_glsup.Id)
                            new_glvendorid = new_sapak.new_glsup.Id;
                        new_cczikuy = "";
                        new_glzikuy_id = "";
                        driverName = "";
                        new_tax = 0;
                        keep_amount = new_amount;
                        keep_tax = 0;
                    }
                    if (flg == 0) {
                        if (invDetails[i].new_nahag)
                            driverId = invDetails[i].new_nahag.value;
                        if (driverId)
                            x = 1;
                        else if ((invDetails[i].new_naagbehashala) && (driverId = invDetails[i].new_naagbehashala.value))
                            x = 1;
                        if (x == 0) {
                            alert("There is no driver attached in invoicedetails \n for car N " + carN + "\n Records hasn't been created");
                            deleteProducer();
                            break;
                        }
                        else {
                            var driver = IntoIt.Global.retrieve("Account", driverId, "New_ShemBeanglit");
                            if (driver && driver.New_ShemBeanglit)
                                driverName = driver.New_ShemBeanglit;
                            else
                                driverName = "";
                        }
                        if (invDetails[i].new_costcenter)
                            new_costcenter = invDetails[i].new_costcenter.value;
                        var costcenters = IntoIt.Global.retrieveMultiple("New_costcenter", "New_costcenterId", "new_nahag/Id eq guid'" + driverId + "' and New_name eq '" + new_costcenter + "'")
                        if (costcenters && costcenters.length > 0) {
                            new_costcenterid = costcenters[0].New_costcenterId;
                        }
                        else {
                            costCenterName = "0";
                            new_costcenterid = "0";
                        }
                        if (product.New_maam)
                            ParmMaam = product.New_maam
                        if (product.new_index.Id)
                            var inexId = product.new_index.Id;
                        var new_index;
                        if (inexId != 0) {
                            new_index = IntoIt.Global.retrieve("New_index", inexId, "New_indexId,new_glmaam,new_glzakay,new_gllozakay");
                            if (new_index && new_index.new_glmaam && new_index.new_glmaam.Id)
                                new_taxcodeid = new_index.new_glmaam.Id;
                        }
                        else {
                            new_taxcodeid = 0;
                            alert("There is no index in product named  " + invDet_product_hebrewName);
                        }
                        if (typeof taarihTipul != 'string')
                            new_text = carN + " " + driverName + " " + productName + " " + taarihTipul.getFullYear() + "-" + taarihTipul.getMonth() + "-" + taarihTipul.getDay();
                        else {
                            var taarihTipulArr = taarihTipul.split('/');
                            new_text = carN + " " + driverName + " " + productName + " " + taarihTipulArr[2] + "-" + taarihTipulArr[1] + "-" + taarihTipulArr[0];
                        }
                        if (invDetails[i].new_zakay)
                            new_zakay = invDetails[i].new_zakay.value;
                        if (new_zakay === '1')
                            new_zakay = true;
                        else
                            new_zakay = false;
                        if (new_zakay === true) {

                            if (new_index && new_index.new_glzakay && new_index.new_glzakay.Id)
                                new_glacctid = new_index.new_glzakay.Id;
                        }
                        else {

                            if (new_index && new_index.new_gllozakay && new_index.new_gllozakay.Id)
                                new_glacctid = new_index.new_gllozakay.Id;
                        }

                    } debugger;
                    //YelenaMax 26062023
                    if (new_zakay === true) {
                        if (new_index && new_index.new_gllozakay && new_index.new_gllozakay.Id)
                            new_glzikuy_id = new_index.new_gllozakay.Id;
                    }
                    else {
                        if (new_index && new_index.new_glzakay && new_index.new_glzakay.Id)
                            new_glzikuy_id = new_index.new_glzakay.Id;
                    }
                    //End YelenaMax 26062023

                    carsCollection[i] = new Array();
                    carsCollection[i][0] = driverId + " " + carN;
                    carsCollection[i][1] = invDetails[i].invoicedetailid.value;
                    carsCollection[i][2] = new_taxcodeid;
                    carsCollection[i][3] = new_costcenterid;
                    carsCollection[i][4] = new_text;
                    carsCollection[i][5] = new_glacctid;
                    carsCollection[i][6] = new_zakay;
                    carsCollection[i][7] = "yes";
                    if (flg == 1)
                        carsCollection[i][7] = "no";
                    carsCollection[i][8] = ParmMaam;
                    carsCollection[i][9] = new_cczikuy;
                    carsCollection[i][10] = new_glzikuy_id;
                }
            }
            carsCollection.sort();
            var tempInvDetCollection = new Array();
            var index = 1;
            for (var i = 0; i < carsCollection.length; i++) {
                if (index == 1) {
                    tempInvDetCollection[0] = new Array();
                    tempInvDetCollection[0][0] = carsCollection[i][1];
                    tempInvDetCollection[0][1] = carsCollection[i][8];
                    tempInvDetCollection[0][2] = carsCollection[i][7];
                    tempInvDetCollection[0][3] = carsCollection[i][3];
                    tempInvDetCollection[0][4] = carsCollection[i][9];
                    tempInvDetCollection[0][5] = carsCollection[i][10];
                }
                if (carsCollection.length > 1 && i + 1 < carsCollection.length) {
                    if (carsCollection[i][0] == carsCollection[i + 1][0]) {
                        tempInvDetCollection[index] = new Array();
                        tempInvDetCollection[index][0] = carsCollection[i + 1][1];
                        tempInvDetCollection[index][1] = carsCollection[i + 1][8];
                        tempInvDetCollection[index][2] = carsCollection[i + 1][7];
                        tempInvDetCollection[index][3] = carsCollection[i + 1][3];
                        tempInvDetCollection[index][4] = carsCollection[i + 1][9];
                        tempInvDetCollection[index][5] = carsCollection[i + 1][10];
                        index++;
                        if ((i + 2) == carsCollection.length) {
                            createForFuel(tempInvDetCollection, carsCollection[i]);
                            break;
                        }
                    }
                    else {
                        createForFuel(tempInvDetCollection, carsCollection[i]);
                        index = 1;
                        tempInvDetCollection = new Array();
                        if ((i + 2) > carsCollection.length) break;
                    }
                }
                else {
                    createForFuel(tempInvDetCollection, carsCollection[i]);
                    index = 1;
                    tempInvDetCollection = new Array();
                    break;
                }

            }
        }
        else {
            createDefault(invDetails);
        }
        alert("התוכנית הסתיימה");
    }
    else {
        deleteProducer();
        alert("התוכנית הסתיימה");
    }
    Xrm.Page.data.entity.save();
}