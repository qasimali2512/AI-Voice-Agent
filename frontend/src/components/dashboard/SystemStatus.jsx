import { useEffect, useState } from "react";

import api from "../../services/api";

function SystemStatus() {
  const [backendOnline, setBackendOnline] = useState(null);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const { data } = await api.get("/");
        setBackendOnline(data.status === "Running");
      } catch {
        setBackendOnline(false);
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 30000);

    return () => clearInterval(interval);
  }, []);

  const statusIcon = (online) => (online ? "🟢" : "🔴");
  const statusText = (online, label) =>
    online === null ? "Checking..." : online ? `${label} Online` : `${label} Offline`;

  return (
    <div className="status-card">
      <h3>System Status</h3>

      <div className="status">
        <span>{statusIcon(backendOnline)}</span>
        <p>{statusText(backendOnline, "FastAPI")}</p>
      </div>

      <div className="status">
        <span>🟢</span>
        <p>Vapi SDK Ready</p>
      </div>

      <div className="status">
        <span>{statusIcon(backendOnline)}</span>
        <p>{statusText(backendOnline, "n8n Webhook")}</p>
      </div>
    </div>
  );
}

export default SystemStatus;
