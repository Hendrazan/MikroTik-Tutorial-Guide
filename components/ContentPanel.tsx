import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { MenuItem, ChatMessage } from '../types';

interface ContentPanelProps {
  selectedMenu: MenuItem | null;
  chatHistory: ChatMessage[];
  isLoading: boolean;
  isTyping: boolean;
  error: string | null;
  onSendMessage: (message: string) => void;
}

const WelcomeScreen: React.FC = () => (
  <div className="text-center">
    <h2 className="text-3xl font-bold text-gray-800 mb-4">Selamat Datang di Panduan MikroTik</h2>
    <p className="text-gray-600 max-w-2xl mx-auto">
      Aplikasi ini adalah panduan interaktif untuk memahami berbagai menu di MikroTik RouterOS. 
      Pilih salah satu menu di sidebar kiri untuk memulai belajar, atau coba simulasi konfigurasi interaktif di menu <span className="font-bold text-indigo-600">"Lab Praktik"</span>.
    </p>
  </div>
);

const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    <p className="mt-4 text-gray-600">Memuat tutorial...</p>
  </div>
);

const TypingIndicator: React.FC = () => (
  <div className="flex items-center space-x-2">
      <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
      <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
      <div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div>
  </div>
);


export const ContentPanel: React.FC<ContentPanelProps> = ({ selectedMenu, chatHistory, isLoading, isTyping, error, onSendMessage }) => {
  const [message, setMessage] = useState('');
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll ke bawah saat ada pesan baru
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory, isTyping]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  return (
    <div className="bg-white h-full rounded-lg shadow-md p-6 md:p-10 flex flex-col justify-center">
      {isLoading ? (
        <LoadingSpinner />
      ) : error ? (
        <div className="text-center text-red-500">
          <h3 className="text-xl font-bold mb-2">Terjadi Kesalahan</h3>
          <p>{error}</p>
        </div>
      ) : !selectedMenu ? (
        <WelcomeScreen />
      ) : (
        <div className="w-full h-full flex flex-col">
          <h2 className="text-3xl font-extrabold text-gray-900 border-b pb-4 mb-6 flex items-center shrink-0">
            <selectedMenu.icon className="w-8 h-8 mr-4 text-blue-600"/>
            {selectedMenu.name}
          </h2>
          <div ref={chatContainerRef} className="flex-1 overflow-y-auto pr-4 -mr-4">
            {chatHistory.map((msg, index) => (
              <div key={index} className={`mb-6 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-4 rounded-lg max-w-4xl prose prose-lg ${msg.role === 'user' ? 'bg-blue-600 text-white prose-invert' : 'bg-gray-100 text-gray-800'}`}>
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {msg.content}
                  </ReactMarkdown>
                </div>
              </div>
            ))}
            {isTyping && (
                <div className="inline-block p-4 rounded-lg bg-gray-100">
                    <TypingIndicator />
                </div>
            )}
          </div>
          <form onSubmit={handleSubmit} className="mt-6 shrink-0">
            <div className="flex items-center border border-gray-300 rounded-lg p-2 focus-within:ring-2 focus-within:ring-blue-500 bg-white">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ajukan pertanyaan lanjutan..."
                className="w-full border-none focus:ring-0 text-gray-800 bg-transparent"
                disabled={isTyping}
                aria-label="Ketik pesan Anda"
              />
              <button 
                type="submit" 
                disabled={isTyping || !message.trim()}
                className="ml-2 px-4 py-2 bg-blue-600 text-white rounded-md disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors shrink-0"
                aria-label="Kirim pesan"
              >
                Kirim
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};