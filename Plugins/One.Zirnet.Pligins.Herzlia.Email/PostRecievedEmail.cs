using HtmlAgilityPack;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;
using System.Collections.Generic;
using System.Linq;


namespace One.Zirnet.Pligins.Herzlia.Email
{
    public class PostRecievedEmail : IPlugin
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
                    if(emailEntity.LogicalName == "email")
                    {
                        if (emailEntity.Contains("statuscode"))
                        {
                            OptionSetValue statuscode = (OptionSetValue)emailEntity["statuscode"];
                            if (statuscode.Value == 3)// recieved התקבל
                            {
                               if(emailEntity.Contains("description") && emailEntity.Contains("subject"))
                                {
                                    string htmlBody = emailEntity["description"].ToString();
                                    string subject = emailEntity["subject"].ToString();
                                    if (!subject.Contains("קילומטרז1")) return;

                                    if (string.IsNullOrWhiteSpace(htmlBody))
                                    {
                                       // tracing.Trace("אין תוכן ב-description.");
                                        return;
                                    }

                                    // נשתמש ב-HTML Agility Pack
                                    var doc = new HtmlDocument();
                                    doc.LoadHtml(htmlBody);

                                    // נאתר את כל השורות בטבלה (אפשר להרחיב לפי הצורך)
                                    var rows = doc.DocumentNode.SelectNodes("//table/tr");
                                    if (rows == null)
                                    {
                                       // tracing.Trace("לא נמצאו שורות בטבלה.");
                                        return;
                                    }

                                    var results = new List<List<string>>();

                                    foreach (var row in rows)
                                    {
                                        var cells = row.SelectNodes("th|td");
                                        if (cells == null) continue;

                                        var rowData = cells
                                            .Select(c => c.InnerText.Trim())
                                            .Where(t => !string.IsNullOrEmpty(t))
                                            .ToList();

                                        if (rowData.Any())
                                            results.Add(rowData);
                                    }

                                    // עכשיו יש לך רשימה של שורות, כל אחת רשימת ערכים
                                    foreach (var row in results)
                                    {
                                        var count = string.Join(", ", row);
                                      //  tracing.Trace($"שורה: {string.Join(", ", row)}");
                                        // לדוגמה: ניתן ליצור רשומה חדשה ב-CRM עם הערכים
                                    }










                                }
                            }
                            //QueryExpression query = new QueryExpression("new_hatima");
                            //query.Criteria.AddCondition(new ConditionExpression("new_teudatzehut", ConditionOperator.Equal, target.Id));
                            //query.Criteria.AddCondition(new ConditionExpression("new_statushatima", ConditionOperator.Equal, false));
                            //query.Criteria.AddCondition(new ConditionExpression("statecode", ConditionOperator.Equal, 0));
                            //query.ColumnSet.AllColumns = true;
                            //EntityCollection coll = service.RetrieveMultiple(query);
                            //foreach (Entity ent in coll.Entities)
                            //{
                            //    Entity hatima = new Entity("new_hatima");
                            //    hatima.Id = ent.Id;
                            //    hatima["new_costcenter"] = target["new_cc"];
                            //    service.Update(hatima);
                            //}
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