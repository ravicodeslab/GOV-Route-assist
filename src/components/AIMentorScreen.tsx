import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from '../types';
import { PRELOADED_FAQ, getAIMentorResponse } from '../data';
import { Send, Bot, User, Sparkles, AlertCircle } from 'lucide-react';

interface AIMentorScreenProps {
  profile: UserProfile;
  darkMode: boolean;
}

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export default function AIMentorScreen({ profile, darkMode }: AIMentorScreenProps) {
  const isDark = darkMode;
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: `Hello ${profile.name}! I am GovRoute AI, your dedicated government career coach. Based on your profile (${profile.qualification} in ${profile.branch} from ${profile.state}), I have personalized my advisor protocols. Tap any of the questions below or ask me anything directly!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // 1. Add user message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // 2. Generate simulated AI response with a natural typing delay
    setTimeout(() => {
      // Find matching preloaded answer if any, else generate profile customized answer
      const customMatch = PRELOADED_FAQ.find(
        faq => faq.question.toLowerCase().includes(textToSend.toLowerCase()) || 
               textToSend.toLowerCase().includes(faq.question.toLowerCase())
      );
      
      const botAnswerText = customMatch 
        ? customMatch.answer.replace("B.Tech AIML", profile.qualification + " " + profile.branch)
        : getAIMentorResponse(textToSend, profile);

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botAnswerText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-full justify-between select-none p-1">
      {/* Mentor Header */}
      <div className="shrink-0 flex items-center justify-between border-b border-slate-400/10 pb-3 mb-2.5">
        <div className="text-left">
          <h2 className={`text-lg font-display font-black flex items-center gap-2 ${isDark ? 'text-white' : 'text-slate-905'}`}>
            <Bot className="w-5 h-5 text-teal-400" />
            <span>AI Mentor Guidance</span>
          </h2>
          <span className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-505 animate-soft-pulse" />
            <span>System fully integrated & active</span>
          </span>
        </div>

        <div className={`p-1 px-2.5 rounded-full border text-[10px] font-bold ${
          isDark ? 'bg-slate-800 border-slate-700 text-slate-300' : 'bg-slate-100 border-slate-205 text-slate-600'
        }`}>
          Advisor Model v2.4
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar pr-1 pb-4 space-y-4">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'} text-left text-xs`}
            >
              {/* Avatar Bubble */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.sender === 'user' 
                  ? 'bg-amber-500 text-white' 
                  : 'bg-linear-to-tr from-teal-500 to-indigo-500 text-white'
              }`}>
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Text Bubble */}
              <div className="space-y-1 max-w-[75%]">
                <div className={`p-3.5 rounded-2xl leading-relaxed whitespace-pre-line border font-medium ${
                  msg.sender === 'user'
                    ? isDark 
                      ? 'bg-amber-500/10 border-amber-500/20 text-white' 
                      : 'bg-amber-50 border-amber-500/10 text-slate-800'
                    : isDark
                      ? 'bg-slate-800/80 border-slate-705/30 text-slate-300'
                      : 'bg-teal-50/20 border-teal-500/10 text-slate-700'
                }`}>
                  {msg.text}
                </div>
                <span className={`text-[9.5px] block font-mono text-slate-400 pl-1 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* AI Typing loading indicator */}
        {isTyping && (
          <div className="flex gap-2.5 text-left text-xs">
            <div className="w-8 h-8 rounded-full bg-linear-to-tr from-teal-500 to-indigo-505 flex items-center justify-center text-white shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className={`p-3.5 rounded-2xl border ${isDark ? 'bg-slate-800/80 border-slate-705/30 text-slate-400' : 'bg-teal-50/20 border-teal-500/10 text-slate-500'}`}>
              <div className="flex gap-1 items-center h-4">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggested Quick Question Chips */}
      {messages.length < 5 && (
        <div className="shrink-0 mb-3 space-y-1.5">
          <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider pl-1 text-left block">
            Suggested Core Questions
          </span>
          <div className="flex flex-wrap gap-1.5">
            {PRELOADED_FAQ.map((faq, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(faq.question)}
                className={`px-3 py-2 rounded-xl text-[10.5px] font-bold border transition text-left cursor-pointer ${
                  isDark 
                    ? 'bg-slate-850 hover:bg-slate-800 border-slate-700/60 text-slate-300' 
                    : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-650'
                }`}
              >
                💡 {faq.question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Text Input Block */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputText);
        }}
        className="shrink-0 border-t border-slate-400/10 pt-3 relative"
      >
        <div className={`flex items-center gap-2 p-2.5 rounded-2xl border ${
          isDark ? 'bg-slate-805 border-slate-700/60' : 'bg-white border-slate-205'
        }`}>
          <input 
            type="text" 
            placeholder="Ask AI Advisor (e.g. 'How is NIC Scientist test?')"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isTyping}
            className={`flex-1 text-xs outline-none bg-transparent ${isDark ? 'text-white placeholder-slate-500' : 'text-slate-800'}`}
          />
          <button 
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className={`p-2 rounded-xl cursor-pointer transition ${
              !inputText.trim() || isTyping
                ? 'bg-slate-500/20 text-slate-400'
                : 'bg-teal-500 text-white'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>
    </div>
  );
}
