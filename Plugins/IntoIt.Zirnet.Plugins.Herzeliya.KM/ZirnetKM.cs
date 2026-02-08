using Microsoft.Xrm.Sdk;
using System;



// All functionality moved to "IntoIt.Zirnet.Plugins.Herzelita.KartisRehev"



namespace IntoIt.Zirnet.Plugins.Herzeliya.KM
{
    public class ZirnetKM : IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory organizationServiceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = organizationServiceFactory.CreateOrganizationService(new Guid?(context.UserId));

            if (!context.InputParameters.Contains("Target") && !context.InputParameters.Contains("EntityMoniker"))
                return;
            Entity entityPre = new Entity();
            Entity entityPost = context.PostEntityImages["MyImage"];
            if (context.MessageName.ToLower() == "update")
                entityPre = context.PreEntityImages["MyImage"];
            if (CheckDecimalChanged(entityPost, entityPre, "new_mirvah_tipulim_bekilometrim") 
                || CheckDecimalChanged(entityPost, entityPre, "new_kilometraj_hanohehi") 
                || CheckDecimalChanged(entityPost, entityPre, "new_kilometers"))
                idkun_kartisrehev(service, entityPost, entityPre);
        }

        private bool CheckStringChanged(Entity entityPost, Entity entityPre, string field)
        {
            bool flag = false;
            string str1 = "";
            string str2 = "";
            if (entityPost.Contains(field) && entityPost[field] != null)
                str1 = entityPost[field].ToString();
            if (str1 != null && str1 != "")
            {
                if (entityPre.Contains(field) && entityPre[field] != null)
                    str2 = entityPre[field].ToString();
                if (str1 != str2 && str1 != "")
                    flag = true;
            }
            return flag;
        }

        private bool CheckDecimalChanged(Entity entityPost, Entity entityPre, string field)
        {
            bool flag = false;
            string str1 = "";
            string str2 = "";
            if (entityPost.Contains(field) && entityPost[field] != null)
                str1 = entityPost[field].ToString();
            if (str1 != null && str1 != "")
            {
                if (entityPre.Contains(field) && entityPre[field] != null)
                    str2 = entityPre[field].ToString();
                if (str1 != str2 && str1 != "")
                    flag = true;
            }
            return flag;
        }

        private void idkun_kartisrehev(IOrganizationService service, Entity entityPost, Entity entityPre)
        {
            Decimal result1 = 0;
            Decimal result2 = 0;
            Decimal result3 = 0;
            Decimal result4 = 0;
            Decimal result5 = 0;
            Decimal num1 = 0;
            if (entityPost.Contains("new_mirvah_tipulim_bekilometrim") && entityPost["new_mirvah_tipulim_bekilometrim"] != null)
                result1 = Convert.ToDecimal(entityPost["new_mirvah_tipulim_bekilometrim"]);
            if (entityPost.Contains("new_kilometraj_hanohehi") && entityPost["new_kilometraj_hanohehi"] != null)
                result2 = Convert.ToDecimal(entityPost["new_kilometraj_hanohehi"]);
            if (entityPost.Contains("new_kilometers") && entityPost["new_kilometers"] != null)
                result4 = Convert.ToDecimal(entityPost["new_kilometers"]);
            if (entityPost.Contains("new_kilometraj_betipul_haba") && entityPost["new_kilometraj_betipul_haba"] != null)
                result3 = Convert.ToDecimal(entityPost["new_kilometraj_betipul_haba"]);
            if (entityPost.Contains("new_kilometraj_betipul_haba") && entityPost["new_kilometraj_betipul_haba"] != null)
                result5 = Convert.ToDecimal(entityPost["new_kilometraj_betipul_haba"]);
            Decimal num3 = result1 + result2;
            if (num3 - result3 <= 1 && result3 - num3 <= 1 && num1 - result5 <= 1 && result5 - num1 <= 1)
                return;
            try
            {
                Decimal num4 = num3 - result4;
                Entity ent = new Entity("new_kartisrehev");
                ent.Id = entityPost.Id;
                ent["new_kilometraj_betipul_haba"] = num3;
                ent["new_hefresh_km_letipul"] = num4;
                service.Update(ent);
            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException(string.Format(" Message: {0}. Stack Trace: {1}.", (object)ex.Message, (object)ex.StackTrace));
            }
        }
    }
}
