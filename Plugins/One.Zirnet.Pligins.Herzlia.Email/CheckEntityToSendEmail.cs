using Microsoft.Crm.Sdk.Messages;
using Microsoft.Xrm.Sdk;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace One.Zirnet.Pligins.Herzlia.Email
{
    public class CkeckEntityToSendEmail : IPlugin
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
                    Entity emailEntity = context.InputParameters["Target"] as Entity;
                      
                    if (emailEntity.LogicalName == "incident" && emailEntity.Contains("caseorigincode"))
                    {
                        string carnum = emailEntity.Id.ToString();
                        var email = new Entity("email");
                        email["subject"] = "קילומטרז בדיקה";
                        email["description"] = @"
<p>שלום,</p>
                <p>אנא עדכן את הק""מ ברכב שמספרו</p>
<p>" + carnum +  @"</p>
                <table border='1' cellpadding='5' cellspacing='0' style='border-collapse: collapse; direction: rtl; text-align: right;'>

  <tr ><th width = '200'>קילומטרז</th>
<td width = '200' style=""border:1px solid red; padding:8px;"">     </td></tr>

</table>
   <p>תודה,</p>
   <p>מחלקת רכב</p>";

                        // <tr ><th width = '200'>מספר רכב</th>
                        //<td width = '200'> " + carnum +  @"</td></tr>

                        email["directioncode"] = true;
                        email["regardingobjectid"] = new EntityReference("incident", emailEntity.Id);
                        email["to"] = new EntityCollection(new List<Entity>
                        {
                            new Entity("activityparty")
                            {
                                ["partyid"] = new EntityReference("systemuser", new Guid("C74E9C97-40E3-ED11-A8D0-6045BD8809D0"))//yelena yakubov
                            }
                        });   
                        email["from"] = new EntityCollection(new List<Entity>
                        {
                            new Entity("activityparty")
                            {
                                ["partyid"] = new EntityReference("systemuser", new Guid("9FC965A6-E754-DE11-833F-00155DC1B803"))//Tzirnetsrv Srv
                            }
                        });
                       // email["ishtml"] = true;

                        Guid emailId = service.Create(email);
                        service.Execute(new SendEmailRequest
                        {
                            EmailId = emailId,
                           // TrackingToken = "",
                            IssueSend = true
                        });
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

