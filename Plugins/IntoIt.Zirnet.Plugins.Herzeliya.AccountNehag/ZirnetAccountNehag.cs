using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;
using System;




// All functionality moved to "IntoIt.Zirnet.Plugins.Herzeliya.Account"



namespace IntoIt.Zirnet.Plugins.Herzeliya.AccountNehag
{
    public class ZirnetAccountNehag : IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory organizationServiceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = organizationServiceFactory.CreateOrganizationService(new Guid?(context.UserId));

            if (!context.InputParameters.Contains("Target") && !context.InputParameters.Contains("EntityMoniker"))
                return;
            Entity entityPost = context.PostEntityImages["MyImage"];
            Entity entityPre = context.PreEntityImages["MyImage"];
            CheckFieldChanged(service, entityPost, entityPre, "new_misparoved", 1);
            CheckFieldChanged(service, entityPost, entityPre, "new_cc", 2);
            CheckFieldChanged(service, entityPost, entityPre, "new_shemprati", 3);
            CheckFieldChanged(service, entityPost, entityPre, "new_shemmishpaha", 4);
        }

        private void CheckFieldChanged(IOrganizationService service, Entity entityPost, Entity entityPre, string field, int mis)
        {
            string newField = "";
            string str = "";
            if (entityPost.Contains(field) && entityPost[field] != null)
                newField = entityPost[field].ToString();
            if (newField == null || !(newField != ""))
                return;
            if (entityPre.Contains(field) && entityPre[field] != null)
                str = entityPre[field].ToString();
            if (newField != str && newField != "")
                idkun_kartisrehev(service, entityPost, newField, mis, field);
        }

        private void idkun_kartisrehev(IOrganizationService service, Entity entityPost, string newField, int change, string Field)
        {
            if (change == 2)
                Field = "new_costcenter";

            QueryExpression query = new QueryExpression("new_kartisrehev");
            query.Criteria.AddCondition("new_teudatzehut1", ConditionOperator.Equal, entityPost.Id);
            query.ColumnSet.AddColumn(Field);

            EntityCollection coll = service.RetrieveMultiple(query);
            try
            {
                foreach (Entity ent in coll.Entities)
                {
                    Entity entity = new Entity("new_kartisrehev");
                    entity.Id = ent.Id;
                    entity[Field] = newField;
                    service.Update(entity);
                }
            }
            catch (Exception ex)
            {
                throw new InvalidPluginExecutionException(string.Format(" Message: {0}. Stack Trace: {1}.", (object)ex.Message, (object)ex.StackTrace));
            }
        }
    }
}
