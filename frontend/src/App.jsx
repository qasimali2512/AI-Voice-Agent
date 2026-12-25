import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout";
import ServerWarmupBanner from "./components/ServerWarmupBanner";

import Dashboard from "./pages/Dashboard";
import VoiceAgent from "./pages/VoiceAgent";
import CallHistory from "./pages/CallHistory";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <ServerWarmupBanner />
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/voice" element={<VoiceAgent />} />
          <Route path="/history" element={<CallHistory />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;