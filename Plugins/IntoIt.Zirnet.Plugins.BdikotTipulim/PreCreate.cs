using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;

namespace IntoIt.Zirnet.Plugins.BdikotTipulim
{
    public class PreCreate : IPlugin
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
                        target.Contains("new_degembetipul") && target["new_degembetipul"] != null && target.Contains("new_taarihhatipul") && target["new_taarihhatipul"] != null) //דגם
                    {
                        EntityReference new_degembetipul = (EntityReference)target["new_degembetipul"];//דגם

                        //new_mirvahtipulim //מרווח טיפולים (ק"מ" )
                        //new_mirvahtipulimbehodashim מרווח טיפולים (חודשים)
                        Entity new_dgamim = service.Retrieve("new_dgamim", new_degembetipul.Id, new ColumnSet("new_mirvahtipulim", "new_mirvahtipulimbehodashim"));
                        if (new_dgamim != null)
                        {

                            //"new_kilometrajbetipulaba" //ק"מ בטיפול הבא
                            //"new_taarihhatipulhaba" //תאריך הטיפול הבא

                            DateTime new_taarihbdikaahrona = DateTime.MinValue;

                            if (new_dgamim.Contains("new_mirvahtipulim") && new_dgamim["new_mirvahtipulim"] != null)//מרווח טיפולים (ק"מ" 
                            { 
                                string new_mirvahtipulim = new_dgamim.FormattedValues["new_mirvahtipulim"];
                                decimal mirvahtipulimInt = Convert.ToDecimal(new_mirvahtipulim);
                                target["new_kilometrajbetipulaba"] = (decimal)target["new_kilometraj"] + mirvahtipulimInt;
                            }

                            if (new_dgamim.Contains("new_mirvahtipulimbehodashim") && new_dgamim["new_mirvahtipulimbehodashim"] != null)//מרווח טיפולים (חודשים)" 
                            {
                                string new_mirvahtipulimbehodashim = new_dgamim.FormattedValues["new_mirvahtipulimbehodashim"];
                                int mirvahtipulimbehodashimInt = Convert.ToInt32(new_mirvahtipulimbehodashim);
                                DateTime new_taarihhatipul = (DateTime)target["new_taarihhatipul"];
                                target["new_taarihhatipulhaba"] = new_taarihhatipul.AddMonths(mirvahtipulimbehodashimInt);
                            }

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