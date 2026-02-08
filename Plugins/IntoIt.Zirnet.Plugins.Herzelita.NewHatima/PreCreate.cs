using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace IntoIt.Zirnet.Plugins.Herzelita.NewHatima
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
                    Entity target = context.InputParameters["Target"] as Entity;
                    if (target.Contains("new_hatima") && target["new_hatima"] != null)
                    {
                        EntityReference new_hatima = (EntityReference)target["new_hatima"];
                        Entity new_kartisrehev = service.Retrieve("new_kartisrehev", new_hatima.Id, new ColumnSet("new_mihsat_km"));
                        if (new_kartisrehev != null)
                        {
                            if (target.Contains("new_teudatzehut") && target["new_teudatzehut"] != null)
                                new_kartisrehev["new_teudatzehut1"] = target["new_teudatzehut"];
                            if (target.Contains("new_shemprati") && target["new_shemprati"] != null)
                                new_kartisrehev["new_shemprati"] = target["new_shemprati"];
                            if (target.Contains("new_shemmishpaha") && target["new_shemmishpaha"] != null)
                                new_kartisrehev["new_shemmishpaha"] = target["new_shemmishpaha"];
                            if (target.Contains("new_misparoved") && target["new_misparoved"] != null)
                                new_kartisrehev["new_misparoved"] = target["new_misparoved"];
                            if (target.Contains("new_hevra") && target["new_hevra"] != null)
                                new_kartisrehev["new_hevra"] = target["new_hevra"];
                            if (target.Contains("new_mahlaka") && target["new_mahlaka"] != null)
                                new_kartisrehev["new_mahlaka"] = target["new_mahlaka"];
                            if (target.Contains("new_costcenter") && target["new_costcenter"] != null)
                                new_kartisrehev["new_costcenter"] = target["new_costcenter"];
                            if (target.Contains("new_makomavoda") && target["new_makomavoda"] != null)
                                new_kartisrehev["new_makomavoda"] = target["new_makomavoda"];
                            if (target.Contains("new_taarihhidushrishayon") && target["new_taarihhidushrishayon"] != null)
                            {
                                DateTime new_taarihhidushrishayon = (DateTime)target["new_taarihhidushrishayon"];
                                new_kartisrehev["new_taarihhidushrishayon"] = new_taarihhidushrishayon.Day+"/"+ new_taarihhidushrishayon.Month+"/"+ new_taarihhidushrishayon.Year;
                            }
                                
                            decimal km = 0.0M;
                            if (target.Contains("new_kilometraj_behatima") && target["new_kilometraj_behatima"] != null)
                            {
                                new_kartisrehev["new_kilometers"] = target["new_kilometraj_behatima"];
                                new_kartisrehev["new_kilometraj_behatima"] = target["new_kilometraj_behatima"];
                                km = (decimal)target["new_kilometraj_behatima"];
                            }
                            if (new_kartisrehev.Contains("new_mihsat_km"))
                            {
                                decimal getmichsa = (decimal)new_kartisrehev["new_mihsat_km"];
                                if (getmichsa > 0)
                                    new_kartisrehev["new_etrat_mehsat_km"] = getmichsa - km;
                            }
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
