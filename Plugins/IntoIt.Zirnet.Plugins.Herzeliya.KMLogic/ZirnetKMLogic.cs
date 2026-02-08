using Microsoft.Xrm.Sdk;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;




// All functionality moved to "IntoIt.Zirnet.Plugins.Herzelita.KartisRehev"






namespace IntoIt.Zirnet.Plugins.Herzeliya.KMLogic
{
    public class ZirnetKMLogic : IPlugin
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
                Entity preImg = null;
                Entity postImg = context.PostEntityImages["MyImage"];
                if (context.PreEntityImages.Contains("MyImage"))
                    preImg = context.PreEntityImages["MyImage"];
                
                if (postImg != null)
                {
                    Decimal num1 = 0;
                    Decimal num2 = 0;
                    Decimal num3 = 0;
                    if (postImg.Contains("new_kilometers") && postImg["new_kilometers"] != null)
                        num1 = Convert.ToDecimal(postImg["new_kilometers"]);
                    if (preImg != null && preImg.Contains("new_kilometers") && preImg["new_kilometers"] != null)
                        num2 = Convert.ToDecimal(postImg["new_kilometers"]);
                    if (postImg.Contains("new_mihsat_km") && postImg["new_mihsat_km"] != null)
                        num3 = Convert.ToDecimal(postImg["new_mihsat_km"]);

                    Decimal num5 = num3 - num1;

                    Entity ent = new Entity("new_kartisrehev");
                    ent.Id = postImg.Id;
                    ent["new_etrat_mehsat_km"] = num5;
                    if (num1 != num2)
                        ent["new_taarihrituk"] = DateTime.Now;
                    service.Update(ent);
                }
            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException(string.Format("Exception: {0}", (object)ex.ToString()));
            }
        }
    }
}
