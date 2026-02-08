using Microsoft.Xrm.Sdk;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;




// All functionality moved to "IntoIt.Zirnet.Plugins.Herzelita.KartisRehev"





namespace IntoIt.Zirnet.Plugins.Herzeliya.Rehev
{
    public class ZirnetRehev : IPlugin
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
            TipulString(service, entityPost, entityPre, "new_taarihbdikaahrona", "new_mirvahtipulimbehodashim");
            TipulPicklist(service, entityPost, entityPre, "new_taarihbdikatkufatit", "new_tvahbehodashim", "new_taarihbdikatkuftithabaa");
            TipulPicklist(service, entityPost, entityPre, "new_taarihtokefbdikatmehandes", "new_mirvahbdikotmehandesbehodashim", "new_taarihbdikatmehandeshabaa");
            TipulPicklist(service, entityPost, entityPre, "new_taarihbdikatkiyulahrona", "new_mirvahbdikotkiyulbahodshim", "new_taarihbdikatkiyul");
            TipulPicklist(service, entityPost, entityPre, "new_taarihbdikatblamimahrona", "new_mirvahbdikotblamimbehodashim", "new_taarihbdikatblamimhabaa");
        }

        private void TipulString(IOrganizationService service, Entity entityPost, Entity entityPre, string tar, string hod)
        {
            if (!CheckDateChanged(entityPost, entityPre, tar) && !CheckStringChanged(entityPost, entityPre, hod))
                return;
            idkun_kartisrehev(service, entityPost, entityPre, "new_taarihbdikaahrona", "new_taarihbdikahabaa", hod, 1);
        }

        private void TipulPicklist(IOrganizationService service, Entity entityPost, Entity entityPre, string tar, string hod, string tarNext)
        {
            if (!CheckDateChanged(entityPost, entityPre, tar) && !CheckPiclistChanged(entityPost, entityPre, hod))
                return;
            idkun_kartisrehev(service, entityPost, entityPre, tar, tarNext, hod, 2);
        }

        private bool CheckDateChanged(Entity entityPost, Entity entityPre, string field)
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

        private bool CheckPiclistChanged(Entity entityPost, Entity entityPre, string field)
        {
            bool flag = false;
            int str1 = int.MinValue;
            int str2 = int.MinValue;
            if (entityPost.Contains(field) && entityPost[field] != null)
                str1 = ((OptionSetValue)entityPost[field]).Value;
            if (str1 != int.MinValue)
            {
                if (entityPre.Contains(field) && entityPre[field] != null)
                    str2 = ((OptionSetValue)entityPre[field]).Value;
                if (str2 != int.MinValue && str1 != str2)
                    flag = true;
            }
            return flag;
        }

        private void idkun_kartisrehev(IOrganizationService service, Entity entityPost, Entity entityPre, string tar, string NextTar, string hod, int strOrPic)
        {
            int s = int.MinValue;
            string str1 = "";
            string str2 = "";
            int result = 0;
            if (entityPre.Contains(tar) && entityPre[tar] != null)
                str2 = entityPre[tar].ToString();
            if (entityPost.Contains(tar) && entityPost[tar] != null)
                str1 = entityPost[tar].ToString();
            if (strOrPic == 1)
            {
                if (entityPost.Contains(hod) && entityPost[hod] != null)
                    s = ((OptionSetValue)entityPost[hod]).Value;
            }
            else if (entityPost.Contains(hod) && entityPost[hod] != null)
                s = ((OptionSetValue)entityPost[hod]).Value;
            if (!(s != int.MinValue))
                return;
            if (str2 == "")
                str2 = str1;
            if (str2 != "")
            {
                DateTime dateTime = Convert.ToDateTime(str2);
                int.TryParse(s.ToString(), out result);
                dateTime = dateTime.AddMonths(result);
                if (str2 != str1)
                {
                    dateTime = Convert.ToDateTime(str1);
                    dateTime = dateTime.AddMonths(result);
                    try
                    {
                        Entity ent = new Entity("new_kartisrehev");
                        ent.Id = entityPost.Id;
                        ent[NextTar] = dateTime;
                        
                        service.Update(ent);
                    }
                    catch (Exception ex)
                    {
                        throw new InvalidPluginExecutionException(string.Format(" Message: {0}. Stack Trace: {1}.", (object)ex.Message, (object)ex.StackTrace));
                    }
                }
            }
        }
    }
}
