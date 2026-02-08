using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;

namespace IntoIt.Zirnet.Plugins.BdikotTipulim
{
    public class PreDelete :IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory organizationServiceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = organizationServiceFactory.CreateOrganizationService(context.UserId);
            //try
            //{
                if (context.InputParameters.Contains("Target") && context.InputParameters["Target"] is EntityReference)
                {
                    EntityReference target = (EntityReference)context.InputParameters["Target"];
                    if (target.LogicalName != "new_bdikottipulim")
                        return;
                    throw new InvalidPluginExecutionException("לא ניתן למחוק רשומת טיפול. נא לפנות למנהל.");

                }
            //}
            //catch (Exception ex)
            //{
            //    throw new InvalidPluginExecutionException(string.Format("IntoIt.Zirnet.Plugins.BdikotTipulim PostCreate: {0}", (object)ex.ToString()));
            //}

        }
    }
}
