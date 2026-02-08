using Microsoft.SqlServer.Server;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Text.RegularExpressions;
using System.Xml.Linq;
namespace One.Zirnet.Plugin.Herzlia.Finance
{
    public class PreCreateFinance :IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory organizationServiceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = organizationServiceFactory.CreateOrganizationService(context.UserId);
            //var externalService = organizationServiceFactory.CreateOrganizationService(null);
            try
            {
                if (context.InputParameters.Contains("Target") && context.InputParameters["Target"] is Entity)
                {
                    Entity target = context.InputParameters["Target"] as Entity;
                    if (target.LogicalName != "new_finance")
                        return;
                    if (target.Contains("new_productid") && target["new_productid"] != null && target["new_productid"].ToString() != string.Empty &&
                        target.Contains("new_vendor") && target["new_vendor"]!= null && target["new_vendor"].ToString() != string.Empty)
                    {
                        string product = target["new_productid"].ToString();
                        string vendor = target["new_vendor"].ToString();
                        if (product == "טעינה חשמלית" && vendor == "EV DRIVE LTD.")
                        {
                            GroupingByCarNumberAndDriver(target, service);
                        }
                        else if ((product == "דלקן" || product == "טעינה חשמלית") && vendor == "PAZ OIL COMPANY LTD")
                        {
                            GroupingByCarNumberAndDriver(target, service);
                        }
                        else if (vendor == "EVEDGE LTD" && product == "טעינה חשמלית" )
                        {
                            GroupingByCarNumberAndDriver(target, service);
                        }
                        else if (vendor == "Dor Alon Energy" && product == "דלקן")
                        {
                            GroupingByCarNumberAndDriver(target, service);
                        }
                        else if (vendor == "Dor Alon Energy" && product == "דלקן")
                        {
                            GroupingByCarNumberAndDriver(target, service);
                        }

                    }
                    //if (flag)
                    //{

                    //    throw new InvalidPluginExecutionException(string.Format("same rows to car number: {0}", target["new_car_number"].ToString()));

                    //}
                }
            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException();
            }

        }

        public Guid MoveFinanceRowToDetailEnt(Entity row, IOrganizationService service)
        {
            //new_finance_details
            Entity finance_details = new Entity("new_finance_details");
            if (row.Contains("new_text"))
                finance_details["new_text"] = row["new_text"];

            if (row.Contains("new_reference"))
                finance_details["new_reference"] = row["new_reference"];

            if (row.Contains("new_invoice"))
                finance_details["new_invoice"] = row["new_invoice"];

            if (row.Contains("new_zakay"))
                finance_details["new_zakay"] = row["new_zakay"];

            if (row.Contains("new_totalamount"))
                finance_details["new_totalamount"] = row["new_totalamount"];

            if (row.Contains("new_tax"))
                finance_details["new_tax"] = row["new_tax"];

            if (row.Contains("new_amount"))
                finance_details["new_amount"] = row["new_amount"];

            if (row.Contains("new_totalwithoutvat"))
                finance_details["new_totalwithoutvat"] = row["new_totalwithoutvat"];

            if (row.Contains("new_vatnotallowed"))
                finance_details["new_vatnotallowed"] = row["new_vatnotallowed"];

            if (row.Contains("new_totalexp"))
                finance_details["new_totalexp"] = row["new_totalexp"];

            if (row.Contains("new_glzikuy"))
                finance_details["new_glzikuy"] = row["new_glzikuy"];

            if (row.Contains("new_misparheshbonit"))
                finance_details["new_misparheshbonit"] = row["new_misparheshbonit"];

            if (row.Contains("new_vendor"))
                finance_details["new_vendor"] = row["new_vendor"];

            if (row.Contains("new_glvendorid"))
                finance_details["new_glvendorid"] = row["new_glvendorid"];

            if (row.Contains("new_taxcodeid"))
                finance_details["new_taxcodeid"] = row["new_taxcodeid"];

            if (row.Contains("new_glacctid"))
                finance_details["new_glacctid"] = row["new_glacctid"];

            if (row.Contains("new_cczikuy"))
                finance_details["new_cczikuy"] = row["new_cczikuy"];

            if (row.Contains("new_car_number"))
                finance_details["new_car_number"] = row["new_car_number"];

            if (row.Contains("new_driver_name"))
                finance_details["new_driver_name"] = row["new_driver_name"];

            if (row.Contains("new_achzaka"))
                finance_details["new_achzaka"] = row["new_achzaka"];

            if (row.Contains("new_schirut"))
                finance_details["new_schirut"] = row["new_schirut"];

            if (row.Contains("new_lelo_maam"))
                finance_details["new_lelo_maam"] = row["new_lelo_maam"];

            if (row.Contains("new_driver_name"))
                finance_details["new_driver_name"] = row["new_driver_name"];

            if (row.Contains("new_avisachzaka"))
                finance_details["new_avisachzaka"] = row["new_avisachzaka"];

            if (row.Contains("new_hefreshachzaka"))
                finance_details["new_hefreshachzaka"] = row["new_hefreshachzaka"];

            if (row.Contains("new_avisschirut"))
                finance_details["new_avisschirut"] = row["new_avisschirut"];

            if (row.Contains("new_insurence"))
                finance_details["new_insurence"] = row["new_insurence"];

            if (row.Contains("new_ribit"))
                finance_details["new_ribit"] = row["new_ribit"];

            if (row.Contains("new_agratrishui"))
                finance_details["new_agratrishui"] = row["new_agratrishui"];

            Guid Id = service.Create(finance_details);

            return Id;

        }

        public void GroupingByCarNumberAndDriver(Entity target, IOrganizationService service)
        {
            if (target.Contains("new_car_number") && target["new_car_number"] != null && target["new_car_number"].ToString() != string.Empty &&
                       target.Contains("new_driver_name") && target["new_driver_name"] != null && target["new_driver_name"].ToString() != string.Empty &&
                      target.Contains("new_invoice") && target["new_invoice"] != null &&
                      target.Contains("statecode"))//new_finance
            {
                try
                {
                    Guid idDet = MoveFinanceRowToDetailEnt(target, service);
                    // !!!!לקשר לtarget
                }
                catch (Exception ex) { }

                EntityReference invoice = (EntityReference)target["new_invoice"];

                QueryExpression checkExistCarAndDriver = new QueryExpression("new_finance");
                checkExistCarAndDriver.ColumnSet.AllColumns = true;
                checkExistCarAndDriver.Criteria.AddCondition("statecode", ConditionOperator.Equal, 0);
                checkExistCarAndDriver.Criteria.AddCondition("new_invoice", ConditionOperator.Equal, invoice.Id);
                checkExistCarAndDriver.Criteria.AddCondition("new_car_number", ConditionOperator.Equal, target["new_car_number"].ToString());
                checkExistCarAndDriver.Criteria.AddCondition("new_driver_name", ConditionOperator.Equal, target["new_driver_name"].ToString());
                checkExistCarAndDriver.Criteria.AddCondition("new_financeid", ConditionOperator.NotEqual, target.Id);
                EntityCollection entcoll = service.RetrieveMultiple(checkExistCarAndDriver);

                foreach (Entity entExist in entcoll.Entities)
                {

                    Entity entToUpdate = new Entity("new_finance");
                    entToUpdate.Id = entExist.Id;

                    decimal new_totalamountExist = 0;
                    decimal new_totalamountCurrent = 0;

                    if (entExist.Contains("new_totalamount"))
                    {
                        new_totalamountExist = ((Money)entExist["new_totalamount"]).Value;
                    }
                    if (target.Contains("new_totalamount"))
                    {
                        new_totalamountCurrent = ((Money)target["new_totalamount"]).Value;
                    }

                    decimal new_totalamount = new_totalamountExist + new_totalamountCurrent;
                    entToUpdate["new_totalamount"] = new Money(new_totalamount);

                    decimal new_taxExist = 0;
                    decimal new_taxCurrent = 0;

                    if (entExist.Contains("new_tax"))
                    {
                        new_taxExist = ((Money)entExist["new_tax"]).Value;
                    }
                    if (target.Contains("new_tax"))
                    {
                        new_taxCurrent = ((Money)target["new_tax"]).Value;
                    }

                    decimal new_tax = new_taxExist + new_taxCurrent;
                    entToUpdate["new_tax"] = new Money(new_tax);

                    decimal new_amountExist = 0;
                    decimal new_amountCurrent = 0;

                    if (entExist.Contains("new_amount"))
                    {
                        new_amountExist = ((Money)entExist["new_amount"]).Value;
                    }
                    if (target.Contains("new_amount"))
                    {
                        new_amountCurrent = ((Money)target["new_amount"]).Value;
                    }
                    decimal new_amount = new_amountExist + new_amountCurrent;
                    entToUpdate["new_amount"] = new Money(new_amount);

                    decimal new_totalwithoutvatExist = 0;
                    decimal new_totalwithoutvatCurrent = 0;

                    if (entExist.Contains("new_totalwithoutvat"))
                    {
                        new_totalwithoutvatExist = ((Money)entExist["new_totalwithoutvat"]).Value;
                    }
                    if (target.Contains("new_totalwithoutvat"))
                    {
                        new_totalwithoutvatCurrent = ((Money)target["new_totalwithoutvat"]).Value;
                    }

                    decimal new_totalwithoutvat = new_totalwithoutvatExist + new_totalwithoutvatCurrent;
                    entToUpdate["new_totalwithoutvat"] = new Money(new_totalwithoutvat);

                    decimal new_vatnotallowedExist = 0;
                    decimal new_vatnotallowedCurrent = 0;

                    if (entExist.Contains("new_vatnotallowed"))
                    {
                        new_vatnotallowedExist = ((Money)entExist["new_vatnotallowed"]).Value;
                    }
                    if (target.Contains("new_vatnotallowed"))
                    {
                        new_vatnotallowedCurrent = ((Money)target["new_vatnotallowed"]).Value;
                    }

                    decimal new_vatnotallowed = new_vatnotallowedExist + new_vatnotallowedCurrent;
                    entToUpdate["new_vatnotallowed"] = new Money(new_vatnotallowed);

                    decimal new_totalexpExist = 0;
                    decimal new_totalexpCurrent = 0;

                    if (entExist.Contains("new_totalexp"))
                    {
                        new_totalexpExist = ((Money)entExist["new_totalexp"]).Value;
                    }
                    if (target.Contains("new_totalexp"))
                    {
                        new_totalexpCurrent = ((Money)target["new_totalexp"]).Value;
                    }

                    decimal new_totalexp = new_totalexpExist + new_totalexpCurrent;
                    entToUpdate["new_totalexp"] = new Money(new_totalexp);

                    service.Update(entToUpdate);
                    service.Delete("new_finance", target.Id);

                }


            }
        }

      
    }
}
