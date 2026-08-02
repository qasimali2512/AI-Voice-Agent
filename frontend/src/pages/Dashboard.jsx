import StatsCard from "../components/dashboard/StatsCard";
import VoiceControl from "../components/dashboard/VoiceControl";
import Conversation from "../components/dashboard/Conversation";
import SystemStatus from "../components/dashboard/SystemStatus";
import RecentCalls from "../components/dashboard/RecentCalls";
import QuickAction from "../components/dashboard/QuickAction";

function Dashboard() {
  return (
    <div className="dashboard">

      {/* Stats */}

      <div className="stats-grid">

        <StatsCard
          title="Total Calls"
          value="124"
          color="#3B82F6"
        />

        <StatsCard
          title="Minutes"
          value="356"
          color="#22C55E"
        />

        <StatsCard
          title="Success Rate"
          value="98%"
          color="#F59E0B"
        />

        <StatsCard
          title="Latency"
          value="1.2s"
          color="#A855F7"
        />

      </div>

      {/* Main Content */}

      <div className="content-grid">

        <div className="left-panel">

          <VoiceControl />

          <Conversation />

        </div>

        <div className="right-panel">

          <SystemStatus />

          <RecentCalls />

          <QuickAction />

        </div>

      </div>

    </div>
  );
}

export default Dashboard;