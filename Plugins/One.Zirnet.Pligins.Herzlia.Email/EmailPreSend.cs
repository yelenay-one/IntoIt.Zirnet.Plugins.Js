using Microsoft.Xrm.Sdk;
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace One.Zirnet.Pligins.Herzlia.Email
{
    public class EmailPreSend : IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            #region Variables
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory factory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = factory.CreateOrganizationService(context.UserId);
            #endregion Variables

            try
            {
                Entity preImg = context.PreEntityImages["img"] as Entity;
                Guid emailId = (Guid)context.InputParameters["EmailId"];

                if (preImg.Contains("description") && preImg["description"] != null)
                {
                    if (preImg["description"].ToString().Contains("קילומטרז1"))
                    {
                        Entity email = new Entity("email");
                        email.Id = emailId;
                        email["description"] = "<div dir=\"rtl\">" + preImg["description"].ToString() + "</div>";

                        service.Update(email);
                    }
                }
            }
            catch (Exception ex)
            {
                EventLog.WriteEntry("", ex.Message + Environment.NewLine + ex.StackTrace, EventLogEntryType.Error);
                throw new InvalidPluginExecutionException("An error occurred in the EmailPreSend plug-in.", ex);
            }
        }

    }

}
