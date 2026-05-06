import React, { useEffect, useRef, useState } from "react";
import { Bot, Send, User, BookOpen, Library, Sparkles } from "lucide-react";
import axios from "axios";
import "./App.css";

const App = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Xin chào! Tôi là trợ lý AI thư viện. Bạn có thể hỏi tôi về sách, Java, Spring Boot hoặc gợi ý tài liệu học tập.",
      isBot: true,
    },
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();

    if (!input.trim() || isLoading) return;

    const question = input;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: question,
        isBot: false,
      },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      const response = await axios.get(
          `/api/chat?message=${encodeURIComponent(question)}`
      );

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text:
              response.data.content ||
              response.data.error ||
              response.data ||
              "Không có phản hồi từ AI.",
          isBot: true,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: "Không thể kết nối backend. Hãy kiểm tra Spring Boot đã chạy và API key hợp lệ.",
          isBot: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickQuestions = [
    "Gợi ý sách học Java",
    "Spring Boot là gì?",
    "Tóm tắt Clean Code",
    "Sách phù hợp sinh viên CNTT",
  ];

  return (
      <div className="library-page">
        <aside className="sidebar">
          <div className="logo-box">
            <div className="logo-icon">
              <Library size={26} />
            </div>
            <div>
              <div className="logo-title">IUH Library AI</div>
              <div className="logo-sub">Spring Boot + AI Assistant</div>
            </div>
          </div>

          <div className="menu-item active">
            <BookOpen size={18} />
            <span>Trợ lý thư viện</span>
          </div>

          <div className="menu-item">
            <Sparkles size={18} />
            <span>Gợi ý sách</span>
          </div>

          <div className="info-box">
            <h3>Đề tài WWW</h3>
            <p>Ứng dụng tích hợp Spring AI để hỗ trợ hỏi đáp và gợi ý sách thông minh.</p>
          </div>
        </aside>

        <main className="main">
          <header className="header">
            <div>
              <h1>Smart Library AI Assistant</h1>
              <p>Hỏi đáp thông minh về sách, lập trình và tài liệu học tập.</p>
            </div>
            <div className="status">● Backend Active</div>
          </header>

          <section className="chat-card">
            <div className="messages">
              {messages.map((msg) => (
                  <div
                      key={msg.id}
                      className={`message-row ${msg.isBot ? "bot" : "user"}`}
                  >
                    <div className={`avatar ${msg.isBot ? "bot" : "user"}`}>
                      {msg.isBot ? <Bot size={20} /> : <User size={20} />}
                    </div>

                    <div className={`message ${msg.isBot ? "bot" : "user"}`}>
                      {msg.text}
                    </div>
                  </div>
              ))}

              {isLoading && (
                  <div className="message-row bot">
                    <div className="avatar bot">
                      <Bot size={20} />
                    </div>
                    <div className="message bot loading">AI đang trả lời...</div>
                  </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <div className="quick-list">
              {quickQuestions.map((q) => (
                  <button key={q} onClick={() => setInput(q)}>
                    {q}
                  </button>
              ))}
            </div>

            <form className="input-area" onSubmit={handleSend}>
              <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Nhập câu hỏi của bạn..."
              />
              <button type="submit" disabled={!input.trim() || isLoading}>
                <Send size={18} />
                Gửi
              </button>
            </form>
          </section>
        </main>
      </div>
  );
};

export default App;