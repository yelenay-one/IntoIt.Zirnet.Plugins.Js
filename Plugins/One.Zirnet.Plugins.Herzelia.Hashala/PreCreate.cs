using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;

namespace One.Zirnet.Plugins.Herzelia.Hashala
{
    public class PreCreate :IPlugin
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
                    Entity entity = context.InputParameters["Target"] as Entity;
                    if (entity.LogicalName != "new_hashala")
                        return;


                    if (entity.Contains("new_rehev1") && entity["new_rehev1"] != null && entity.Contains("new_metaarih") && entity["new_metaarih"] != null)
                    {
                        Guid rehev = ((EntityReference)entity["new_rehev1"]).Id;
                        DateTime new_metaarih_hashala = ((DateTime)entity["new_metaarih"]);

                        QueryExpression query = new QueryExpression("new_hatima");
                        query.Criteria.AddCondition(new ConditionExpression("new_rehevhatima", ConditionOperator.Equal, rehev));
                       // query.Criteria.AddCondition(new ConditionExpression("new_metaarih", ConditionOperator.Equal, teudatzehut));
                      //  query.Criteria.AddCondition(new ConditionExpression("statecode", ConditionOperator.Equal, 0));
                        query.ColumnSet.AllColumns = true;
                        EntityCollection coll = service.RetrieveMultiple(query);
                        EntityReference driver = null;
                        foreach (Entity ent in coll.Entities)
                        {
                          if(ent.Contains("new_metaarih") && ent["new_metaarih"] != null && 
                                ent.Contains("new_adtaarih") && ent["new_adtaarih"] != null &&
                                ent.Contains("new_teudatzehut") && ent["new_teudatzehut"] != null)
                            {
                                if(new_metaarih_hashala > (DateTime)ent["new_metaarih"] && new_metaarih_hashala < (DateTime)ent["new_adtaarih"])
                                driver = (EntityReference)ent["new_teudatzehut"];
                            }
                            else if (ent.Contains("new_metaarih") && ent["new_metaarih"] != null && new_metaarih_hashala > (DateTime)ent["new_metaarih"] &&
                                ent.Contains("new_teudatzehut") && ent["new_teudatzehut"] != null)
                            {
                                driver = (EntityReference)ent["new_teudatzehut"];
                            }


                        }
                        entity["new_previosdriver_id"] = driver;
                       Entity acc = service.Retrieve("account", driver.Id, new ColumnSet(new string[] { "new_shemprati", "new_shemmishpaha" }));
                        entity["new_previosdriver_name"] = acc["new_shemprati"].ToString() + " " + acc["new_shemmishpaha"].ToString();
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
