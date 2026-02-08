using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;




// All functionality moved to "IntoIt.Zirnet.Plugins.Herzeliya.Account"





namespace IntoIt.Zirnet.Plugins.Herzeliya.WorkplaceLogic
{
    public class ZirnetWorkplacelogic : IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory organizationServiceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = organizationServiceFactory.CreateOrganizationService(new Guid?(context.UserId));

            if (!context.InputParameters.Contains("Target") && !context.InputParameters.Contains("EntityMoniker"))
                return;
            try
            {
                Entity postImg = context.PostEntityImages["MyImage"];
                if (postImg != null)
                {
                    EntityReference lookup = null;
                    if (postImg.Contains("new_makomavodaid") && postImg["new_makomavodaid"] != null)
                        lookup = (EntityReference)postImg["new_makomavodaid"];
                    Guid guid = postImg.Id;
                    QueryExpression query = new QueryExpression("new_kartisrehev");
                    query.ColumnSet.AddColumn("new_kartisrehevid");
                    query.Criteria.AddCondition("new_teudatzehut1", ConditionOperator.Equal, guid);

                    EntityCollection coll = service.RetrieveMultiple(query);
                    foreach (Entity ent in coll.Entities)
                    {
                        Entity newEnt = new Entity("new_kartisrehev");
                        newEnt.Id = ent.Id;
                        ent["new_makomavoda"] = lookup.Name;
                        service.Update(newEnt);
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
