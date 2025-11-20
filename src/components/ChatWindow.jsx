import React, { useState, useRef, useEffect } from "react";

const ChatWindow = ({ conversation, onSend }) => {
  const [text, setText] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    // scroll to bottom when conversation changes
    if (endRef.current) endRef.current.scrollIntoView({ behavior: "smooth" });
  }, [conversation]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    // pass message up to parent
    onSend({ text: text.trim(), time: "now", fromMe: true });
    setText("");
    setTimeout(() => {
      if (endRef.current) endRef.current.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-muted-foreground">
          Select a conversation to start chatting
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary">
            {conversation.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-foreground">
              {conversation.name}
            </h3>
            <p className="text-sm text-muted-foreground">
              {conversation.subtitle || "Online"}
            </p>
          </div>
        </div>
      </div>

      <div
        className="flex-1 overflow-auto p-4 space-y-4"
        style={{ minHeight: 0 }}
      >
        {conversation.messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex ${m.fromMe ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`${
                m.fromMe ? "bg-primary text-primary-foreground" : "bg-card"
              } rounded-lg p-3 max-w-[80%]`}
            >
              <p
                className={`${
                  m.fromMe ? "text-primary-foreground" : "text-foreground"
                }`}
              >
                {m.text}
              </p>
              <div className="text-xs text-muted-foreground mt-1 text-right">
                {m.time}
              </div>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <form onSubmit={handleSend} className="p-4 border-t border-border">
        <div className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 border border-border rounded-lg px-4 py-2 focus:outline-none"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatWindow;
