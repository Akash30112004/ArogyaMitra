function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm shadow-glass ${
          isUser
            ? "rounded-br-md bg-brand-500 text-white"
            : "glass-panel rounded-bl-md text-slate-800 dark:text-slate-100"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}

export default ChatMessage;
