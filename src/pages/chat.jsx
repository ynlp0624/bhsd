// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { useToast } from '@/components/ui';
// @ts-ignore;
import { ArrowLeft, Send, Sparkles, Settings, Heart, Smile, Image, Trash2 } from 'lucide-react';

import { TabBar } from '@/components/TabBar.jsx';
import { AffinityBar } from '@/components/AffinityBar.jsx';
import { AI_BOTS, getMessages, addMessage, clearMessages, getAffinity, updateAffinity, getCustomPrompts, saveCustomPrompt, requireLogin, generateAiResponse } from '@/components/SharedData.jsx';
const QUICK_REPLIES = ['你好呀~', '今天心情不太好...', '想听你说说话', '给我讲个故事吧', '你喜欢什么？', '好想你呀'];
export default function Chat(props) {
  const {
    toast
  } = useToast();
  const params = props.$w.page?.dataset?.params || {};
  const [activeBot, setActiveBot] = React.useState(null);
  const [showBotList, setShowBotList] = React.useState(true);
  const [messages, setMessages] = React.useState([]);
  const [inputText, setInputText] = React.useState('');
  const [aiTyping, setAiTyping] = React.useState(false);
  const [showPromptSettings, setShowPromptSettings] = React.useState(false);
  const [customPrompts, setCustomPrompts] = React.useState({});
  const [affinity, setAffinity] = React.useState({});
  const messagesEndRef = React.useRef(null);
  React.useEffect(() => {
    setCustomPrompts(getCustomPrompts());
    setAffinity(getAffinity());
  }, []);

  // If navigating with botId param, open that chat directly
  React.useEffect(() => {
    if (params.botId) {
      const bot = AI_BOTS.find(b => b.id === params.botId);
      if (bot) selectBot(bot);
    }
  }, [params.botId]);
  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({
        behavior: 'smooth'
      });
    }, 100);
  };
  const selectBot = bot => {
    setActiveBot(bot);
    setShowBotList(false);
    const savedMessages = getMessages(bot.id);
    if (savedMessages.length > 0) {
      setMessages(savedMessages);
    } else {
      const initial = [{
        id: 'sys_1',
        type: 'system',
        content: `你正在与 ${bot.name}（${bot.personality}）私聊`
      }, {
        id: 'greeting',
        type: 'ai',
        content: bot.greeting,
        time: new Date().toLocaleTimeString('zh-CN', {
          hour: '2-digit',
          minute: '2-digit'
        })
      }];
      setMessages(initial);
      initial.forEach(m => addMessage(bot.id, m));
    }
    scrollToBottom();
  };
  const sendMessage = () => {
    if (!inputText.trim() || !activeBot) return;
    if (!requireLogin(props.$w, toast)) return;
    const userMsg = {
      id: `msg_${Date.now()}`,
      type: 'user',
      content: inputText,
      time: new Date().toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    addMessage(activeBot.id, userMsg);
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    scrollToBottom();

    // Update affinity
    updateAffinity(activeBot.id, 1);
    setAffinity(getAffinity());

    // Simulate AI response
    setAiTyping(true);
    const delay = 1000 + Math.random() * 2000;
    setTimeout(() => {
      const responseText = generateAiResponse(activeBot.id, inputText, null);
      const aiMsg = {
        id: `msg_ai_${Date.now()}`,
        type: 'ai',
        content: responseText,
        time: new Date().toLocaleTimeString('zh-CN', {
          hour: '2-digit',
          minute: '2-digit'
        })
      };
      addMessage(activeBot.id, aiMsg);
      setMessages(prev => [...prev, aiMsg]);
      setAiTyping(false);
      scrollToBottom();
    }, delay);
  };
  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };
  const savePrompt = (botId, prompt) => {
    saveCustomPrompt(botId, prompt);
    setCustomPrompts(getCustomPrompts());
    toast({
      title: '提示词已保存',
      description: '下次对话将使用新的提示词~'
    });
  };
  const handleClearChat = () => {
    if (!activeBot) return;
    clearMessages(activeBot.id);
    const initial = [{
      id: 'sys_1',
      type: 'system',
      content: `你正在与 ${activeBot.name}（${activeBot.personality}）私聊`
    }, {
      id: 'greeting',
      type: 'ai',
      content: activeBot.greeting,
      time: new Date().toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit'
      })
    }];
    initial.forEach(m => addMessage(activeBot.id, m));
    setMessages(initial);
    toast({
      title: '聊天已清空',
      description: '重新开始吧~'
    });
  };
  const handleTabChange = tabId => {
    if (tabId === 'chat') return;
    props.$w.utils.navigateTo({
      pageId: tabId,
      params: {}
    });
  };
  const currentAffinity = affinity[activeBot?.id] || 0;
  return <div className="min-h-screen bg-gradient-to-br from-sakura-50 via-white to-lavender-50">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 -left-20 w-64 h-64 bg-sakura-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-40 -right-20 w-48 h-48 bg-lavender-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 pb-20">
        {/* Header */}
        <div className="sticky top-0 z-30 bg-white/60 backdrop-blur-xl border-b border-sakura-100/50">
          <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
            {showBotList ? <>
                <h1 className="font-serif-sc text-xl font-bold text-sakura-800 flex-1">✿ 私聊</h1>
                <p className="text-[10px] font-wenkai text-lavender-400">选择AI开始对话</p>
              </> : <>
                <button onClick={() => {
              setShowBotList(true);
              setActiveBot(null);
            }} className="w-8 h-8 rounded-full bg-sakura-50 flex items-center justify-center text-sakura-500 hover:bg-sakura-100 transition-colors">
                  <ArrowLeft size={18} />
                </button>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sakura-200 to-sakura-300 flex items-center justify-center text-lg">
                  {activeBot?.avatarEmoji}
                </div>
                <div className="flex-1">
                  <span className="font-serif-sc font-bold text-sakura-800">{activeBot?.name}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-wenkai text-lavender-400">{activeBot?.personality}</span>
                    <span className="text-[10px] text-sakura-400 bg-sakura-50 px-1 py-0.5 rounded-full flex items-center gap-0.5">
                      <Sparkles size={8} /> AI
                    </span>
                  </div>
                </div>
                <button onClick={() => setShowPromptSettings(!showPromptSettings)} className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${showPromptSettings ? 'bg-sakura-100 text-sakura-500' : 'bg-lavender-50 text-lavender-400 hover:bg-lavender-100'}`}>
                  <Settings size={16} />
                </button>
                {!showBotList && <button onClick={handleClearChat} className="w-8 h-8 rounded-full bg-lavender-50 flex items-center justify-center text-lavender-400 hover:bg-lavender-100 transition-colors">
                    <Trash2 size={16} />
                  </button>}
              </>}
          </div>
        </div>

        <div className="max-w-lg mx-auto">
          {/* Bot list view */}
          {showBotList ? <div className="px-4 py-4 space-y-3">
              {AI_BOTS.map((bot, index) => {
            const botAffinity = affinity[bot.id] || 0;
            const lastMsgs = getMessages(bot.id);
            const lastMsg = lastMsgs.length > 0 ? lastMsgs[lastMsgs.length - 1] : null;
            const level = botAffinity >= 80 ? '心心相印' : botAffinity >= 50 ? '惺惺相惜' : botAffinity >= 20 ? '初识芳容' : '萍水相逢';
            return <button key={bot.id} onClick={() => selectBot(bot)} className="w-full bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-sakura-100/50 shadow-sm hover:shadow-md hover:border-sakura-200 transition-all text-left animate-slide-up" style={{
              animationDelay: `${index * 0.08}s`
            }}>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sakura-200 to-sakura-300 flex items-center justify-center text-xl">
                        {bot.avatarEmoji}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-serif-sc font-bold text-sakura-800">{bot.name}</span>
                          <span className="text-[10px] text-sakura-400 bg-sakura-50 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                            <Sparkles size={8} /> AI
                          </span>
                        </div>
                        <p className="text-xs font-wenkai text-lavender-400 truncate">{bot.personality}</p>
                        {lastMsg && <p className="text-[10px] font-wenkai text-lavender-300 mt-1 truncate">
                            {lastMsg.type === 'ai' ? bot.name + ': ' : '你: '}{lastMsg.content}
                          </p>}
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1">
                          <Heart size={12} className={botAffinity >= 80 ? 'text-sakura-500' : 'text-lavender-300'} fill={botAffinity >= 80 ? 'currentColor' : 'none'} />
                          <span className="text-xs font-wenkai text-lavender-400">{botAffinity}</span>
                        </div>
                        <span className="text-[10px] font-wenkai text-lavender-300">{level}</span>
                      </div>
                    </div>
                  </button>;
          })}
            </div> : <>
              {/* Prompt settings panel */}
              {showPromptSettings && <div className="px-4 py-3 animate-slide-up">
                  <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-sakura-100/50">
                    <h4 className="font-serif-sc text-sm font-bold text-sakura-800 mb-2">
                      🎭 自定义 {activeBot?.name} 的提示词
                    </h4>
                    <p className="text-[10px] font-wenkai text-lavender-400 mb-3">
                      自定义AI的性格和行为，让她更懂你~
                    </p>
                    <textarea value={customPrompts[activeBot?.id] || activeBot?.systemPrompt || ''} onChange={e => {
                const updated = {
                  ...customPrompts,
                  [activeBot?.id]: e.target.value
                };
                setCustomPrompts(updated);
              }} rows={4} className="w-full resize-none rounded-xl border border-sakura-100 bg-white/60 p-3 font-wenkai text-xs text-sakura-800 placeholder-lavender-300 focus:border-sakura-300 focus:outline-none" placeholder="输入自定义提示词..." />
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={() => savePrompt(activeBot?.id, customPrompts[activeBot?.id] || '')} className="text-xs font-wenkai text-white bg-sakura-300 px-4 py-1.5 rounded-full hover:bg-sakura-400 transition-colors">
                        保存提示词
                      </button>
                      <button onClick={() => {
                  const updated = {
                    ...customPrompts
                  };
                  delete updated[activeBot?.id];
                  setCustomPrompts(updated);
                  saveCustomPrompt(activeBot?.id, '');
                  toast({
                    title: '已重置为默认提示词'
                  });
                }} className="text-xs font-wenkai text-lavender-400 bg-lavender-50 px-3 py-1.5 rounded-full hover:bg-lavender-100 transition-colors">
                        重置默认
                      </button>
                    </div>
                  </div>
                </div>}

              {/* Affinity bar */}
              <div className="px-4 py-2">
                <AffinityBar affinity={currentAffinity} name={activeBot?.name || ''} avatarEmoji={activeBot?.avatarEmoji || '✿'} />
              </div>

              {/* Messages */}
              <div className="px-4 py-2 space-y-3 min-h-[50vh]">
                {messages.map(msg => <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : msg.type === 'system' ? 'justify-center' : 'justify-start'} animate-fade-in`}>
                    {msg.type === 'system' ? <div className="text-[10px] font-wenkai text-lavender-300 bg-lavender-50/50 px-3 py-1 rounded-full">
                        {msg.content}
                      </div> : <div className={`flex items-end gap-2 max-w-[80%] ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
                        {msg.type === 'ai' && <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sakura-200 to-sakura-300 flex items-center justify-center text-sm flex-shrink-0">
                            {activeBot?.avatarEmoji}
                          </div>}
                        <div>
                          <div className={`rounded-2xl px-4 py-2.5 font-wenkai text-sm leading-relaxed ${msg.type === 'user' ? 'bg-gradient-to-br from-sakura-300 to-sakura-400 text-white rounded-br-md' : 'bg-lavender-50 text-sakura-800 rounded-bl-md'}`}>
                            {msg.content}
                          </div>
                          <div className={`text-[10px] font-wenkai text-lavender-300 mt-1 ${msg.type === 'user' ? 'text-right' : 'text-left'}`}>
                            {msg.time}
                          </div>
                        </div>
                      </div>}
                  </div>)}

                {/* AI typing indicator */}
                {aiTyping && <div className="flex items-end gap-2 animate-fade-in">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sakura-200 to-sakura-300 flex items-center justify-center text-sm flex-shrink-0">
                      {activeBot?.avatarEmoji}
                    </div>
                    <div className="bg-lavender-50 rounded-2xl rounded-bl-md px-4 py-3">
                      <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 bg-sakura-300 rounded-full animate-bounce" style={{
                    animationDelay: '0ms'
                  }} />
                        <div className="w-1.5 h-1.5 bg-sakura-300 rounded-full animate-bounce" style={{
                    animationDelay: '150ms'
                  }} />
                        <div className="w-1.5 h-1.5 bg-sakura-300 rounded-full animate-bounce" style={{
                    animationDelay: '300ms'
                  }} />
                      </div>
                    </div>
                  </div>}
                <div ref={messagesEndRef} />
              </div>

              {/* Quick replies */}
              {messages.length <= 3 && !aiTyping && <div className="px-4 py-2 flex flex-wrap gap-2">
                  {QUICK_REPLIES.map((reply, i) => <button key={i} onClick={() => setInputText(reply)} className="text-xs font-wenkai text-sakura-500 bg-sakura-50 px-3 py-1.5 rounded-full border border-sakura-100 hover:bg-sakura-100 transition-colors">
                      {reply}
                    </button>)}
                </div>}
            </>}
        </div>
      </div>

      {/* Chat input */}
      {!showBotList && <div className="fixed bottom-16 left-0 right-0 z-30 bg-white/80 backdrop-blur-xl border-t border-sakura-100/50 pb-[env(safe-area-inset-bottom)]">
          <div className="max-w-lg mx-auto px-4 py-3">
            <div className="flex items-end gap-2">
              <button className="w-9 h-9 rounded-full bg-lavender-50 flex items-center justify-center text-lavender-400 flex-shrink-0">
                <Smile size={18} />
              </button>
              <div className="flex-1 relative">
                <input value={inputText} onChange={e => setInputText(e.target.value)} onKeyDown={handleKeyDown} placeholder={`和 ${activeBot?.name || 'AI'} 说点什么...`} className="w-full px-4 py-2.5 rounded-full bg-white/80 border border-sakura-100 font-wenkai text-sm text-sakura-800 placeholder-lavender-300 focus:border-sakura-300 focus:outline-none" />
              </div>
              <button onClick={sendMessage} disabled={!inputText.trim()} className={`w-9 h-9 rounded-full flex items-center justify-center text-white flex-shrink-0 transition-all ${inputText.trim() ? 'bg-gradient-to-br from-sakura-300 to-sakura-400 shadow-md active:scale-95' : 'bg-lavender-100 text-lavender-300'}`}>
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>}

      <TabBar activeTab="chat" onTabChange={handleTabChange} />
    </div>;
}