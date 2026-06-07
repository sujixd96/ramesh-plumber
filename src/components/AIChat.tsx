import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { trpc } from "@/providers/trpc";

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([
    { role: "assistant", content: "Hi! I'm your plumbing assistant. How can I help you today?" },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const chatMutation = trpc.chat.send.useMutation({
    onSuccess: (data) => {
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    },
    onError: () => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, I'm having trouble connecting. Please call +91 9304123694 for assistance." },
      ]);
    },
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || chatMutation.isPending) return;

    const userMsg = input.trim();
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    chatMutation.mutate({ message: userMsg });
  }

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-24 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 ${
          open
            ? "bg-[#243352] text-white"
            : "bg-[#D4B896] text-[#1A2744]"
        }`}
        aria-label="Toggle chat"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {/* Chat Panel */}
      <div
        className={`fixed bottom-40 right-6 z-50 w-[360px] max-w-[calc(100vw-48px)] bg-[#1A2744] rounded-xl shadow-2xl border border-white/10 transition-all duration-300 overflow-hidden ${
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        style={{ height: "480px" }}
      >
        {/* Header */}
        <div className="bg-[#243352] px-4 py-3 flex items-center gap-3 border-b border-white/10">
          <div className="w-8 h-8 rounded-full bg-[#D4B896]/20 flex items-center justify-center">
            <Bot size={18} className="text-[#D4B896]" />
          </div>
          <div>
            <p className="text-white text-sm font-body font-medium">Plumbing Assistant</p>
            <p className="text-white/40 text-xs font-body">Powered by AI</p>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3" style={{ height: "calc(480px - 120px)" }}>
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && (
                <div className="w-6 h-6 rounded-full bg-[#D4B896]/20 flex items-center justify-center shrink-0 mt-1">
                  <Bot size={12} className="text-[#D4B896]" />
                </div>
              )}
              <div
                className={`max-w-[75%] px-3 py-2 rounded-lg text-sm font-body leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#D4B896] text-[#1A2744]"
                    : "bg-[#243352] text-white/80"
                }`}
              >
                {msg.content}
              </div>
              {msg.role === "user" && (
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-1">
                  <User size={12} className="text-white/60" />
                </div>
              )}
            </div>
          ))}
          {chatMutation.isPending && (
            <div className="flex gap-2">
              <div className="w-6 h-6 rounded-full bg-[#D4B896]/20 flex items-center justify-center shrink-0">
                <Bot size={12} className="text-[#D4B896]" />
              </div>
              <div className="bg-[#243352] px-3 py-2 rounded-lg">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-3 border-t border-white/10 bg-[#1A2744]">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-[#243352] border border-white/10 rounded-lg px-3 py-2 text-white text-sm font-body placeholder:text-white/30 focus:outline-none focus:border-[#D4B896] transition-colors"
            />
            <button
              type="submit"
              disabled={chatMutation.isPending || !input.trim()}
              className="bg-[#D4B896] text-[#1A2744] px-3 py-2 rounded-lg hover:bg-[#E8D4B8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
