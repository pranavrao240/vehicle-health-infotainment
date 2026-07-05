import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bot, 
  Send, 
  Mic, 
  User, 
  Sparkles, 
  HelpCircle, 
  Volume2, 
  RefreshCw,
  MoreHorizontal
} from "lucide-react";
import { ChatMessage, VehicleComponent } from "../types";

interface AIAssistantProps {
  components: VehicleComponent[];
}

export default function AIAssistant({ components }: AIAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init",
      sender: "system",
      text: "Hello, Pranav. I am Aura, your vehicle's integrated AI Engineering Co-pilot. My active sensors scan all powertrain and chassis systems in real-time. How can I assist you with your Rivian R1T today?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }
  ]);
  const [inputMsg, setInputMsg] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll on new message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Pre-configured suggestive quick question chips
  const suggestions = [
    "Is it safe to drive with Coolant alert?",
    "Check Front Brake pad remaining life",
    "How to solve low oil pressure issues?",
    "Find closest Rivian certified mechanic",
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMsg("");
    setIsTyping(true);

    // Extract basic metrics to pass along for rich context
    const currentAlertCount = components.filter(c => c.status !== "Healthy").length;
    const coolantTemp = components.find(c => c.id === "coolant")?.value || "Normal";

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ content: textToSend }],
          carState: {
            fuelOrBattery: "89% State of Charge",
            overallHealth: "86/100",
            alertCount: `${currentAlertCount} warnings`,
            faults: components.filter(c => c.status !== "Healthy").map(c => ({
              id: c.id,
              name: c.name,
              status: c.status,
              code: c.faultCode
            }))
          }
        }),
      });

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: `aura-${Date.now()}`,
        sender: "system",
        text: data.reply || "I encountered an error parsing the vehicle sensor array. Please check connection logs.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error("AI API Error:", err);
      // Fallback
      const assistantMsg: ChatMessage = {
        id: `aura-err-${Date.now()}`,
        sender: "system",
        text: "I am operating in local diagnostic backup. I recommend pulling over immediately to check the coolant level. The high thermal readout on Radiator Inlet (108°C) suggests a stuck thermostat valve.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages(prev => [...prev, assistantMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleMicClick = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    setIsListening(true);
    // Simulate spoken voice dictation
    setTimeout(() => {
      setIsListening(false);
      setInputMsg("Is it safe to continue driving with coolant thermal alerts active?");
    }, 3000);
  };

  return (
    <div className="h-full grid grid-cols-[1.8fr_1.2fr] gap-6" id="ai-assistant-view">
      {/* LEFT: Conversation Interface (1.8fr) */}
      <div className="glass-sidebar flex flex-col justify-between overflow-hidden relative">
        {/* Subtle top ambient glowing gradient */}
        <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-cyan-500/20 via-emerald-500/10 to-indigo-500/20 pointer-events-none" />

        {/* Scrollable messages chamber */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4" ref={scrollRef}>
          {messages.map((m) => {
            const isAura = m.sender === "system";
            return (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[85%] ${isAura ? "self-start" : "self-end flex-row-reverse"}`}
              >
                {/* Avatar Icon */}
                <div className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center font-display font-bold text-xs ${
                  isAura ? "bg-[#00B8D9] text-[#0D1117]" : "bg-white/10 text-white/80"
                }`}>
                  {isAura ? <Bot className="w-4.5 h-4.5" /> : <User className="w-4.5 h-4.5" />}
                </div>

                {/* Bubble */}
                <div className={`p-4 rounded-2xl flex flex-col gap-1.5 ${
                  isAura 
                    ? "bg-white/5 border border-white/10 text-white/90 rounded-tl-none" 
                    : "bg-cyan-600 text-white rounded-tr-none"
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-line">{m.text}</p>
                  <span className={`text-[9px] font-mono self-end ${isAura ? "text-white/40" : "text-cyan-200"}`}>
                    {m.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3 max-w-[85%] self-start">
              <div className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center bg-[#00B8D9] text-[#0D1117]">
                <Bot className="w-4.5 h-4.5" />
              </div>
              <div className="bg-white/5 border border-white/10 px-4 py-3.5 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                <MoreHorizontal className="w-5 h-5 text-white/40 animate-bounce" />
                <span className="text-xs font-mono text-white/40">Aura is analyzing telemetry...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Chamber & Voice Wave visualization */}
        <div className="p-4 bg-black/20 border-t border-white/5 flex flex-col gap-3 relative">
          
          {/* Audio wave pulse animation when listening */}
          <AnimatePresence>
            {isListening && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="flex items-center justify-center gap-1.5 bg-white/5 p-3 rounded-xl border border-[#00B8D9]/40 mb-1"
              >
                <div className="text-xs font-mono font-medium text-[#00B8D9] mr-2 flex items-center gap-1">
                  <Volume2 className="w-4 h-4 animate-pulse" />
                  LISTENING (DICTATION ACTIVE)
                </div>
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 h-4 bg-[#00B8D9] rounded-full"
                    animate={{ height: [8, 24, 8] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.08 }}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Suggested Quick chips */}
          <div className="flex gap-2 overflow-x-auto pb-1 max-w-full">
            {suggestions.map((s, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(s)}
                className="shrink-0 bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl text-xs font-semibold text-white/60 hover:text-white hover:border-white/20 transition-colors cursor-pointer"
              >
                💬 {s}
              </button>
            ))}
          </div>

          {/* Form */}
          <div className="flex gap-3">
            {/* Tactile Voice microphone button (MIN HEIGHT 56px) */}
            <button
              onClick={handleMicClick}
              className={`min-h-[56px] w-[56px] rounded-2xl flex items-center justify-center transition-all cursor-pointer ${
                isListening 
                  ? "bg-[#FF5252] text-white animate-pulse" 
                  : "bg-white/5 border border-white/10 hover:border-white/20 text-[#00B8D9]"
              }`}
              title="Dictate with voice"
              id="btn-voice-mic"
            >
              <Mic className="w-5.5 h-5.5" />
            </button>

            {/* Input field */}
            <div className="flex-1 relative flex items-center">
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSendMessage(inputMsg);
                }}
                placeholder="Ask Aura about engine oil, tire pressures, or repairs..."
                className="w-full min-h-[56px] bg-white/5 border border-white/10 focus:border-[#00B8D9]/50 focus:outline-none rounded-2xl px-5 text-sm font-medium text-white placeholder-white/40 font-mono"
                id="input-ai-chat"
              />
              
              {/* Send button */}
              <button
                onClick={() => handleSendMessage(inputMsg)}
                className="absolute right-3.5 w-10 h-10 rounded-xl bg-[#00B8D9] text-[#0D1117] flex items-center justify-center hover:bg-cyan-400 active:scale-95 transition-all cursor-pointer"
                id="btn-send-chat"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT: System diagnostic status logs summary (1.2fr) */}
      <div className="flex flex-col gap-5 overflow-y-auto pl-4 border-l border-white/5 justify-between h-full">
        <div className="flex flex-col gap-4">
          <div>
            <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">Engineering Assistant</span>
            <h3 className="font-display font-bold text-xl text-white">Copilot Context</h3>
          </div>

          {/* Quick Context details card */}
          <div className="glass-card p-4 flex flex-col gap-4">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <span className="text-xs font-mono text-white/40">Linked ECU Sensors</span>
              <span className="text-[10px] font-mono text-[#00E676] bg-[#00E676]/10 px-2 py-0.5 rounded font-bold">CALIBRATED</span>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white/50 font-medium font-mono">Rivian Model</span>
                <span className="font-bold text-white">R1T Quad-Motor</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-white/50 font-medium font-mono">DTC Fault Active</span>
                <span className="font-bold text-[#FF5252]">P0117 (Coolant Temp)</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-white/50 font-medium font-mono">Tire Variance</span>
                <span className="font-bold text-[#FFB300]">Rear Left 28 PSI</span>
              </div>
            </div>
          </div>

          {/* LLM capabilities callout */}
          <div className="bg-[#00B8D9]/5 p-4 rounded-2xl border border-[#00B8D9]/15 flex gap-3 text-xs leading-relaxed text-white/60">
            <Sparkles className="w-5 h-5 text-[#00B8D9] shrink-0" />
            <div>
              <span className="text-white font-bold block mb-1">Aura Voice Capabilities</span>
              Aura processes natural conversational language directly, helping you translate diagnostic trouble codes, troubleshoot physical parts, or navigate repairs safely.
            </div>
          </div>
        </div>

        {/* Informational help note */}
        <div className="glass-card-solid p-4 flex items-center gap-3">
          <HelpCircle className="w-5 h-5 text-white/40 shrink-0" />
          <span className="text-[11px] text-white/40 leading-normal font-mono">
            Aura Voice supports offline diagnostics if internet links degrade during remote mountain travel.
          </span>
        </div>
      </div>
    </div>
  );
}
