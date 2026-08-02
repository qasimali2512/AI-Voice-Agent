import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import StatsCard from "../components/dashboard/StatsCard";
import { fetchAnalytics } from "../services/calls";
import Loader from "../components/common/Loader";

function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics()
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const chartData = data?.calls_by_day?.length
    ? data.calls_by_day
    : [{ date: "Today", count: 0 }];

  return (
    <div>
      <div className="page-header">
        <h1>Analytics</h1>
        <p>Real-time stats from your voice agent calls</p>
      </div>

      <div className="analytics-grid">
        <StatsCard title="Total Calls" value={data?.total_calls ?? 0} color="#3B82F6" />
        <StatsCard title="Total Minutes" value={data?.total_minutes ?? 0} color="#22C55E" />
        <StatsCard title="Success Rate" value={`${data?.success_rate ?? 0}%`} color="#F59E0B" />
        <StatsCard title="Avg Duration" value={`${data?.avg_duration_seconds ?? 0}s`} color="#A855F7" />
      </div>

      <div className="chart-card">
        <h3>Calls Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" />
            <XAxis dataKey="date" stroke="#94A3B8" fontSize={12} />
            <YAxis stroke="#94A3B8" fontSize={12} allowDecimals={false} />
            <Tooltip
              contentStyle={{
                background: "#111827",
                border: "1px solid #1F2937",
                borderRadius: 12,
              }}
            />
            <Bar dataKey="count" fill="#4F46E5" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <h3>Summary</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          <div>
            <p style={{ color: "#94A3B8", fontSize: 13 }}>Completed Calls</p>
            <h2>{data?.completed_calls ?? 0}</h2>
          </div>
          <div>
            <p style={{ color: "#94A3B8", fontSize: 13 }}>Active Calls</p>
            <h2>{data?.active_calls ?? 0}</h2>
          </div>
          <div>
            <p style={{ color: "#94A3B8", fontSize: 13 }}>Total Messages</p>
            <h2>{data?.total_messages ?? 0}</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
