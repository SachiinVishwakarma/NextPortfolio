import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  Bot,
  ArrowUpRight,
  Download,
  RotateCcw,
  ChevronDown,
  Info,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';
import { querySamRAG } from './ragEngine';
import { quickPrompts } from './samRagKnowledge';
import { Message } from './samTypes';
import { GALLERY_ROOMS, RoomId } from '../../data/portfolioData';

interface SamAgentProps {
  onNavigateRoom?: (roomIndex: number) => void;
  onOpenChange?: (open: boolean) => void;
}

export default function SamAgent({ onNavigateRoom, onOpenChange }: SamAgentProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showGreetingBubble, setShowGreetingBubble] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'sam',
      text: `**Hello, I am Sam** — Sachin's portfolio guide.\n\nI have indexed Sachin's **verified resume, technical stack, work history at Eimple Labs, project builds, and direct contact details**.\n\nSelect a topic below or ask a question:`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sources: ['Sachin Resume & Portfolio Knowledge Base'],
      actions: [
        {
          label: 'Top Projects',
          actionType: 'query',
          target: 'What are Sachin’s best projects and what did he build?',
        },
        {
          label: 'Technical Stack',
          actionType: 'query',
          target: 'What technologies does Sachin use?',
        },
        {
          label: 'Work History',
          actionType: 'query',
          target: 'Tell me about Sachin’s work experience and internships.',
        },
        {
          label: 'Hire Sachin',
          actionType: 'query',
          target: 'Is Sachin available for hire and how do I contact him?',
        },
      ],
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    onOpenChange?.(isOpen);
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      setShowGreetingBubble(false);
      setTimeout(() => inputRef.current?.focus(), 220);
    }
  }, [isOpen, messages, onOpenChange]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGreetingBubble(true);
    }, 3500);
    return () => clearTimeout(timer);
  }, []);

  const handleActionClick = (action: {
    label: string;
    actionType: 'scroll' | 'link' | 'download' | 'query';
    target: string;
  }) => {
    if (action.actionType === 'scroll') {
      const targetId = action.target as RoomId;
      const roomIndex = GALLERY_ROOMS.findIndex((r) => r.id === targetId);
      if (roomIndex >= 0 && onNavigateRoom) {
        onNavigateRoom(roomIndex);
        setIsOpen(false);
        return;
      }
      document.getElementById(action.target)?.scrollIntoView({ behavior: 'smooth' });
    } else if (action.actionType === 'link') {
      window.open(action.target, '_blank', 'noopener,noreferrer');
    } else if (action.actionType === 'download') {
      const link = document.createElement('a');
      link.href = action.target;
      link.download = action.target.split('/').pop() || 'download';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else if (action.actionType === 'query') {
      void handleSendMessage(action.target);
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const queryText = (textToSend || input).trim();
    if (!queryText) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const ragResult = await querySamRAG(queryText);

      const samMsg: Message = {
        id: `sam-${Date.now()}`,
        sender: 'sam',
        text: ragResult.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: ragResult.sources,
        actions: ragResult.actions,
      };

      setMessages((prev) => [...prev, samMsg]);
    } catch (err) {
      console.error('Error querying Sam RAG:', err);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'sam',
        text: `**Conversation reset.**\n\nI am ready for questions about Sachin's experience, projects, or background.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: ['Sachin Portfolio Knowledge Base'],
        actions: [
          {
            label: 'Top Projects',
            actionType: 'query',
            target: 'What are Sachin’s best projects and what did he build?',
          },
          {
            label: 'Technical Stack',
            actionType: 'query',
            target: 'What technologies does Sachin use?',
          },
        ],
      },
    ]);
  };

  const formatMarkdown = (text: string) => {
    return text.split('\n').map((line, i) => {
      let processed = line;
      const isBullet = processed.trim().startsWith('- ') || processed.trim().startsWith('• ');
      if (isBullet) {
        processed = processed.replace(/^[\s-•]+/, '');
      }
      const parts = processed.split(/(\*\*.*?\*\*)/g);

      return (
        <div key={i} className={`${isBullet ? 'flex items-start gap-2 ml-1 my-0.5' : 'my-1'}`}>
          {isBullet && <span className="text-[#8B735B] shrink-0">•</span>}
          <span>
            {parts.map((part, pIdx) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong key={pIdx} className="font-semibold text-[#231F1B]">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
              if (linkMatch) {
                return (
                  <a
                    key={pIdx}
                    href={linkMatch[2]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#6F5A45] underline hover:text-[#231F1B]"
                  >
                    {linkMatch[1]}
                  </a>
                );
              }
              return part;
            })}
          </span>
        </div>
      );
    });
  };

  return (
    <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end">
      {/* Subtle Prompt Bubble */}
      <AnimatePresence>
        {!isOpen && showGreetingBubble && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setIsOpen(true)}
            className="mb-2.5 max-w-[260px] p-3.5 rounded-2xl gallery-panel text-xs text-[#231F1B] relative cursor-pointer"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowGreetingBubble(false);
              }}
              aria-label="Dismiss assistant prompt"
              className="absolute top-2 right-2 text-[#756C61] hover:text-[#231F1B] p-0.5"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>

            <div className="font-mono text-[10px] text-[#8B735B] mb-1">
              Sam · Portfolio Guide
            </div>
            <p className="text-[#524B42] leading-snug pr-3">
              Ask about Sachin's projects, Eimple Labs experience, or resume.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open portfolio assistant Sam"
          className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl gallery-panel hover:bg-[#FCFBF8] text-[#231F1B] transition-colors shadow-md"
        >
          <div className="w-7 h-7 rounded-lg bg-[#231F1B] text-[#FAF7F1] flex items-center justify-center">
            <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.5} />
          </div>
          <div className="text-left">
            <div className="text-xs font-medium text-[#231F1B] leading-none">
              Ask Sam
            </div>
            <div className="font-mono text-[10px] text-[#756C61] leading-none mt-1">
              Resume Guide
            </div>
          </div>
        </button>
      )}

      {/* Expanded Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="w-[92vw] max-w-[400px] h-[540px] max-h-[80vh] rounded-3xl bg-[#FAF7F1] border border-[#231F1B]/12 shadow-2xl flex flex-col overflow-hidden z-50"
          >
            {/* Header */}
            <div className="px-4 py-3.5 bg-[#231F1B] text-[#FAF7F1] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#FAF7F1]/10 border border-[#FAF7F1]/15 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-[#DED4C3]" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-sm font-medium leading-none">Sam</div>
                  <div className="font-mono text-[10px] text-[#C8BBAA] mt-1 leading-none">
                    Portfolio Assistant
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleClearChat}
                  title="Reset conversation"
                  className="p-1.5 rounded-lg hover:bg-[#FAF7F1]/10 text-[#C8BBAA] hover:text-[#FAF7F1] transition-colors"
                >
                  <RotateCcw className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Minimize assistant"
                  className="p-1.5 rounded-lg hover:bg-[#FAF7F1]/10 text-[#C8BBAA] hover:text-[#FAF7F1] transition-colors"
                >
                  <ChevronDown className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F5F1E8]/60">
              {messages.map((msg) => {
                const isSam = msg.sender === 'sam';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isSam ? 'items-start' : 'items-end'}`}
                  >
                    <div
                      className={`max-w-[88%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                        isSam
                          ? 'bg-[#FCFBF8] border border-[#231F1B]/10 text-[#4A433B]'
                          : 'bg-[#231F1B] text-[#FAF7F1]'
                      }`}
                    >
                      {formatMarkdown(msg.text)}

                      {msg.sources && msg.sources.length > 0 && (
                        <div className="mt-2 pt-2 border-t border-[#231F1B]/10 flex items-center gap-1.5 font-mono text-[10px] text-[#756C61]">
                          <Info className="w-3 h-3 text-[#8B735B]" strokeWidth={1.5} />
                          <span>{msg.sources[0]}</span>
                        </div>
                      )}

                      {msg.actions && msg.actions.length > 0 && (
                        <div className="mt-2.5 pt-2 border-t border-[#231F1B]/10 flex flex-wrap gap-1.5">
                          {msg.actions.map((act, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleActionClick(act)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#ECE5D8] hover:bg-[#DED4C3] text-[#231F1B] font-mono text-[11px] transition-colors"
                            >
                              <span>{act.label}</span>
                              {act.actionType === 'link' && (
                                <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                              )}
                              {act.actionType === 'download' && (
                                <Download className="w-3 h-3" strokeWidth={1.5} />
                              )}
                              {act.actionType === 'scroll' && (
                                <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
                              )}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <span className="font-mono text-[10px] text-[#968D81] mt-1 px-1 tabular-nums">
                      {msg.timestamp}
                    </span>
                  </div>
                );
              })}

              {isTyping && (
                <div className="font-mono text-[11px] text-[#756C61] px-2">
                  Searching portfolio documents...
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className="px-3 py-2 bg-[#FAF7F1] border-t border-[#231F1B]/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => void handleSendMessage(qp.query)}
                  className="shrink-0 px-2.5 py-1 rounded-lg bg-[#FCFBF8] hover:bg-[#ECE5D8] border border-[#231F1B]/10 font-mono text-[11px] text-[#524B42] transition-colors"
                >
                  {qp.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSendMessage();
              }}
              className="p-3 bg-[#FCFBF8] border-t border-[#231F1B]/10 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, or experience"
                className="flex-1 px-3 py-2 bg-[#F5F1E8] border border-[#231F1B]/10 rounded-xl text-xs text-[#231F1B] placeholder:text-[#968D81] focus:outline-none focus:border-[#8B735B]"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="w-9 h-9 rounded-xl bg-[#231F1B] hover:bg-[#3A332C] disabled:opacity-40 text-[#FAF7F1] flex items-center justify-center transition-colors shrink-0"
              >
                <Send className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
