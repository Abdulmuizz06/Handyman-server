import React from "react";

const ConversationsList = ({ conversations, selectedId, onSelect }) => {
  return (
    <div className="w-full md:w-80 border-r border-border pr-2">
      <div className="space-y-2">
        {conversations.map((c) => (
          <div
            key={c.id}
            onClick={() => onSelect(c.id)}
            className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
              selectedId === c.id
                ? "bg-primary/10 border border-primary"
                : "hover:bg-muted"
            }`}
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-bold text-primary">
              {c.name.charAt(0)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-foreground truncate">
                  {c.name}
                </h4>
                <span className="text-xs text-muted-foreground">{c.time}</span>
              </div>
              <p className="text-sm text-muted-foreground truncate">
                {c.lastMessage}
              </p>
            </div>

            {c.unread && (
              <span className="inline-block w-3 h-3 bg-primary rounded-full" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConversationsList;
