using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;

namespace IntoIt.Zirnet.Plugins.BdikotTipulim
{
    public class PostCreate :IPlugin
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
                    if (!context.InputParameters.Contains("Target"))
                        return;
                    // Entity preImg = context.PreEntityImages["img"];
                    Entity target = context.InputParameters["Target"] as Entity;
                    if (target.LogicalName != "new_bdikottipulim")
                        return;
                    if (target.Contains("new_kilometraj") && target["new_kilometraj"] != null && (decimal)target["new_kilometraj"] > 0 &&
                        target.Contains("new_bdikottipulim") && target["new_bdikottipulim"] != null)//רכב
                    {
                        EntityReference kartisrehevRef  = (EntityReference)target["new_bdikottipulim"];//רכב
                        Entity new_kartisrehev = service.Retrieve("new_kartisrehev", kartisrehevRef.Id, new ColumnSet("new_kilometers", "new_taarihbdikaahrona"));//ק"מ  ,תאריך טיפול אחרון
                        //,"new_kilometraj", "new_kilometrajbetipulaba"
                        if (new_kartisrehev != null)
                        {
                            decimal kilometrajInCar = 0;
                            decimal new_kilometraj_hanohehi = 0;
                            DateTime new_taarihbdikaahrona = DateTime.MinValue;
                            bool updated = false;

                            if (new_kartisrehev.Contains("new_kilometers") && new_kartisrehev["new_kilometers"] != null)//קילומטרז'
                                kilometrajInCar = (decimal)new_kartisrehev["new_kilometers"];

                            if (new_kartisrehev.Contains("new_taarihbdikaahrona") && new_kartisrehev["new_taarihbdikaahrona"] != null)//תאריך טיפול אחרון
                                new_taarihbdikaahrona = (DateTime)new_kartisrehev["new_taarihbdikaahrona"];

                            if (target.Contains("new_kilometraj") && target["new_kilometraj"] != null && (decimal)target["new_kilometraj"] > kilometrajInCar)
                            {
                                new_kartisrehev["new_kilometers"] = (decimal)target["new_kilometraj"];
                                new_kilometraj_hanohehi = (decimal)target["new_kilometraj"];
                                updated = true;
                            }

                            if (target.Contains("new_taarihhatipul") && target["new_taarihhatipul"] != null  && (DateTime)target["new_taarihhatipul"] > new_taarihbdikaahrona)//תאריך הטיפול
                            {
                                new_kartisrehev["new_kilometraj_hanohehi"] = new_kilometraj_hanohehi; //קילומטרז' הנוכחי
                                new_kartisrehev["new_taarihbdikaahrona"] = (DateTime)target["new_taarihhatipul"];//תאריך טיפול אחרון
                                updated = true;
                            }

                            if (updated)
                                service.Update(new_kartisrehev);

                          
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException(string.Format("IntoIt.Zirnet.Plugins.BdikotTipulim PostCreate: {0}", (object)ex.ToString()));
            }

        }
    }
}