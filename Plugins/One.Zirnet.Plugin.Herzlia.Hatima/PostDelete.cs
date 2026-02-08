using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;

namespace One.Zirnet.Plugin.Herzlia.Hatima
{
    public class PostDelete : IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory organizationServiceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = organizationServiceFactory.CreateOrganizationService(context.UserId);
            try
            {
                if (context.InputParameters.Contains("Target") && context.InputParameters["Target"] is EntityReference)
                {
                    EntityReference target = (EntityReference)context.InputParameters["Target"];
                    if (target.LogicalName != "new_hatima")
                        return;


                    Entity img = null;
                    if (context.PreEntityImages.Contains("img"))
                        img = context.PreEntityImages["img"] as Entity;

                    if (img.Contains("new_teudatzehut") && img["new_rehevhatima"] != null)
                    {
                        Guid teudatzehut = ((EntityReference)img["new_teudatzehut"]).Id;
                        Guid rehevhatima = ((EntityReference)img["new_rehevhatima"]).Id;

                        

                       
                        QueryExpression query = new QueryExpression("new_kartisrehev");
                        query.Criteria.AddCondition(new ConditionExpression("new_kartisrehevid", ConditionOperator.Equal, rehevhatima));
                        query.Criteria.AddCondition(new ConditionExpression("new_teudatzehut1", ConditionOperator.Equal, teudatzehut));
                        query.Criteria.AddCondition(new ConditionExpression("statecode", ConditionOperator.Equal, 0));
                        query.ColumnSet.AllColumns = true;
                        EntityCollection coll = service.RetrieveMultiple(query);
                        foreach (Entity ent in coll.Entities)
                        {
                            Entity new_kartisrehev = new Entity("new_kartisrehev");
                            new_kartisrehev.Id = ent.Id;
                            new_kartisrehev["new_teudatzehut1"] = null;
                            new_kartisrehev["new_shemprati"] = null;
                            new_kartisrehev["new_shemmishpaha"] = null;
                            new_kartisrehev["new_misparoved"] = null;
                            new_kartisrehev["new_costcenter"] = null;

                            new_kartisrehev["new_hevra"] = null;
                            new_kartisrehev["new_mahlaka"] = null;
                            new_kartisrehev["new_kilometraj_behatima"] = 0.0;

                            new_kartisrehev["new_taarihhidushrishayon"] = null;
                            new_kartisrehev["new_makomavoda"] = null;
                            service.Update(new_kartisrehev);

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
