import React, { useState } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import ConversationsList from "../../../components/ConversationsList";
import ChatWindow from "../../../components/ChatWindow";

const ArtisanMessages = () => {
  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: "Funke Adeyemi",
      lastMessage: "What time can you come tomorrow?",
      time: "1 hour ago",
      unread: true,
      subtitle: "Customer",
      messages: [
        {
          text: "What time can you come tomorrow?",
          time: "1 hour ago",
          fromMe: false,
        },
      ],
    },
    {
      id: 2,
      name: "Tunde Bakare",
      lastMessage: "Great work! Thank you.",
      time: "3 days ago",
      unread: false,
      subtitle: "Customer",
      messages: [
        { text: "Great work! Thank you.", time: "3 days ago", fromMe: false },
      ],
    },
  ]);

  const [selectedId, setSelectedId] = useState(conversations[0]?.id || null);

  const handleSelect = (id) => {
    setSelectedId(id);
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: false } : c))
    );
  };

  const handleSend = (msg) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === selectedId) {
          return {
            ...c,
            messages: [...c.messages, msg],
            lastMessage: msg.text,
            time: msg.time,
          };
        }
        return c;
      })
    );
  };

  const selectedConversation = conversations.find((c) => c.id === selectedId);

  return (
    <DashboardLayout role="artisan">
      <div className="h-[calc(100vh-4rem)] flex flex-col">
        <h1 className="text-3xl font-bold text-foreground mb-6">Messages</h1>

        <div className="flex-1 flex gap-4">
          <ConversationsList
            conversations={conversations}
            selectedId={selectedId}
            onSelect={handleSelect}
          />
          <div className="flex-1 bg-card rounded-lg shadow-sm flex flex-col">
            <ChatWindow
              conversation={selectedConversation}
              onSend={handleSend}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ArtisanMessages;
