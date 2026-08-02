import { useEffect, useState } from "react";
import { CheckCircle, AlertCircle, Webhook, Calendar, Sheet, Mic } from "lucide-react";

import { fetchSettings } from "../services/calls";
import Loader from "../components/common/Loader";

const ICONS = {
  vapi: Mic,
  n8n_webhook: Webhook,
  google_sheets: Sheet,
  google_calendar: Calendar,
};

function Settings() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSettings()
      .then(setSettings)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const integrations = settings?.integrations || {};

  return (
    <div>
      <div className="page-header">
        <h1>Settings</h1>
        <p>Integration status for Vapi, n8n, Google Sheets & Calendar</p>
      </div>

      <div className="settings-grid">
        {Object.entries(integrations).map(([key, integration]) => {
          const Icon = ICONS[key] || Webhook;
          const isConnected = integration.status === "connected";

          return (
            <div className="integration-card" key={key}>
              <h3>
                <Icon size={20} color="#4F46E5" />
                {integration.name}
              </h3>
              <p>{integration.description}</p>
              <span className={`integration-status ${integration.status}`}>
                {isConnected ? (
                  <CheckCircle size={16} />
                ) : (
                  <AlertCircle size={16} />
                )}
                {isConnected ? "Connected" : "Not Configured"}
              </span>
              {integration.url && (
                <p style={{ marginTop: 10, fontSize: 12, color: "#64748B", wordBreak: "break-all" }}>
                  {integration.url}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Settings;
