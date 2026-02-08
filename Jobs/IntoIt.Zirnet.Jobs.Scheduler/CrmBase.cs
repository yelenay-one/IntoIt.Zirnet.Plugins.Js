using Microsoft.Xrm.Tooling.Connector;
using System;
using System.Configuration;

namespace IntoIt.Zirnet.Jobs.Scheduler
{
    public class CrmBase
    {
        private string crmConnectionString;
        private string currentConnectionString;
        [ThreadStatic]
        private CrmServiceClient service;

        /// <summary>
        ///  Create Crm Service Client
        /// </summary>
        public CrmBase() : this(null)
        {
            crmConnectionString = ConfigurationManager.ConnectionStrings["CRM_ConnectionString"].ToString();
        }

        /// <summary>
        ///  Create Crm Service Client
        /// </summary>
        /// <param name="crmConnectionString">CRM Connection String (for example: "https://msdn.microsoft.com/en-us/library/mt608573.aspx")</param>
        public CrmBase(string crmConnectionString)
        {
            this.crmConnectionString = crmConnectionString;
        }

        public CrmServiceClient XrmService
        {
            get
            {

                if (service == null)
                {
                    currentConnectionString = crmConnectionString;
                    service = new CrmServiceClient(crmConnectionString);
                }
                if (currentConnectionString != crmConnectionString)
                {
                    currentConnectionString = crmConnectionString;
                    service = new CrmServiceClient(crmConnectionString);
                }
                return service;
            }
        }
    }
}
