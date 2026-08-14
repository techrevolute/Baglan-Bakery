import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  onOpenModal: () => void;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ onOpenModal }) => {
  return (
    <button
      onClick={onOpenModal}
      className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 p-4 rounded-full bg-emerald-600 text-white shadow-2xl hover:bg-emerald-700 hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-white flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 ease-in-out font-bold text-xs pl-0 group-hover:pl-2">
        WhatsApp चौकशी
      </span>
    </button>
  );
};
