using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Messages;
using Microsoft.Xrm.Sdk.Metadata;
using Microsoft.Xrm.Sdk.Query;
using System;

namespace IntoIt.Zirnet.Plugins.Herzeliya.Dgamim
{
    public class ZirnetDgamim : IPlugin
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
            ChangeInKvutza(context, service, entityPost, entityPre);
            ChangeInMirvahTipulim(context, service, entityPost, entityPre);
            ChangeInMirvahTipulimBehodashim(context, service, entityPost, entityPre);
        }

        private void idkun_kartisrehev(IOrganizationService service, Entity entityPost, string newField, int change)
        {
            QueryExpression query = new QueryExpression("new_kartisrehev");
            query.Criteria.AddCondition("new_degemrehev", ConditionOperator.Equal, entityPost.Id);
            ColumnSet columnSet = new ColumnSet();
            switch (change)
            {
                case 1:
                    query.ColumnSet.AddColumn("new_kvutza1");
                    break;
                case 2:
                    query.ColumnSet.AddColumn("new_mirvah_tipulim_bekilometrim");
                    break;
                case 3:
                    query.ColumnSet.AddColumn("new_mirvahtipulimbehodashim");
                    break;
            }
            EntityCollection coll = service.RetrieveMultiple(query);
            try
            {
                if (coll.Entities.Count <= 0)
                    return;
                Guid empty = Guid.Empty;
                for (int i = 0; i < coll.Entities.Count; ++i)
                {
                    Entity new_kartisrehev = new Entity("new_kartisrehev");
                    new_kartisrehev.Id = coll.Entities[i].Id;
                    switch (change)
                    {
                        case 1:
                            new_kartisrehev["new_kvutza1"] = newField;
                            break;
                        case 2:
                            Decimal result = new Decimal(0);
                            Decimal.TryParse(newField.ToString(), out result);
                            new_kartisrehev["new_mirvah_tipulim_bekilometrim"] = result;
                            break;
                        case 3:
                            new_kartisrehev["new_mirvahtipulimbehodashim"] = newField;
                            break;
                    }
                    service.Update(new_kartisrehev);
                }
            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException(string.Format(" Message: {0}. Stack Trace: {1}.", (object)ex.Message, (object)ex.StackTrace));
            }
        }

        private void ChangeInKvutza(IPluginExecutionContext context, IOrganizationService service, Entity entityPost, Entity entityPre)
        {
            string newField = "";
            string str = "";
            if (entityPost.Contains("new_kvuza") && entityPost["new_kvuza"] != null)
                newField = GetOptionsSetTextForValue(service, entityPost.LogicalName, "new_kvuza", (entityPost["new_kvuza"] as OptionSetValue).Value);
            if (string.IsNullOrWhiteSpace(newField))
                return;
            if (context.MessageName.ToLower() == "update")
            {
                if (entityPre.Contains("new_kvuza") && entityPre["new_kvuza"] != null)
                    str = GetOptionsSetTextForValue(service, entityPre.LogicalName, "new_kvuza", (entityPre["new_kvuza"] as OptionSetValue).Value);
                if (newField != str)
                    idkun_kartisrehev(service, entityPost, newField, 1);
            }
            else
                idkun_kartisrehev(service, entityPost, newField, 1);
        }

        private void ChangeInMirvahTipulim(IPluginExecutionContext context, IOrganizationService service, Entity entityPost, Entity entityPre)
        {
            string newField = "";
            string str = "";
            if (entityPost.Contains("new_mirvahtipulim") && entityPost["new_mirvahtipulim"] != null)
                newField = GetOptionsSetTextForValue(service, entityPost.LogicalName, "new_mirvahtipulim", (entityPost["new_mirvahtipulim"] as OptionSetValue).Value);
            if (newField == null || !(newField != ""))
                return;
            if (context.MessageName.ToLower() == "update")
            {
                if (entityPre.Contains("new_mirvahtipulim") && entityPre["new_mirvahtipulim"] != null)
                    str = GetOptionsSetTextForValue(service, entityPre.LogicalName, "new_mirvahtipulim", (entityPre["new_mirvahtipulim"] as OptionSetValue).Value);
                if (newField != str && newField != "")
                    idkun_kartisrehev(service, entityPost, newField, 2);
            }
            else
                idkun_kartisrehev(service, entityPost, newField, 2);
        }

        private void ChangeInMirvahTipulimBehodashim(IPluginExecutionContext context,IOrganizationService service, Entity entityPost, Entity entityPre)
        {
            string newField = "";
            string str = "";
            if (entityPost.Contains("new_mirvahtipulimbehodashim") && entityPost["new_mirvahtipulimbehodashim"] != null)
                newField = GetOptionsSetTextForValue(service, entityPost.LogicalName, "new_mirvahtipulimbehodashim", (entityPost["new_mirvahtipulimbehodashim"] as OptionSetValue).Value);
            if (newField == null || !(newField != ""))
                return;
            if (context.MessageName.ToLower() == "update")
            {
                if (entityPre.Contains("new_mirvahtipulimbehodashim") && entityPre["new_mirvahtipulimbehodashim"] != null)
                    str = GetOptionsSetTextForValue(service, entityPre.LogicalName, "new_mirvahtipulimbehodashim", (entityPre["new_mirvahtipulimbehodashim"] as OptionSetValue).Value);
                if (newField != str && newField != "")
                    idkun_kartisrehev(service, entityPost, newField, 3);
            }
            else
                idkun_kartisrehev(service, entityPost, newField, 3);
        }

        private string GetOptionsSetTextForValue(IOrganizationService service, string entityName, string attributeName, int selectedValue)
        {

            RetrieveAttributeRequest retrieveAttributeRequest = new RetrieveAttributeRequest
            {
                EntityLogicalName = entityName,
                LogicalName = attributeName,
                RetrieveAsIfPublished = true
            };
            RetrieveAttributeResponse retrieveAttributeResponse = (RetrieveAttributeResponse)service.Execute(retrieveAttributeRequest);
            PicklistAttributeMetadata retrievedPicklistAttributeMetadata = (PicklistAttributeMetadata)retrieveAttributeResponse.AttributeMetadata;// Get the current options list for the retrieved attribute.
            OptionMetadata[] optionList = retrievedPicklistAttributeMetadata.OptionSet.Options.ToArray();
            string selectedOptionLabel = null;
            foreach (OptionMetadata oMD in optionList)
            {
                if (oMD.Value == selectedValue)
                {
                    selectedOptionLabel = oMD.Label.LocalizedLabels[0].Label.ToString();
                    break;
                }
            }
            return selectedOptionLabel;
        }
    }
}
