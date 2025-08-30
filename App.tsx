import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ContentPanel } from './components/ContentPanel';
import { PracticeLabPanel } from './components/PracticeLabPanel';
import { createChat, getInitialTutorial, sendChatMessage } from './services/geminiService';
import type { MenuItem, ChatMessage } from './types';
import { MENU_ITEMS } from './constants';
import { HamburgerIcon } from './components/Icons';
import type { Chat } from '@google/genai';

type AppMode = 'tutorial' | 'practice';

const App: React.FC = () => {
  const [selectedMenu, setSelectedMenu] = useState<MenuItem | null>(null);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [mode, setMode] = useState<AppMode>('tutorial');

  const chatRef = useRef<Chat | null>(null);
  const cacheRef = useRef<Map<string, ChatMessage[]>>(new Map());

  useEffect(() => {
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  }, []);

  const handleMenuSelect = useCallback(async (menuItem: MenuItem) => {
    if (isLoading) return;

    if (window.innerWidth < 768) {
        setSidebarOpen(false);
    }

    setSelectedMenu(menuItem);
    
    if (menuItem.isPractice) {
        setMode('practice');
        setChatHistory([]);
        setError(null);
        setIsLoading(false);
        setIsTyping(false);
    } else {
        setMode('tutorial');
        setIsLoading(true);
        setError(null);
        setChatHistory([]);

        if (cacheRef.current.has(menuItem.name)) {
          const cachedData = cacheRef.current.get(menuItem.name)!;
          chatRef.current = createChat(); 
          setChatHistory(cachedData);
          setIsLoading(false);
          return;
        }

        try {
          chatRef.current = createChat();
          const content = await getInitialTutorial(chatRef.current, menuItem.name);
          const newHistory: ChatMessage[] = [{ role: 'model', content }];
          setChatHistory(newHistory);
          cacheRef.current.set(menuItem.name, newHistory);
        } catch (err) {
          setError('Gagal memuat tutorial. Silakan coba lagi.');
          console.error(err);
        } finally {
          setIsLoading(false);
        }
    }
  }, [isLoading]);

  const handleSendMessage = useCallback(async (message: string) => {
    if (isTyping || !message.trim() || !chatRef.current || !selectedMenu || selectedMenu.isPractice) return;

    const userMessage: ChatMessage = { role: 'user', content: message };
    setChatHistory(prev => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const responseContent = await sendChatMessage(chatRef.current, message);
      const modelMessage: ChatMessage = { role: 'model', content: responseContent };
      
      setChatHistory(prev => {
        const updatedHistory = [...prev, modelMessage];
        cacheRef.current.set(selectedMenu.name, updatedHistory);
        return updatedHistory;
      });

    } catch (err) {
      const errorMessage: ChatMessage = { role: 'model', content: 'Maaf, terjadi kesalahan saat membalas.' };
      setChatHistory(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  }, [isTyping, selectedMenu]);

  return (
    <div className="flex h-screen font-sans bg-gray-100 relative overflow-hidden">
      <Sidebar 
        menuItems={MENU_ITEMS} 
        selectedMenu={selectedMenu} 
        onMenuSelect={handleMenuSelect}
        isOpen={isSidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
       <div className={`fixed inset-0 bg-black/30 z-10 md:hidden transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setSidebarOpen(false)}></div>
      <main className="flex-1 p-4 md:p-8 flex flex-col h-full">
        <button 
          onClick={() => setSidebarOpen(!isSidebarOpen)} 
          className="md:hidden p-2 mb-4 rounded-md bg-white shadow-md self-start"
          aria-label="Toggle menu"
        >
          <HamburgerIcon className="w-6 h-6 text-gray-700"/>
        </button>
        <div className="flex-1 overflow-hidden">
          {mode === 'practice' ? (
            <PracticeLabPanel selectedMenu={selectedMenu} />
          ) : (
            <ContentPanel 
                selectedMenu={selectedMenu}
                chatHistory={chatHistory}
                isLoading={isLoading}
                isTyping={isTyping}
                error={error}
                onSendMessage={handleSendMessage}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;