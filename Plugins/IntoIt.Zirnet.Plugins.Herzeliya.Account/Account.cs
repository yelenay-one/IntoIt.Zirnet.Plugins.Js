using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;

namespace IntoIt.Zirnet.Plugins.Herzeliya.Account
{
    public class Account : IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory organizationServiceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = organizationServiceFactory.CreateOrganizationService(new Guid?(context.UserId));

            if (!context.InputParameters.Contains("Target"))
                return;
            try
            {
                Entity new_kartisrehev = new Entity("new_kartisrehev");
                Entity postImg = context.PostEntityImages["img"];
                Entity target = context.InputParameters["Target"] as Entity;
                EntityReference new_makomavodaid = null;
                if (target.Contains("new_makomavodaid"))
                {
                    new_makomavodaid = target["new_makomavodaid"] as EntityReference;
                    new_kartisrehev["new_makomavoda"] = GetMakomAvodaName(service, new_makomavodaid);
                }
                else if (postImg.Contains("new_makomavodaid") && postImg["new_makomavodaid"] != null)
                {
                    new_makomavodaid = postImg["new_makomavodaid"] as EntityReference;
                }

                if (target.Contains("new_misparoved"))
                    new_kartisrehev["new_misparoved"] = target.GetAttributeValue<string>("new_misparoved");

                if (target.Contains("new_cc"))
                    new_kartisrehev["new_costcenter"] = target.GetAttributeValue<string>("new_cc");

                if (target.Contains("new_shemprati"))
                    new_kartisrehev["new_shemprati"] = target.GetAttributeValue<string>("new_shemprati");

                if (target.Contains("new_shemmishpaha"))
                    new_kartisrehev["new_shemmishpaha"] = target.GetAttributeValue<string>("new_shemmishpaha");

                if (new_kartisrehev.Attributes.Count > 0)
                {
                    QueryExpression query = new QueryExpression("new_kartisrehev");
                    query.ColumnSet.AddColumn("new_kartisrehevid");
                    query.Criteria.AddCondition("new_teudatzehut1", ConditionOperator.Equal, target.Id);

                    EntityCollection coll = service.RetrieveMultiple(query);
                    foreach (Entity ent in coll.Entities)
                    {
                        new_kartisrehev.Id = ent.Id;
                        service.Update(new_kartisrehev);
                    }
                }

            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException(string.Format("Exception: {0}", (object)ex.ToString()));
            }
        }

        private string GetMakomAvodaName(IOrganizationService service, EntityReference new_makomavodaid)
        {
            string res = string.Empty;
            if (new_makomavodaid != null)
            {
                if (!string.IsNullOrWhiteSpace(new_makomavodaid.Name))
                {
                    res = new_makomavodaid.Name;
                }
                else
                {
                    Entity new_makomavoda = service.Retrieve(new_makomavodaid.LogicalName, new_makomavodaid.Id, new ColumnSet("new_name"));
                    if (new_makomavoda != null)
                        res = new_makomavoda.GetAttributeValue<string>("new_name");
                }
            }
            return res;
        }
    }
}
