using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace IntoIt.Zirnet.Plugins.Herzeliya.Account
{
    public class PreSetState : IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            try
            {
                IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
                IOrganizationServiceFactory organizationServiceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
                IOrganizationService service = organizationServiceFactory.CreateOrganizationService(new Guid?(context.UserId));

                if (context.InputParameters.Contains("EntityMoniker") && context.InputParameters["EntityMoniker"] is EntityReference)
                {
                    Guid accountId = ((EntityReference)context.InputParameters["EntityMoniker"]).Id;
                    int state = ((OptionSetValue)context.InputParameters["State"]).Value;
                    if (state == 1)
                    {
                        QueryExpression query = new QueryExpression("account");
                        query.Criteria.AddCondition("parentaccountid", ConditionOperator.Equal, accountId);
                        EntityCollection coll = service.RetrieveMultiple(query);
                        if (coll != null && coll.Entities.Count > 0)
                        {
                            foreach (Entity account in coll.Entities)
                            {
                                account["statecode"] = new OptionSetValue(1);
                                service.Update(account);
                            }
                        }
                    }

                   

                }
            }
           
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException("An Exception occurred in the SetStatePlugin plug-in.", ex);
            }

        }
    }
}
