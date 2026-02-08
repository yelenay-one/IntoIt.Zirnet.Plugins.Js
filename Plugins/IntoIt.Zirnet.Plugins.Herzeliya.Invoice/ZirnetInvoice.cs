using Microsoft.Xrm.Sdk;
using System;

namespace IntoIt.Zirnet.Plugins.Herzeliya.Invoice
{
    public class ZirnetInvoice : IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory organizationServiceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = organizationServiceFactory.CreateOrganizationService(new Guid?(context.UserId));

            if (!context.InputParameters.Contains("Target"))
                return;
            Entity preImg = context.PreEntityImages["img"];
            Entity target = context.InputParameters["Target"] as Entity;
            Calculate(target, preImg);
        }

        private void Calculate(Entity target, Entity preImg)
        {
            try
            {
                decimal result1 = 0;
                decimal result2 = 0;
                decimal result3 = 0;
                decimal result4 = 0;
                decimal result5 = 0;

                Money res2 = (Money)GetField(target, preImg, "totalamountlessfreight");
                if (res2 != null)
                    result2 = res2.Value;

                Money res3 = (Money)GetField(target, preImg, "totaltax");
                if (res3 != null)
                    result3 = res3.Value;

                Money res4 = (Money)GetField(target, preImg, "new_mehirlifneymaam");
                if (res4 != null)
                    result4 = res4.Value;

                Money res5 = (Money)GetField(target, preImg, "new_sahakolbrutocolelzikuim");
                if (res5 != null)
                    result5 = res5.Value;

                object res6 = GetField(target, preImg, "new_maam");
                if (res6 != null)
                    decimal.TryParse(res6.ToString(), out result1);


                //if (postImg.Contains("totalamountlessfreight") && postImg["totalamountlessfreight"] != null)
                //    result2 = (postImg["totalamountlessfreight"] as Money).Value;
                //if (postImg.Contains("totaltax") && postImg["totaltax"] != null)
                //    result3 = (postImg["totaltax"] as Money).Value; 
                //if (postImg.Contains("new_mehirlifneymaam") && postImg["new_mehirlifneymaam"] != null)
                //    result4 = (postImg["new_mehirlifneymaam"] as Money).Value;
                //if (postImg.Contains("new_maam") && postImg["new_maam"] != null)
                //    decimal.TryParse(postImg["new_maam"].ToString(), out result1);
                //if (postImg.Contains("new_sahakolbrutocolelzikuim") && postImg["new_sahakolbrutocolelzikuim"] != null)
                //    result5 = (postImg["new_sahakolbrutocolelzikuim"] as Money).Value;

                decimal num = result2 + result3 + result4 + result1;
                if (num - result5 <= 1 && result5 - num <= 1)
                    return;
                //Entity ent = new Entity("invoice");
                //ent.Id = postImg.Id;
                target["new_sahakolbrutocolelzikuim"] = new Money(num);
                //service.Update(ent);
            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException(string.Format(" Message: {0}. Stack Trace: {1}.", (object)ex.Message, (object)ex.StackTrace));
            }
        }

        private object GetField(Entity target, Entity preImg, string field)
        {
            object res = null;
            if (target.Contains(field) && target[field] != null)
                res = target[field];
            else if (preImg.Contains(field) && preImg[field] != null)
                res = preImg[field];
            return res;
        }
    }
}
