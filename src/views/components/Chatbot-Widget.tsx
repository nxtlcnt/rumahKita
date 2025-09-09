import { useState } from "react";
import { Bot, Send, X } from "lucide-react";

const ChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-lg transition-colors z-50 flex items-center justify-center pointer-events-auto bg-[#2a3990] hover:bg-[#1e2e7a]"
        aria-label={isOpen ? "Tutup Chatbot" : "Buka Chatbot"}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <Bot className="w-6 h-6 text-white" />
        )}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[320px] h-[460px] bg-white rounded-xl shadow-lg z-40 flex flex-col overflow-hidden border border-gray-200">
          <div className="flex items-center gap-2 p-4 border-b border-gray-100">
            <Bot className="w-5 h-5 text-[#2a3990]" />
            <span className="text-[#2a3990] text-sm font-medium">
              Halo, ada yang ingin kamu tanyakan?
            </span>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-2"></div>

          <div className="bg-gray-100 px-3 py-2 flex items-center rounded-b-xl">
            <input
              type="text"
              placeholder="Ketik di sini..."
              className="flex-1 bg-transparent focus:outline-none text-sm text-[#2a3990]"
            />
            <button className="ml-2 text-[#2a3990] hover:text-violet-800">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;
