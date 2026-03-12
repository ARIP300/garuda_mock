"use client";

import React, { useState, useRef, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Send, User, Sparkles } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
}

const quickQuestions = [
  "Why is grid usage high today?",
  "Forecast solar generation for tomorrow",
  "How can we reduce HVAC load?",
];

// Mocked AI Responses for the MVP
const getMockResponse = (q: string) => {
  const lowerQ = q.toLowerCase();
  if (lowerQ.includes("grid usage")) {
    return "Grid usage is 24% higher than average today primarily because the Science Block A HVAC system is running at max capacity, while Solar generation dipped by 15% due to morning cloud cover.";
  }
  if (lowerQ.includes("forecast") || lowerQ.includes("solar")) {
    return "Tomorrow's weather forecast predicts clear skies. Expected peak solar generation is 52.5 kW between 1:00 PM and 2:30 PM. I recommend scheduling non-critical heavy loads during this window.";
  }
  if (lowerQ.includes("hvac")) {
    return "To reduce HVAC load without impacting comfort, you can increase chilled water setpoints by 1.5°F in the Library and Student Center, and pre-cool the buildings between 6 AM and 8 AM using cheaper off-peak grid energy.";
  }
  return "I've analyzed the system data. While I'm operating in mock mode for this preview, in production I would connect to the Gemini API to analyze your live campus telemetry and provide actionable insights here.";
};

export default function AIInsightsPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "ai",
      content: `Hello ${user?.campusName ? 'Admin of ' + user.campusName : 'Admin'}. I am GARUDA AI, your campus energy intelligence assistant. How can I help you optimize the system today?`
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (query: string = input) => {
    if (!query.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: "user", content: query };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate network delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: getMockResponse(query)
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-140px)] flex flex-col md:flex-row gap-6 relative">
        {/* Main Chat Interface */}
        <GlassCard className="flex-1 flex flex-col h-full bg-[#0B1120]/80 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="flex items-center space-x-3 pb-6 border-b border-white/5 relative z-10">
            <div className="p-2 bg-primary/10 rounded-xl">
              <BrainCircuit className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-sans">Garuda AI Core</h1>
              <p className="text-sm text-primary/80 font-mono">Status: Online (Mock Mode)</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-6 pr-4 space-y-6 scrollbar-thin scrollbar-thumb-white/10 relative z-10">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div className={`flex max-w-[80%] ${message.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      message.role === "user" ? "bg-white/10 ml-3" : "bg-primary/20 mr-3"
                    }`}>
                      {message.role === "user" ? <User className="w-4 h-4 text-white" /> : <Sparkles className="w-4 h-4 text-primary" />}
                    </div>
                    
                    <div className={`p-4 rounded-2xl text-sm font-sans leading-relaxed ${
                      message.role === "user" 
                        ? "bg-primary text-primary-foreground rounded-tr-none" 
                        : "bg-white/5 border border-white/10 text-foreground rounded-tl-none"
                    }`}>
                      {message.content}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className="flex max-w-[80%] flex-row">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 mr-3 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                  </div>
                  <div className="p-4 rounded-2xl rounded-tl-none bg-white/5 border border-white/10 flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={endOfMessagesRef} />
          </div>

          <div className="pt-4 relative z-10">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex items-center p-2 rounded-2xl bg-white/5 border border-white/10 focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/50 transition-all"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask GARUDA..."
                className="flex-1 border-0 bg-transparent focus-visible:ring-0 text-white placeholder:text-muted-foreground/50 h-12 font-sans"
              />
              <Button 
                type="submit" 
                size="icon"
                disabled={!input.trim() || isTyping}
                className="rounded-xl w-12 h-12 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </GlassCard>

        {/* Sidebar: Quick Questions */}
        <div className="w-full md:w-80 flex flex-col space-y-4">
          <GlassCard className="flex-1">
            <h3 className="text-sm font-bold font-sans text-white mb-4 uppercase tracking-wider">Quick Inquiries</h3>
            <div className="space-y-3">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  disabled={isTyping}
                  className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-primary/30 transition-all group disabled:opacity-50"
                >
                  <p className="text-sm text-foreground/80 group-hover:text-primary transition-colors font-sans">{q}</p>
                </button>
              ))}
            </div>
            
            <div className="mt-8 p-4 rounded-xl bg-primary/10 border border-primary/20">
              <h4 className="text-xs font-bold text-primary mb-2 uppercase tracking-wide">Context Engine</h4>
              <p className="text-xs text-primary/80 font-mono leading-relaxed">
                GARUDA AI connects directly to campus SCADA feeds and BMS endpoints. It analyzes weather forecasts, building schedules, and historical tariffs.
              </p>
            </div>
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
