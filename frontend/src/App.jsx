import { useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      text: "Hello! I am your AI Assistant. How can I help you today?",
      sender: "ai",
    },
  ]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userText = message;

    const userMessage = {
      text: userText,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/chat", {
        message: userText,
      });

      const aiMessage = {
        text: res.data.reply,
        sender: "ai",
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          text: "Unable to connect to server.",
          sender: "ai",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="h-screen bg-gray-100 flex flex-col">

      {/* Header */}
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-gradient-to-r from-blue-600/80 via-indigo-600/80 to-purple-600/80 shadow-lg border-b border-white/20 p-4">
  <div className="text-center">
    <h1 className="text-3xl font-bold text-white tracking-wide">
      AI Assistant
    </h1>
    <p className="text-sm text-blue-100">
      Intelligent Conversations
    </p>
      </div>
     </div>
      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex mb-3 ${
              msg.sender === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-[75%] px-4 py-3 rounded-2xl shadow ${
                msg.sender === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-800"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start mb-3">
            <div className="bg-white px-4 py-3 rounded-2xl shadow">
              AI is typing...
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="bg-white border-t p-4">
        <div className="flex gap-2">

          <input
            type="text"
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            className="flex-1 border border-gray-300 rounded-full px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={handleSend}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full"
          >
            Send
          </button>

        </div>
      </div>

    </div>
  );
}

export default App;