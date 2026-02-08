using Microsoft.Crm.Sdk.Messages;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using Microsoft.Xrm.Tooling.Connector;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace IntoIt.Zirnet.Jobs.Scheduler
{
    public class Logic
    {
        CrmServiceClient service;
        public Logic()
        {
            CrmBase crmBase = new CrmBase();
            service = crmBase.XrmService;
        }

        public void Execute()
        {
              ExecuteMedical();
             // KilometersUpdating();
            //  ExecuteLicense();

        }

        private void ExecuteMedical()
        {
            QueryExpression query = new QueryExpression("account");
            query.ColumnSet.AddColumn("accountid");
            query.Criteria.AddCondition("new_statusnaag", ConditionOperator.Equal, 6);//פעיל
            query.Criteria.AddCondition("emailaddress1", ConditionOperator.NotNull);

            FilterExpression filter = new FilterExpression(LogicalOperator.Or);
            filter.AddCondition("new_taarihtokefisurrefui", ConditionOperator.LastXYears, 10);
            filter.AddCondition("new_taarihtokefisurrefui", ConditionOperator.NextXDays, 14);
            filter.AddCondition("new_taarihtokefisurrefui", ConditionOperator.Null);
            query.Criteria.AddFilter(filter);

            EntityCollection coll = service.RetrieveMultiple(query);
            foreach (Entity ent in coll.Entities)
            {
                ExecuteWorkflowRequest request = new ExecuteWorkflowRequest()
                {
                    WorkflowId = new Guid(ConfigurationManager.AppSettings["Medical"]),
                    EntityId = ent.Id
                };
                service.Execute(request);
            }


            QueryExpression queryFamily = new QueryExpression("account");
            queryFamily.ColumnSet.AddColumn("accountid");
            queryFamily.Criteria.AddCondition("new_statusnaag", ConditionOperator.Equal, 5);//משפחה    
            queryFamily.Criteria.AddCondition("parentaccountid", ConditionOperator.NotNull);//נהג ראשי

            FilterExpression filterFamily = new FilterExpression(LogicalOperator.Or);
            filterFamily.AddCondition("new_taarihtokefisurrefui", ConditionOperator.LastXYears, 10);
            filterFamily.AddCondition("new_taarihtokefisurrefui", ConditionOperator.NextXDays, 14);
            filterFamily.AddCondition("new_taarihtokefisurrefui", ConditionOperator.Null);
            queryFamily.Criteria.AddFilter(filterFamily);
            LinkEntity le = queryFamily.AddLink("account", "parentaccountid", "accountid", JoinOperator.Inner);
            le.LinkCriteria.AddCondition("emailaddress1", ConditionOperator.NotNull);
            le.Columns.AddColumn("emailaddress1");
            EntityCollection collFamily = service.RetrieveMultiple(queryFamily);
            foreach (Entity ent in collFamily.Entities)
            {
                ExecuteWorkflowRequest request = new ExecuteWorkflowRequest()
                {
                    WorkflowId = new Guid(ConfigurationManager.AppSettings["Medical"]),
                    EntityId = ent.Id
                };
                service.Execute(request);
            }
        }

        private void ExecuteLicense()
        {
            QueryExpression query = new QueryExpression("account");
            query.ColumnSet.AddColumn("accountid");
            query.Criteria.AddCondition("new_statusnaag", ConditionOperator.Equal, 6);
            //query.Criteria.AddCondition("accountid", ConditionOperator.Equal, "{3ec3d866-4be3-e811-a96e-000d3a289031}");
            query.Criteria.AddCondition("emailaddress1", ConditionOperator.NotNull);
            FilterExpression filter = new FilterExpression(LogicalOperator.Or);
            filter.AddCondition("new_betokefad", ConditionOperator.LastXYears, 10);
            filter.AddCondition("new_betokefad", ConditionOperator.NextXDays, 14);
            filter.AddCondition("new_betokefad", ConditionOperator.Null);
           
            query.Criteria.AddFilter(filter);

            EntityCollection coll = service.RetrieveMultiple(query);
            foreach (Entity ent in coll.Entities)
            {
                ExecuteWorkflowRequest request = new ExecuteWorkflowRequest()
                {
                    WorkflowId = new Guid(ConfigurationManager.AppSettings["License"]),
                    EntityId = ent.Id
                };
                service.Execute(request);
            }
        }


        private void KilometersUpdating()
        {
            QueryExpression query = new QueryExpression("new_hatima");
            query.ColumnSet.AllColumns = true;
            query.Criteria.AddCondition("new_statushatima", ConditionOperator.Equal, false);
            query.Criteria.AddCondition("new_teudatzehut", ConditionOperator.NotNull);
            query.Criteria.AddCondition("new_rehevhatima", ConditionOperator.NotNull);
            EntityCollection coll = service.RetrieveMultiple(query);
            foreach (Entity ent in coll.Entities)
            {
                Guid accountId = ((EntityReference)ent.Attributes["new_teudatzehut"]).Id;
                Entity accEnt = service.Retrieve("account", accountId, new ColumnSet(new string[] { "emailaddress1" }));
                if (accEnt.Contains("emailaddress1") && accEnt["emailaddress1"] != null)
                {
                    string emailaddress = accEnt["emailaddress1"].ToString();
                    ExecuteWorkflowRequest request = new ExecuteWorkflowRequest()
                    {
                       WorkflowId = new Guid(ConfigurationManager.AppSettings["Kilometers"]),
                       EntityId = ent.Id
                    };
                    service.Execute(request);
                }

            }
        }
    }
}
