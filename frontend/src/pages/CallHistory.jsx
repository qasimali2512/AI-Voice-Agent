import { useEffect, useState } from "react";
import { Phone, Clock, MessageSquare, RefreshCw } from "lucide-react";

import { fetchCalls, formatDate, formatDuration } from "../services/calls";
import Loader from "../components/common/Loader";

function CallHistory() {
  const [calls, setCalls] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadCalls = async () => {
    setLoading(true);
    try {
      const data = await fetchCalls();
      setCalls(data);
    } catch (error) {
      console.error("Failed to load calls:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCalls();
  }, []);

  return (
    <div>
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1>Call History</h1>
          <p>All your voice agent calls saved via n8n & Google Sheets</p>
        </div>
        <button className="start-btn" onClick={loadCalls} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <div className="data-card">
        {loading ? (
          <Loader />
        ) : calls.length === 0 ? (
          <div className="empty-state">
            <Phone size={48} color="#4F46E5" />
            <h3>No calls yet</h3>
            <p>Go to Voice Agent and make your first call. It will appear here automatically.</p>
          </div>
        ) : (
          <table className="history-table">
            <thead>
              <tr>
                <th>Call</th>
                <th>Status</th>
                <th>Duration</th>
                <th>Messages</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {calls.map((call) => (
                <tr key={call.id}>
                  <td>{call.title}</td>
                  <td>
                    <span className={`status-pill ${call.status}`}>
                      {call.status}
                    </span>
                  </td>
                  <td>
                    <Clock size={14} style={{ marginRight: 6, verticalAlign: "middle" }} />
                    {formatDuration(call.duration_seconds)}
                  </td>
                  <td>
                    <MessageSquare size={14} style={{ marginRight: 6, verticalAlign: "middle" }} />
                    {call.messages?.length || 0}
                  </td>
                  <td>{formatDate(call.started_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default CallHistory;
