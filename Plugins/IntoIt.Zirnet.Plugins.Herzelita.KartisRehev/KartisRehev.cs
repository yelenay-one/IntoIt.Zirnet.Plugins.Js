using Microsoft.Crm.Sdk.Messages;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Messages;
using Microsoft.Xrm.Sdk.Metadata;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace IntoIt.Zirnet.Plugins.Herzelita.KartisRehev
{
    public class KartisRehev : IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory organizationServiceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = organizationServiceFactory.CreateOrganizationService(context.UserId);

            if (context.InputParameters.Contains("Target") && context.InputParameters["Target"] is Entity)
            {
                Entity target = context.InputParameters["Target"] as Entity;
                Entity preImg = null;
                if (context.PreEntityImages.Contains("img"))
                    preImg = context.PreEntityImages["img"] as Entity;
                //Km
                if (target.Contains("new_mirvah_tipulim_bekilometrim") || target.Contains("new_kilometraj_hanohehi") || target.Contains("new_kilometers"))
                    update_kartisrehev1(target, preImg);

                //Rehev
                if (context.MessageName.ToLower() == "update")
                {
                    if (target.Contains("new_taarihbdikaahrona") || target.Contains("new_mirvahtipulimbehodashim"))
                        update_kartisrehev2(service, target, preImg, "new_taarihbdikaahrona", "new_taarihbdikahabaa", "new_mirvahtipulimbehodashim", 1);

                    if (target.Contains("new_taarihbdikatkufatit") || target.Contains("new_tvahbehodashim"))
                        update_kartisrehev2(service, target, preImg, "new_taarihbdikatkufatit", "new_taarihbdikatkuftithabaa", "new_tvahbehodashim", 2);

                    if (target.Contains("new_taarihtokefbdikatmehandes") || target.Contains("new_taarihbdikatmehandeshabaa"))
                        update_kartisrehev2(service, target, preImg, "new_taarihtokefbdikatmehandes", "new_mirvahbdikotmehandesbehodashim", "new_taarihbdikatmehandeshabaa", 2);

                    if (target.Contains("new_taarihbdikatkiyulahrona") || target.Contains("new_taarihbdikatkiyul"))
                        update_kartisrehev2(service, target, preImg, "new_taarihbdikatkiyul", "new_mirvahbdikotkiyulbahodshim", "new_taarihbdikatkiyul", 2);

                    if (target.Contains("new_taarihbdikatblamimahrona") || target.Contains("new_taarihbdikatblamimhabaa"))
                        update_kartisrehev2(service, target, preImg, "new_taarihbdikatblamimahrona", "new_mirvahbdikotblamimbehodashim", "new_taarihbdikatblamimhabaa", 2);

                    if (target.Contains("new_status") && target["new_status"] != null) {
                        CloseNew_hatima(target, service);
                    }
                }
                //KMLogic
                if (target.Contains("new_kilometers") || target.Contains("new_mihsat_km"))
                    update_kartisrehev3(target, preImg);
            }
        }


        public void CloseNew_hatima(Entity target, IOrganizationService service)
        {
            int new_status = ((OptionSetValue)target["new_status"]).Value;
            if (new_status == 3)
            {
                QueryExpression query = new QueryExpression("new_hatima");
                query.Orders.Add(new OrderExpression("createdon",OrderType.Descending));
                query.ColumnSet = new ColumnSet("createdon");
                query.Criteria.AddCondition("new_rehevhatima", ConditionOperator.Equal, target.Id);
                EntityCollection coll = service.RetrieveMultiple(query);
                if (coll != null && coll.Entities.Count > 0)
                {
                   
                    //SetStateRequest state = new SetStateRequest();
                    //state.State = new OptionSetValue(1);
                    //state.Status = new OptionSetValue(2);
                    //state.EntityMoniker = coll.Entities[0].ToEntityReference();
                    //SetStateResponse stateSet = (SetStateResponse)service.Execute(state);
                    Entity new_hatima = new Entity("new_hatima");
                    new_hatima.Id = coll.Entities[0].Id;
                    new_hatima["new_statushatima"] = true;
                    service.Update(new_hatima);
                }

            }
        }
        private object GetField(Entity target, Entity preImg, string field)
        {
            object res = null;
            if (target.Contains(field) && target[field] != null)
                res = target[field];
            else if (preImg != null && preImg.Contains(field) && preImg[field] != null)
                res = preImg[field];
            return res;
        }
        private string GetOptionsSetTextForValue(IOrganizationService service, string entityName, string attributeName, int selectedValue)
        {
            RetrieveAttributeRequest retrieveAttributeRequest = new RetrieveAttributeRequest
            {
                EntityLogicalName = entityName,
                LogicalName = attributeName,
                RetrieveAsIfPublished = true
            };
            RetrieveAttributeResponse retrieveAttributeResponse = (RetrieveAttributeResponse)service.Execute(retrieveAttributeRequest);
            PicklistAttributeMetadata retrievedPicklistAttributeMetadata = (PicklistAttributeMetadata)retrieveAttributeResponse.AttributeMetadata;// Get the current options list for the retrieved attribute.
            OptionMetadata[] optionList = retrievedPicklistAttributeMetadata.OptionSet.Options.ToArray();
            string selectedOptionLabel = null;
            foreach (OptionMetadata oMD in optionList)
            {
                if (oMD.Value == selectedValue)
                {
                    selectedOptionLabel = oMD.Label.LocalizedLabels[0].Label.ToString();
                    break;
                }
            }
            return selectedOptionLabel;
        }

        //KM
        private void update_kartisrehev1(Entity target, Entity preImg)
        {
            Decimal new_mirvah_tipulim_bekilometrim = 0;
            Decimal new_kilometraj_hanohehi = 0;
            Decimal new_kilometers = 0;
            Decimal new_kilometraj_betipul_haba1 = 0;
            Decimal new_kilometraj_betipul_haba2 = 0;

            object res1 = GetField(target, preImg, "new_mirvah_tipulim_bekilometrim");
            object res2 = GetField(target, preImg, "new_kilometraj_hanohehi");
            object res3 = GetField(target, preImg, "new_kilometers");
            object res4 = GetField(target, preImg, "new_kilometraj_betipul_haba");

            if (res1 != null)
                new_mirvah_tipulim_bekilometrim = (Decimal)res1;
            if (res2 != null)
                new_kilometraj_hanohehi = (Decimal)res2;
            if (res3 != null)
                new_kilometers = (Decimal)res3;
            if (res4 != null)
            {
                new_kilometraj_betipul_haba1 = (Decimal)res4;
                new_kilometraj_betipul_haba2 = (Decimal)res4;
            }

            Decimal num1 = 0;
            Decimal num3 = new_mirvah_tipulim_bekilometrim + new_kilometraj_hanohehi;
            if (num3 - new_kilometers <= 1 && new_kilometers - num3 <= 1 && num1 - new_kilometraj_betipul_haba2 <= 1 && new_kilometraj_betipul_haba2 - num1 <= 1)
                return;

            Decimal num4 = num3 - new_kilometraj_betipul_haba1;
            target["new_kilometraj_betipul_haba"] = num3;
            target["new_hefresh_km_letipul"] = num4;
        }

        //Rehev
        private void update_kartisrehev2(IOrganizationService service, Entity target, Entity preImg, string tar, string NextTar, string hod, int strOrPic)
        {
            DateTime d1 = DateTime.MinValue;
            var d1temp = GetField(target, preImg, tar);
            if (d1temp != null)
                d1 = (DateTime)GetField(target, preImg, tar);
            string s1 = null;
            if (strOrPic == 1)
                s1 = (string)GetField(target, preImg, hod);
            else
            {
                OptionSetValue v1 = ((OptionSetValue)GetField(target, preImg, hod));
                if (v1 != null)
                    s1 = GetOptionsSetTextForValue(service, target.LogicalName, hod, v1.Value);
            }

            if (string.IsNullOrWhiteSpace(s1))
                return;

            if (d1 != DateTime.MinValue)
            {
                d1 = d1.AddMonths(Convert.ToInt32(s1));
                target[NextTar] = d1;
            }

        }

        //KMLogic
        private void update_kartisrehev3(Entity target, Entity preImg)
        {
            Decimal num1 = 0;
            Decimal num3 = 0;

            object res1 = GetField(target, preImg, "new_kilometers");
            if (res1 != null)
                num1 = (Decimal)res1;

            object res2 = GetField(target, preImg, "new_mihsat_km");
            if (res2 != null)
                num3 = (Decimal)res2;

            Decimal num5 = num3 - num1;

            target["new_etrat_mehsat_km"] = num5;
            if (target.Contains("new_kilometers") && target["new_kilometers"] != null)
                target["new_taarihrituk"] = DateTime.Now;
        }
    }
}
