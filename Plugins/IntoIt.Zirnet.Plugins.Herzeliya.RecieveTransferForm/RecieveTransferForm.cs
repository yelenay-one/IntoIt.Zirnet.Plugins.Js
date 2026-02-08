using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;

namespace IntoIt.Zirnet.Plugins.Herzeliya.RecieveTransferForm
{
    public class RecieveTransferForm : IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory organizationServiceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = organizationServiceFactory.CreateOrganizationService(new Guid?(context.UserId));

            if (context.InputParameters.Contains("Target") && context.InputParameters["Target"] is Entity)
            {
                Entity target = context.InputParameters["Target"] as Entity;
                if (target.Contains("new_filled_while") && target["new_filled_while"] != null 
                    && (target["new_filled_while"] as OptionSetValue).Value == 100000001) //החזרה
                {
                    Entity hatima = new Entity("new_hatima");
                    hatima["new_teudatzehut"] = GetMahleketRehev(service);
                    hatima["new_metaarih"] = target["createdon"];
                    hatima["new_kilometraj_behatima"] = target["new_meter_reading"];
                    hatima["new_rehevhatima"] = target["new_kartisrehev_id"];

                    service.Create(hatima);
                }
            }
        }

        private EntityReference GetMahleketRehev(IOrganizationService service)
        {
            EntityReference res = null;
            QueryExpression query = new QueryExpression("contact");
            query.Criteria.AddCondition("name", ConditionOperator.Equal, "1");

            EntityCollection coll = service.RetrieveMultiple(query);
            if (coll.Entities.Count > 0)
                res = coll.Entities[0].ToEntityReference();
            return res;
        }
    }
}
