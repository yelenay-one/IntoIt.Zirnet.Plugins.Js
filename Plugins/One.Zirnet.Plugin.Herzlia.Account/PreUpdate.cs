using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;

namespace One.Zirnet.Plugin.Herzlia.Account
{
    public class PreUpdate :IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory organizationServiceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = organizationServiceFactory.CreateOrganizationService(new Guid?(context.UserId));

            if (!context.InputParameters.Contains("Target"))
                return;
           // Entity preImg = context.PreEntityImages["img"];
            Entity target = context.InputParameters["Target"] as Entity;
            if (target.LogicalName != "account")
                return;

            //new_statusnaag == לא פעיל 7
            //פעיל = 6
            if (target.Contains("new_statusnaag") && target["new_statusnaag"] != null && (((OptionSetValue)target["new_statusnaag"]).Value == 7 || ((OptionSetValue)target["new_statusnaag"]).Value == 6))// סטטוס הנהג = לא פעיל
            {
                QueryExpression query = new QueryExpression("account");
                query.ColumnSet.AllColumns = true;
                query.Criteria.AddCondition(new ConditionExpression("parentaccountid", ConditionOperator.Equal, target.Id));
                EntityCollection entcoll = service.RetrieveMultiple(query);

                foreach (Entity ent in entcoll.Entities)
                {
                    if (((OptionSetValue)target["new_statusnaag"]).Value == 7)
                        ent["new_statusnaag"] = new OptionSetValue(7);
                    else
                        ent["new_statusnaag"] = new OptionSetValue(5);//משפחה

                    service.Update(ent);
                }
            }
        }
    }
}
