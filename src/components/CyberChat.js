// src/components/CyberChat.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";  // ✅ import navigate hook

const API_KEY =
  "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";

const CyberChat = () => {
  const navigate = useNavigate(); // ✅ initialize navigate
  const [messages, setMessages] = useState([
    {
      role: "system",
      content:
        "You are CyberSecureBot, an AI assistant for CyberSecure company. Answer questions about the company, its founders Sadique Riaz & Minhaj Uddin, and cybersecurity."
    },
    {
      role: "assistant",
      content:
        "Hi! I'm CyberSecureBot 🤖. Ask me anything about CyberSecure, our founders Sadique Riaz & Minhaj Uddin, or cybersecurity."
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "openai/gpt-4o-mini",
            messages: newMessages,
          }),
        }
      );

      const data = await response.json();
      const reply =
        data.choices?.[0]?.message?.content ||
        "⚠️ Sorry, I couldn’t understand that.";

      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch (error) {
      console.error("Error:", error);
      setMessages([
        ...newMessages,
        { role: "assistant", content: "⚠️ Something went wrong. Try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-3 bg-black">
      <div className="w-full max-w-2xl bg-black border-2 border-purple-400 rounded-2xl flex flex-col h-[85vh] shadow-[0_0_15px_rgba(129,140,248,0.6)]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 text-black bg-purple-400 rounded-t-2xl">
          {/* ✅ Back Button */}
          <button
            onClick={() => navigate("/")} 
            className="  px-3 py-1 text-sm font-bold text-purple-400 bg-black rounded-lg hover:bg-gray-800"
          >
            ⬅ Back
          </button>

          <h1 className="flex-1 text-lg font-bold text-center sm:text-xl text-black">
            🤖 CyberSecureBot - AI Assistant
          </h1>

          {/* spacer for alignment */}
          <div className="w-[60px]"></div>
        </div>

        {/* Messages */}
        <div className="flex flex-col flex-1 gap-3 p-4 overflow-y-auto">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`px-4 py-2 rounded-xl max-w-[75%] break-words ${
                msg.role === "user"
                  ? "bg-purple-400 text-black self-end"
                  : "bg-gray-900 text-purple-400 self-start"
              }`}
            >
              {msg.content}
            </div>
          ))}
          {loading && (
            <div className="italic text-purple-400">⏳ Thinking...</div>
          )}
        </div>

        {/* Input */}
        <div className="flex items-center p-3 border-t-2 border-purple-400">
          <input
            type="text"
            placeholder="Ask me about CyberSecure..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            className="flex-1 px-3 py-2 text-sm text-purple-400 placeholder-gray-400 bg-black border-2 border-purple-400 rounded-lg outline-none sm:text-base"
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="px-4 py-2 ml-2 font-bold text-black transition bg-purple-400 rounded-lg hover:bg-purple-300 disabled:bg-gray-500"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default CyberChat;
