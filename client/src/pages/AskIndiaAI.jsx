import React, { useState, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import {
  Sparkles,
  Send,
  RotateCcw,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  Bot,
  User as UserIcon,
  HelpCircle,
  AlertCircle,
  Key,
  Settings,
  X,
  Cpu
} from 'lucide-react';

/**
 * Inline helper to format markdown links, bold, and italics safely
 */
const formatInline = (text) => {
  if (!text) return text;
  const tokens = [];
  let keyIdx = 0;

  const pattern = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*)/g;
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.substring(lastIndex, match.index));
    }

    if (match[2] && match[3]) {
      // Markdown Link [text](url)
      const linkText = match[2];
      const linkUrl = match[3];
      tokens.push(
        <a
          key={`l-${keyIdx++}`}
          href={linkUrl}
          target={linkUrl.startsWith('http') ? '_blank' : '_self'}
          rel="noopener noreferrer"
          className="text-saffron-600 dark:text-saffron-400 font-semibold underline underline-offset-2 hover:text-saffron-700 dark:hover:text-saffron-300 transition-colors"
        >
          {linkText}
        </a>
      );
    } else if (match[4]) {
      // Bold **text**
      tokens.push(
        <strong key={`b-${keyIdx++}`} className="font-bold text-slate-900 dark:text-white">
          {match[4]}
        </strong>
      );
    } else if (match[5]) {
      // Italic *text*
      tokens.push(
        <em key={`i-${keyIdx++}`} className="italic text-slate-700 dark:text-slate-300">
          {match[5]}
        </em>
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.substring(lastIndex));
  }

  return tokens.length > 0 ? tokens : text;
};

/**
 * Clean, safe Markdown viewer for Assistant chat replies
 */
const FormattedMessage = ({ content }) => {
  if (!content) return null;
  const lines = content.split('\n');

  return (
    <div className="space-y-2 text-xs sm:text-sm leading-relaxed">
      {lines.map((line, lIdx) => {
        const trimmed = line.trim();

        if (!trimmed) {
          return <div key={lIdx} className="h-1.5" />;
        }

        // H3: ### Title
        if (trimmed.startsWith('### ')) {
          return (
            <h3
              key={lIdx}
              className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white pt-2 pb-1 border-b border-slate-200/80 dark:border-slate-800"
            >
              {formatInline(trimmed.replace(/^###\s+/, ''))}
            </h3>
          );
        }

        // H4: #### Subtitle
        if (trimmed.startsWith('#### ')) {
          return (
            <h4 key={lIdx} className="text-xs sm:text-sm font-bold text-saffron-700 dark:text-saffron-400 pt-1.5">
              {formatInline(trimmed.replace(/^####\s+/, ''))}
            </h4>
          );
        }

        // Bullet point: - or * or •
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ') || trimmed.startsWith('• ')) {
          return (
            <div key={lIdx} className="flex items-start space-x-2 pl-2">
              <span className="text-saffron-500 font-bold leading-5">•</span>
              <div className="flex-1 text-slate-800 dark:text-slate-200">
                {formatInline(trimmed.replace(/^[-*•]\s+/, ''))}
              </div>
            </div>
          );
        }

        // Blockquote: >
        if (trimmed.startsWith('> ')) {
          return (
            <blockquote
              key={lIdx}
              className="pl-3.5 py-1 border-l-2 border-saffron-500 italic text-slate-600 dark:text-slate-300 my-1 bg-saffron-50/40 dark:bg-slate-800/40 rounded-r-lg"
            >
              {formatInline(trimmed.replace(/^>\s+/, ''))}
            </blockquote>
          );
        }

        // Regular line
        return (
          <p key={lIdx} className="text-slate-800 dark:text-slate-200">
            {formatInline(line)}
          </p>
        );
      })}
    </div>
  );
};

export const AskIndiaAI = () => {
  const { user } = useAuth();
  const location = useLocation();

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Namaste! I am your **RashtraLink AI Guide** — dedicated to answering questions about India's 28 States, 8 Union Territories, historical landmarks, cities, districts, festivals, traditions, cuisines, and geography.\n\nAll answers are grounded in the verified **RashtraLink Knowledge Base**. How may I assist your exploration of India today?`,
      sources: [],
      timestamp: new Date().toISOString(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [geminiApiKey, setGeminiApiKey] = useState(() => localStorage.getItem('rashtralink_gemini_key') || '');
  const [keySaved, setKeySaved] = useState(false);
  const messagesEndRef = useRef(null);

  // If a prompt was passed via navigation state
  useEffect(() => {
    if (location.state?.prompt) {
      handleSend(location.state.prompt);
    }
  }, [location.state]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSaveApiKey = (e) => {
    e.preventDefault();
    if (geminiApiKey.trim()) {
      localStorage.setItem('rashtralink_gemini_key', geminiApiKey.trim());
    } else {
      localStorage.removeItem('rashtralink_gemini_key');
    }
    setKeySaved(true);
    setTimeout(() => {
      setKeySaved(false);
      setShowSettingsModal(false);
    }, 1200);
  };

  const handleSend = async (messageToSend = null) => {
    const text = messageToSend || inputText;
    if (!text || text.trim().length === 0 || loading) return;

    const userMessage = {
      role: 'user',
      content: text.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!messageToSend) setInputText('');
    setLoading(true);

    try {
      const activeGeminiKey = localStorage.getItem('rashtralink_gemini_key');

      const response = await api.post('/ai/chat', {
        message: text.trim(),
        conversationId,
        geminiApiKey: activeGeminiKey || undefined,
      });

      if (response.success && response.data) {
        if (response.data.conversationId) {
          setConversationId(response.data.conversationId);
        }

        const botReply = {
          role: 'assistant',
          content: response.data.message,
          sources: response.data.sources || [],
          provider: response.data.provider,
          isMock: response.data.isMock,
          timestamp: response.data.timestamp || new Date().toISOString(),
        };

        setMessages((prev) => [...prev, botReply]);
      }
    } catch (err) {
      console.error('AI chat failed:', err.message);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: `I encountered a momentary issue connecting to the knowledge service: ${err.message}. Please try again or rephrase your question.`,
          isError: true,
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (content, index) => {
    navigator.clipboard.writeText(content);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleReset = () => {
    setMessages([
      {
        role: 'assistant',
        content: `Conversation reset. Ask me anything about India’s 28 States, 8 Union Territories, cities like Panchkula or Varanasi, ancient monuments, festivals, or regional cuisines!`,
        sources: [],
        timestamp: new Date().toISOString(),
      },
    ]);
    setConversationId(null);
  };

  const suggestedQuestions = [
    'Details of Panchkula in Haryana',
    'What are the famous places to visit in Haryana?',
    'Tell me about the history and forts of Rajasthan',
    'What are the classical dance forms of South India?',
    'Compare the literacy and geography of Kerala and Bihar',
    'Suggest a 3-day itinerary for exploring Varanasi',
  ];

  return (
    <div className="space-y-6 pb-20">
      <Breadcrumbs items={[{ label: 'AI India Guide' }]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="p-2 rounded-xl bg-gradient-to-r from-saffron-500 to-amber-600 text-white shadow-sm">
                <Sparkles className="w-5 h-5" />
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                RashtraLink AI Guide
              </h1>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Grounded, source-aware answers covering India's states, districts, cities, and cultural heritage.
            </p>
          </div>

          <div className="flex items-center space-x-2 self-start sm:self-auto">
            {/* Engine Indicator Pill */}
            <button
              onClick={() => setShowSettingsModal(true)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-saffron-50 dark:bg-slate-800 text-saffron-700 dark:text-saffron-400 hover:bg-saffron-100 dark:hover:bg-slate-700 border border-saffron-200 dark:border-slate-700 transition-colors"
              title="Configure AI Engine"
            >
              <Cpu className="w-3.5 h-3.5 text-saffron-600" />
              <span>{geminiApiKey ? 'Gemini Cloud LLM' : 'Grounded Core Engine'}</span>
              <Settings className="w-3 h-3 text-slate-400 ml-0.5" />
            </button>

            <button
              onClick={handleReset}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>New Chat</span>
            </button>
          </div>
        </div>

        {/* Chat Window Container */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col h-[620px]">
          
          {/* Scrollable Messages Stream */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {messages.map((msg, idx) => {
              const isUser = msg.role === 'user';

              return (
                <div
                  key={idx}
                  className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
                >
                  {/* Avatar */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                    isUser
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'bg-gradient-to-r from-saffron-500 to-amber-600 text-white shadow-sm'
                  }`}>
                    {isUser ? <UserIcon className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  {/* Message Bubble */}
                  <div className={`max-w-[88%] sm:max-w-[82%] space-y-3 ${
                    isUser
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 p-4 rounded-2xl rounded-tr-none'
                      : 'bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 p-4.5 rounded-2xl rounded-tl-none text-slate-800 dark:text-slate-200'
                  }`}>
                    {isUser ? (
                      <div className="text-xs sm:text-sm whitespace-pre-line leading-relaxed font-medium">
                        {msg.content}
                      </div>
                    ) : (
                      <FormattedMessage content={msg.content} />
                    )}

                    {/* Sources Attached to AI Response */}
                    {msg.sources && msg.sources.length > 0 && (
                      <div className="pt-3 border-t border-slate-200/60 dark:border-slate-700/80 space-y-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400 flex items-center space-x-1">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Retrieved Database Sources</span>
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.sources.map((src, sIdx) => (
                            <a
                              key={sIdx}
                              href={src.url || '#'}
                              target={src.url?.startsWith('http') ? '_blank' : '_self'}
                              rel="noopener noreferrer"
                              className="px-2 py-1 rounded-md text-[11px] font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-saffron-500 hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors flex items-center space-x-1"
                            >
                              <span className="truncate max-w-[200px]">{src.title}</span>
                              <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Copy and Timestamp Action */}
                    {!isUser && (
                      <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 border-t border-slate-100 dark:border-slate-800/80">
                        <span>{msg.provider ? `Engine: ${msg.provider}` : 'RashtraLink Knowledge Core'}</span>
                        <button
                          onClick={() => handleCopy(msg.content, idx)}
                          className="flex items-center space-x-1 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
                        >
                          {copiedIndex === idx ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                          <span>{copiedIndex === idx ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Loading Indicator */}
            {loading && (
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-saffron-500 to-amber-600 text-white flex items-center justify-center flex-shrink-0 animate-pulse">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-4 rounded-2xl rounded-tl-none bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center space-x-2 text-xs text-slate-500">
                  <div className="w-2 h-2 rounded-full bg-saffron-500 animate-bounce" />
                  <div className="w-2 h-2 rounded-full bg-saffron-500 animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 rounded-full bg-saffron-500 animate-bounce [animation-delay:0.4s]" />
                  <span className="ml-1">Retrieving verified knowledge & synthesizing answer...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Prompts if chat is early */}
          {messages.length <= 4 && (
            <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 overflow-x-auto scrollbar-none flex gap-2">
              <span className="text-[11px] font-semibold text-slate-400 whitespace-nowrap self-center mr-1">Suggestions:</span>
              {suggestedQuestions.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(q)}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-saffron-500 text-slate-700 dark:text-slate-300 transition-colors whitespace-nowrap shadow-2xs cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* User Input Bar */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center space-x-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask about states, cities (e.g. Panchkula), historical events, cultural traditions, food..."
                className="flex-1 px-4 py-3 text-xs sm:text-sm rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron-500"
              />
              <button
                type="submit"
                disabled={loading || !inputText.trim()}
                aria-label="Send inquiry"
                className="p-3 rounded-2xl bg-saffron-500 hover:bg-saffron-600 disabled:opacity-50 text-white shadow-sm transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <p className="text-[10px] text-slate-400 text-center mt-2">
              RashtraLink AI Guide synthesizes verified facts grounded in our national compendium.
            </p>
          </div>
        </div>
      </div>

      {/* AI Engine & API Key Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="p-2 rounded-xl bg-saffron-500 text-white">
                  <Cpu className="w-5 h-5" />
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  AI Engine Configuration
                </h3>
              </div>
              <button
                onClick={() => setShowSettingsModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-slate-600 dark:text-slate-300 space-y-2">
              <p>
                <strong>Current Active Engine:</strong>{' '}
                <span className="text-saffron-600 dark:text-saffron-400 font-semibold">
                  {geminiApiKey ? 'Google Gemini 1.5 Cloud LLM' : 'RashtraLink Grounded Core Engine (Offline)'}
                </span>
              </p>
              <p className="text-slate-500 dark:text-slate-400">
                By default, the application runs on the built-in <strong>RashtraLink Knowledge Synthesizer</strong>, answering verified queries with zero API keys and 100% offline capability.
              </p>
            </div>

            <form onSubmit={handleSaveApiKey} className="space-y-3 pt-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Optional: Google Gemini API Key (for Live Cloud LLM)
              </label>
              <div className="relative">
                <input
                  type="password"
                  value={geminiApiKey}
                  onChange={(e) => setGeminiApiKey(e.target.value)}
                  placeholder="AIzaSy..."
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-saffron-500 pr-9"
                />
                <Key className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
              </div>
              <p className="text-[11px] text-slate-400">
                Get a free key from <a href="https://aistudio.google.com" target="_blank" rel="noreferrer" className="text-saffron-500 underline">Google AI Studio</a>. Stored locally in your browser only. Leave empty to use the offline Core Engine.
              </p>

              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-saffron-500 hover:bg-saffron-600 text-white shadow-sm transition-colors flex items-center space-x-1"
                >
                  {keySaved ? <Check className="w-4 h-4" /> : null}
                  <span>{keySaved ? 'Saved!' : 'Save & Apply'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
