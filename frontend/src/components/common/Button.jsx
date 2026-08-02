import {
  Phone,
  Calendar,
  FileText,
  Settings,
} from "lucide-react";

function QuickAction() {
  return (
    <div className="card">

      <h3>Quick Actions</h3>

      <div className="quick-grid">

        <button className="quick-btn">
          <Phone />
          <span>Call</span>
        </button>

        <button className="quick-btn">
          <Calendar />
          <span>Meeting</span>
        </button>

        <button className="quick-btn">
          <FileText />
          <span>Report</span>
        </button>

        <button className="quick-btn">
          <Settings />
          <span>Settings</span>
        </button>

      </div>

    </div>
  );
}

export default QuickAction;