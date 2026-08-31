import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  ArrowRight,
  ArrowUp,
  Bot,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Flame,
  Layers,
  Lightbulb,
  MapPin,
  MessageSquare,
  Mic,
  Radio,
  RotateCcw,
  Send,
  Share2,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  TrainFront,
  User,
  Zap,
} from 'lucide-react';
import Card from '@/components/Card';
import Button from '@/components/Button';
import { useCity } from '@/context/CityContext';
import { ROUTES } from '@/constants/routes';

export default function AiAssistantPage() {
  const { city } = useCity();
  const navigate = useNavigate();

  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      text: `Hello! I am your **RouteWise Gemini 2.5 Transit AI** for **${city.name}**. I analyze live traffic patterns, metro departure boards, signal bottlenecks, and dynamic fares in real-time.\n\nHow can I optimize your commute across **${city.name}** today?`,
      time: 'Just now',
      actionPrompt: null,
    },
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // When city changes, add an AI city context note
  useEffect(() => {
    setMessages((prev) => [
      ...prev,
      {
        id: `city-switch-${Date.now()}`,
        sender: 'ai',
        text: `📍 **City Grid Synced**: Now active in **${city.name}** (${city.badge}). Ready with real-time transit telemetry for ${city.popularHubs.slice(0, 4).join(', ')} corridors.`,
        time: 'Just now',
        actionPrompt: null,
      },
    ]);
  }, [city.id]);

  const quickPrompts = [
    `🚀 Fastest route from ${city.defaultOrigin.split(',')[0]} to ${city.defaultDestination.split(',')[0]}`,
    `🚨 Are there any major traffic delays in ${city.name} right now?`,
    `💳 Compare Metro vs Cab fare for a 15 km trip in ${city.name}`,
    `🚇 What are the upcoming metro departures on the main line?`,
  ];

  function handleSend(promptText) {
    const textToSend = promptText || input.trim();
    if (!textToSend) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI Smart Transit Intelligence response
    setTimeout(() => {
      let aiReply = '';
      let actionRoute = null;
      const lower = textToSend.toLowerCase();

      if (lower.includes('fastest') || lower.includes('way') || lower.includes('route') || lower.includes('airport')) {
        aiReply = `🚀 **Recommended Optimal Multi-Modal Route in ${city.name}**:\n\n1. **Leg 1 (Rapid Transit)**: Board **${city.metroLines[0]?.name || 'Metro'}** from ${city.defaultOrigin.split(',')[0]} (18 mins, ₹${city.fareRates.metro.baseFare + 25}).\n2. **Leg 2 (First-Mile Feeder)**: Switch to an **e-Bike Feeder** at the interchange hub (6 mins, ₹15).\n\n⏱️ **Total ETA**: ~24 mins\n💰 **Fare**: ₹${city.fareRates.metro.baseFare + 40} (Saves ₹180 vs Solo Cab)\n🌱 **Carbon Saved**: 0.94 kg CO₂`;
        actionRoute = ROUTES.COMMUTER_PLAN;
      } else if (lower.includes('delay') || lower.includes('traffic') || lower.includes('bottleneck') || lower.includes('jam')) {
        aiReply = `🚨 **Live Traffic Intelligence for ${city.name}**:\n\n• **Congestion Level**: Moderate (24% Grid Index)\n• **Primary Bottleneck**: Signal delays on main corridor (+14 mins delay).\n• **AI Advisory**: Avoid arterial road bridges between 8:30 AM - 10:30 AM. Using **${city.metroLines[0]?.name || 'Metro Rail'}** offers 100% traffic immunity.`;
        actionRoute = ROUTES.COMMUTER_ALERTS;
      } else if (lower.includes('fare') || lower.includes('compare') || lower.includes('cost') || lower.includes('cab')) {
        aiReply = `💳 **Fare & Time Matrix Breakdown (15 km in ${city.name})**:\n\n• **${city.name} Metro**: ₹45 • 28 mins • 0.2 kg CO₂ (★ Best Choice)\n• **EV Bike Taxi**: ₹85 • 32 mins • 0.3 kg CO₂\n• **AC Cab**: ₹245 • 46 mins • 1.8 kg CO₂ (+25% Peak Surge)\n• **City e-Bus**: ₹25 • 42 mins • 0.1 kg CO₂`;
        actionRoute = ROUTES.COMMUTER_FARES;
      } else if (lower.includes('timing') || lower.includes('timetable') || lower.includes('metro')) {
        aiReply = `🚇 **${city.metroLines[0]?.name || 'Metro'} Departure Telemetry**:\n\n• **Frequency**: Every ${city.metroLines[0]?.frequency || '3-5 mins'}\n• **First Train**: ${city.metroLines[0]?.firstTrain || '05:00 AM'}\n• **Last Train**: ${city.metroLines[0]?.lastTrain || '11:15 PM'}\n• **Platform 1**: Next Train in **2m 15s** (Low Crowding 🟢)\n• **Platform 2**: Next Train in **4m 10s** (Moderate 🟡)`;
        actionRoute = ROUTES.COMMUTER_TRANSIT;
      } else {
        aiReply = `🤖 I've analyzed your transit query for **${city.name}**! For optimal speed, cost, and eco-impact, I recommend combining **${city.name} Rapid Transit** with **Micro-EV Feeders**. You can plan the exact multi-stop route or check real-time bottlenecks anytime.`;
        actionRoute = ROUTES.COMMUTER_PLAN;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: aiReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actionPrompt: actionRoute,
        },
      ]);
      setIsTyping(false);
    }, 700);
  }

  function handleCopy(text) {
    navigator.clipboard.writeText(text);
    toast.success('AI advice copied to clipboard!');
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-16 font-sans antialiased text-slate-800 bg-white">
      
      {/* 1. TOP HEADER */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-1">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-[#D1F4F0] to-teal-100 text-[#0F766E]">
              <Sparkles className="h-4 w-4" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-950">
              RouteWise AI Mobility Assistant
            </h1>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Powered by <b>Google Gemini 2.5</b> transit intelligence and real-time smart grid feeds in <b>{city.name}</b>.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-white border border-slate-200/90 px-4 py-2 shadow-2xs text-xs font-bold text-slate-800">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span>Gemini Intelligence Active</span>
        </div>
      </div>

      {/* 2. MAIN 2-COLUMN CHAT & INTELLIGENCE LAYOUT */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        
        {/* Chat Window (Left 8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col h-[600px] justify-between">
            
            {/* Messages Scroll Area */}
            <div className="overflow-y-auto space-y-4 pr-1 flex-1">
              {messages.map((msg) => {
                const isAi = msg.sender === 'ai';
                return (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}
                  >
                    {isAi && (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[#0F766E] text-white shadow-md shadow-[#0F766E]/20">
                        <Bot className="h-4 w-4" />
                      </div>
                    )}

                    <div className={`max-w-[85%] space-y-2 ${isAi ? '' : 'items-end'}`}>
                      <div
                        className={`rounded-3xl p-4 sm:p-5 text-xs sm:text-sm leading-relaxed shadow-2xs ${
                          isAi
                            ? 'bg-slate-50/90 border border-slate-200/80 text-slate-800 whitespace-pre-line'
                            : 'bg-slate-900 text-white rounded-br-none ml-auto'
                        }`}
                      >
                        {msg.text}
                      </div>

                      {/* AI Action Card Trigger if available */}
                      {isAi && msg.actionPrompt && (
                        <div className="flex items-center gap-2 pl-2">
                          <button
                            type="button"
                            onClick={() => navigate(msg.actionPrompt)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#D1F4F0] px-3 py-1.5 text-xs font-black text-[#0F766E] hover:bg-[#b2ebe4] transition-all hover:scale-102 border border-[#0F766E]/20"
                          >
                            <span>Open in Tool</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCopy(msg.text)}
                            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
                            title="Copy Response"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )}

                      <p className={`text-[10px] text-slate-400 px-2 ${isAi ? 'text-left' : 'text-right'}`}>
                        {msg.time}
                      </p>
                    </div>

                    {!isAi && (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-2xs">
                        <User className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-[#0F766E] text-white">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl bg-slate-100 px-4 py-3 border border-slate-200">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#0F766E] animate-bounce [animation-delay:-0.3s]" />
                      <span className="h-2 w-2 rounded-full bg-[#0F766E] animate-bounce [animation-delay:-0.15s]" />
                      <span className="h-2 w-2 rounded-full bg-[#0F766E] animate-bounce" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="pt-3 border-t border-slate-100">
              <p className="text-[11px] font-bold text-slate-400 mb-2 uppercase flex items-center gap-1">
                <Lightbulb className="h-3 w-3 text-amber-500" />
                Suggested Prompts:
              </p>
              <div className="flex flex-wrap gap-1.5 max-h-16 overflow-y-auto">
                {quickPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSend(prompt)}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#0F766E] hover:bg-[#D1F4F0]/40 hover:text-[#0F766E] transition-all hover:scale-101 truncate max-w-xs"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="mt-3 flex items-center gap-2"
            >
              <input
                type="text"
                placeholder={`Ask anything about commuting in ${city.name}...`}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F766E] focus:bg-white transition-all shadow-inner"
              />
              <Button type="submit" disabled={!input.trim()} className="rounded-2xl px-5 py-3 shrink-0">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        {/* Intelligence Sidebar (Right 4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <Layers className="h-4 w-4 text-[#0F766E]" />
              <h3 className="text-sm font-black text-slate-900">
                AI Knowledge Integrations
              </h3>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/40 p-3 flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-emerald-950">Live Metro GTFS Feed</p>
                  <p className="text-[11px] text-emerald-800 mt-0.5">Real-time arrival countdowns and platform crowding synched.</p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#0F766E]/20 bg-[#D1F4F0]/30 p-3 flex items-start gap-2.5">
                <Sparkles className="h-4 w-4 text-[#0F766E] shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-slate-900">Multi-Modal Optimizer</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">Calculates lowest fare and lowest carbon transit combinations.</p>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200/80 bg-amber-50/40 p-3 flex items-start gap-2.5">
                <Radio className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-amber-950">City Traffic Radar</p>
                  <p className="text-[11px] text-amber-800 mt-0.5">Active bottleneck detection and automated detour bypasses.</p>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 text-center">
              <p className="text-[11px] text-slate-400 font-semibold">
                Available 24/7 in 7 Indian Metros
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
