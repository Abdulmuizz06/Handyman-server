import React, { useState } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import ConversationsList from "../../../components/ConversationsList";
import ChatWindow from "../../../components/ChatWindow";

const CustomerMessages = () => {
  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: "Chukwudi Okafor",
      lastMessage: "I will arrive at 10 AM tomorrow",
      time: "2 hours ago",
      unread: true,
      subtitle: "Plumber",
      messages: [
        {
          text: "Hi, I need help with a leaking tap",
          time: "3 hours ago",
          fromMe: true,
        },
        {
          text: "I will arrive at 10 AM tomorrow",
          time: "2 hours ago",
          fromMe: false,
        },
      ],
    },
    {
      id: 2,
      name: "Adebayo Williams",
      lastMessage: "Thank you for choosing my service!",
      time: "1 day ago",
      unread: false,
      subtitle: "Electrician",
      messages: [
        { text: "Thanks for the booking", time: "1 day ago", fromMe: false },
      ],
    },
  ]);

  const [selectedId, setSelectedId] = useState(conversations[0]?.id || null);

  const handleSelect = (id) => {
    setSelectedId(id);
    // mark as read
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
    <DashboardLayout role="customer">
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

export default CustomerMessages;
