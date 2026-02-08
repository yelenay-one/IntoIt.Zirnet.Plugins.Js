using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;

namespace One.Zirnet.Plugin.Herzlia.Account
{
    public class PostUpdate : IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory organizationServiceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = organizationServiceFactory.CreateOrganizationService(context.UserId);
            try
            {
                if (context.InputParameters.Contains("Target") && context.InputParameters["Target"] is Entity)
                {
                    Entity target = context.InputParameters["Target"] as Entity;
                    if (target.Contains("new_cc") && target["new_cc"] != null)
                    {
                        QueryExpression query = new QueryExpression("new_hatima");
                        query.Criteria.AddCondition(new ConditionExpression("new_teudatzehut", ConditionOperator.Equal, target.Id));
                        query.Criteria.AddCondition(new ConditionExpression("new_statushatima", ConditionOperator.Equal, false));
                        query.Criteria.AddCondition(new ConditionExpression("statecode", ConditionOperator.Equal, 0));
                        query.ColumnSet.AllColumns = true;
                        EntityCollection coll = service.RetrieveMultiple(query);
                        foreach(Entity ent in coll.Entities)
                        {
                            Entity hatima = new Entity("new_hatima");
                            hatima.Id = ent.Id;
                            hatima["new_costcenter"] = target["new_cc"];
                            service.Update(hatima);
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException(string.Format("Exception: {0}", (object)ex.ToString()));
            }

        }
    }
}
