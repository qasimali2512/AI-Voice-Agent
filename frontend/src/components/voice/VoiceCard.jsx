import { Mic } from "lucide-react";
import { motion } from "framer-motion";

import useVoice from "../../hooks/useVoice";
import WaveAnimation from "../animations/WaveAnimation";

function VoiceCard() {
  const { status, transcript, messages, startCall, endCall } = useVoice();

  const isListening = status === "Listening";
  const isConnected = status === "Connected" || isListening || status === "Thinking";

  return (
    <motion.div
      className="voice-card"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <h2>AI Voice Assistant</h2>
      <p className="status-text">{status}</p>

      <div className={`mic-circle ${isListening ? "listening" : ""} ${isConnected ? "connected" : ""}`}>
        {isListening ? <WaveAnimation /> : <Mic size={60} />}
      </div>

      <div className="voice-buttons">
        <button className="start-btn" onClick={startCall} disabled={isConnected}>
          Start Call
        </button>

        <button className="end-btn" onClick={endCall} disabled={!isConnected && status !== "Connecting..."}>
          End Call
        </button>
      </div>

      {messages.length > 0 && (
        <div className="transcript-box">
          {messages.map((msg, i) => (
            <p key={i} style={{ marginBottom: 8 }}>
              <strong>{msg.role === "assistant" ? "AI" : "You"}:</strong> {msg.text}
            </p>
          ))}
        </div>
      )}

      {!messages.length && transcript && (
        <div className="transcript-box">{transcript}</div>
      )}
    </motion.div>
  );
}

export default VoiceCard;
