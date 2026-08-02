import { useEffect, useRef, useState } from "react";

import api from "../services/api";
import vapi from "../services/vapi";
import { ASSISTANT_ID } from "../config/constants";
import { createCall, endCallRecord, saveTranscript } from "../services/calls";

export default function useVoice() {
  const [status, setStatus] = useState("Idle");
  const [transcript, setTranscript] = useState("");
  const [messages, setMessages] = useState([]);
  const callIdRef = useRef(null);

  const startCall = async () => {
    try {
      setStatus("Connecting...");
      setTranscript("");
      setMessages([]);

      const call = await createCall("Voice Agent Call");
      callIdRef.current = call.id;

      await api.post("/api/vapi/start");
      await vapi.start(ASSISTANT_ID);
    } catch (error) {
      console.error("Failed to start call:", error);
      setStatus("Error");
    }
  };

  const endCall = async () => {
    try {
      vapi.stop();

      if (callIdRef.current) {
        await endCallRecord(callIdRef.current);
        callIdRef.current = null;
      }

      await api.post("/api/vapi/end");
      setStatus("Disconnected");
    } catch (error) {
      console.error("Failed to end call:", error);
      setStatus("Error");
    }
  };

  useEffect(() => {
    vapi.on("call-start", () => {
      setStatus("Connected");
    });

    vapi.on("call-end", () => {
      setStatus("Disconnected");
    });

    vapi.on("speech-start", () => {
      setStatus("Listening");
    });

    vapi.on("speech-end", () => {
      setStatus("Thinking");
    });

    vapi.on("message", (message) => {
      if (message.type === "transcript" && message.transcript) {
        const role = message.role === "assistant" ? "assistant" : "user";
        setTranscript(message.transcript);
        setMessages((prev) => [...prev, { text: message.transcript, role }]);

        if (callIdRef.current) {
          saveTranscript(callIdRef.current, message.transcript, role);
        }

        api.post("/api/webhook/voice", {
          type: "transcript",
          transcript: message.transcript,
          role,
          call_id: callIdRef.current,
        }).catch((error) => {
          console.error("Failed to send transcript:", error);
        });
      }
    });
  }, []);

  return {
    status,
    transcript,
    messages,
    startCall,
    endCall,
  };
}
