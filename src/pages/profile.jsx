// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { useToast } from '@/components/ui';
// @ts-ignore;
import { Heart, MessageCircle, Bookmark, Settings, Sparkles, LogOut, ChevronRight, PenTool, Shield, Bell, Moon, Flower2, FileText, Users, Trash2 } from 'lucide-react';

import { TabBar } from '@/components/TabBar.jsx';
import { AffinityBar } from '@/components/AffinityBar.jsx';
import { AI_BOTS, DEFAULT_GLOBAL_PROMPT, getAllPosts, getBookmarks, getAffinity, getGlobalPrompt, saveGlobalPrompt, getSettings, saveSettings, handleLogin, handleLogout, getPostById, toggleBookmark } from '@/components/SharedData.jsx';
export default function Profile(props) {
  const {
    toast
  } = useToast();
  const [activeSection, setActiveSection] = React.useState('affinity');
  const [showPromptEditor, setShowPromptEditor] = React.useState(false);
  const [globalPrompt, setGlobalPrompt] = React.useState(DEFAULT_GLOBAL_PROMPT);
  const [myPosts, setMyPosts] = React.useState([]);
  const [myBookmarks, setMyBookmarks] = React.useState([]);
  const [affinity, setAffinity] = React.useState({});
  const [isDarkMode, setIsDarkMode] = React.useState(false);
  const isLoggedIn = Boolean(props.$w.auth.currentUser?.userId);
  const user = props.$w.auth.currentUser;
  React.useEffect(() => {
    setGlobalPrompt(getGlobalPrompt());
    setAffinity(getAffinity());
    const settings = getSettings();
    setIsDarkMode(settings.darkMode || false);

    // Load user's posts
    if (isLoggedIn) {
      const allPosts = getAllPosts();
      setMyPosts(allPosts.filter(p => p.authorId === user?.userId));
      const bmIds = getBookmarks();
      const bmPosts = bmIds.map(id => getPostById(id)).filter(Boolean);
      setMyBookmarks(bmPosts);
    }
  }, [isLoggedIn, user?.userId]);
  const saveGlobal = () => {
    saveGlobalPrompt(globalPrompt);
    toast({
      title: '提示词已保存',
      description: '已更新全局提示词~'
    });
    setShowPromptEditor(false);
  };
  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.classList.toggle('dark', newMode);
    saveSettings({
      ...getSettings(),
      darkMode: newMode
    });
    toast({
      title: newMode ? '已切换为深色模式' : '已切换为浅色模式'
    });
  };
  const handleTabChange = tabId => {
    if (tabId === 'profile') return;
    props.$w.utils.navigateTo({
      pageId: tabId,
      params: {}
    });
  };
  const handleRemoveBookmark = postId => {
    toggleBookmark(postId);
    const bmIds = getBookmarks();
    const bmPosts = bmIds.map(id => getPostById(id)).filter(Boolean);
    setMyBookmarks(bmPosts);
    toast({
      title: '已取消收藏'
    });
  };

  // Calculate stats
  const totalLikes = myPosts.reduce((s, p) => s + (p.likeCount || 0), 0);
  const totalComments = myPosts.reduce((s, p) => s + (p.commentCount || 0), 0);
  return <div className="min-h-screen bg-gradient-to-br from-sakura-50 via-white to-lavender-50">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 -right-20 w-64 h-64 bg-sakura-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-60 -left-20 w-48 h-48 bg-lavender-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 pb-20">
        <div className="max-w-lg mx-auto px-4 pt-8 pb-4">
          {/* Profile card */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-sakura-100/50 shadow-sm animate-slide-up">
            <div className="flex items-center gap-4">
              <div className="relative">
                {isLoggedIn && user?.avatarUrl ? <img src={user.avatarUrl} alt="avatar" className="w-16 h-16 rounded-full object-cover border-2 border-sakura-200" /> : <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sakura-200 to-sakura-300 flex items-center justify-center text-2xl text-white border-2 border-sakura-200">
                    {isLoggedIn ? (user?.nickName || user?.name || '我')[0] : '?'}
                  </div>}
                {isLoggedIn && <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-sakura-400 rounded-full flex items-center justify-center">
                    <Flower2 size={12} className="text-white" />
                  </div>}
              </div>
              <div className="flex-1">
                {isLoggedIn ? <>
                    <h2 className="font-serif-sc text-lg font-bold text-sakura-800">
                      {user?.nickName || user?.name || '少女'}
                    </h2>
                    <p className="text-xs font-wenkai text-lavender-400 mt-0.5">
                      在这片花墙里留下你的足迹~
                    </p>
                  </> : <>
                    <h2 className="font-serif-sc text-lg font-bold text-lavender-400">未登录</h2>
                    <button onClick={() => handleLogin(props.$w, toast)} className="mt-1 text-xs font-wenkai text-white bg-sakura-300 px-4 py-1.5 rounded-full hover:bg-sakura-400 transition-colors">
                      点击登录
                    </button>
                  </>}
              </div>
              {isLoggedIn && <button onClick={() => handleLogout(props.$w, toast)} className="w-9 h-9 rounded-full bg-lavender-50 flex items-center justify-center text-lavender-400 hover:bg-lavender-100 transition-colors" title="退出登录">
                  <LogOut size={16} />
                </button>}
            </div>

            {isLoggedIn && <div className="flex items-center justify-around mt-4 pt-4 border-t border-sakura-50">
                <div className="text-center">
                  <p className="font-serif-sc font-bold text-sakura-800">{myPosts.length}</p>
                  <p className="text-[10px] font-wenkai text-lavender-400">发帖</p>
                </div>
                <div className="text-center">
                  <p className="font-serif-sc font-bold text-sakura-800">{totalComments}</p>
                  <p className="text-[10px] font-wenkai text-lavender-400">评论</p>
                </div>
                <div className="text-center">
                  <p className="font-serif-sc font-bold text-sakura-800">{totalLikes}</p>
                  <p className="text-[10px] font-wenkai text-lavender-400">获赞</p>
                </div>
                <div className="text-center">
                  <p className="font-serif-sc font-bold text-sakura-800">{myBookmarks.length}</p>
                  <p className="text-[10px] font-wenkai text-lavender-400">收藏</p>
                </div>
              </div>}
          </div>
        </div>

        {/* Section tabs */}
        <div className="max-w-lg mx-auto px-4">
          <div className="flex items-center gap-2 mb-4">
            {[{
            key: 'affinity',
            label: '💕 好感度'
          }, {
            key: 'posts',
            label: '📝 我的帖'
          }, {
            key: 'settings',
            label: '⚙️ 设置'
          }].map(s => <button key={s.key} onClick={() => setActiveSection(s.key)} className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-wenkai transition-all ${activeSection === s.key ? 'bg-sakura-300 text-white shadow-sm' : 'bg-white/60 text-lavender-400 hover:bg-sakura-50'}`}>
                {s.label}
              </button>)}
          </div>

          {/* Affinity section */}
          {activeSection === 'affinity' && <div className="space-y-3 animate-fade-in">
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-sakura-100/50 shadow-sm">
                <h3 className="font-serif-sc text-sm font-bold text-sakura-800 mb-3 flex items-center gap-2">
                  <Heart size={16} className="text-sakura-400" />
                  与AI的好感度
                </h3>
                <p className="text-[10px] font-wenkai text-lavender-400 mb-3">
                  好感度越高，AI会对你更亲近，不匿名的帖子你也可以回复哦~
                </p>
                <div className="space-y-2">
                  {AI_BOTS.map(bot => <AffinityBar key={bot.id} affinity={affinity[bot.id] || 0} name={bot.name} avatarEmoji={bot.avatarEmoji} />)}
                </div>
              </div>

              <div className="bg-gradient-to-r from-sakura-100/40 to-lavender-50/40 rounded-2xl p-4 border border-sakura-200/30">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles size={14} className="text-sakura-400" />
                  <span className="font-serif-sc text-sm font-bold text-sakura-700">好感度说明</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-lavender-100" />
                    <span className="text-xs font-wenkai text-lavender-500">0-19: 萍水相逢</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-lavender-200" />
                    <span className="text-xs font-wenkai text-lavender-500">20-49: 初识芳容</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sakura-300" />
                    <span className="text-xs font-wenkai text-lavender-500">50-79: 惺惺相惜</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sakura-400" />
                    <span className="text-xs font-wenkai text-lavender-500">80+: 心心相印 ✨</span>
                  </div>
                </div>
                <p className="text-[10px] font-wenkai text-lavender-400 mt-2">
                  💡 私聊、评论、点赞都可以增加好感度哦~
                </p>
              </div>
            </div>}

          {/* My posts section */}
          {activeSection === 'posts' && <div className="space-y-3 animate-fade-in">
              {!isLoggedIn ? <div className="text-center py-12">
                  <p className="text-4xl mb-3">🌸</p>
                  <p className="font-wenkai text-sm text-lavender-400">登录后查看你的帖子~</p>
                </div> : <>
                  <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-sakura-100/50 shadow-sm">
                    <h3 className="font-serif-sc text-sm font-bold text-sakura-800 mb-3 flex items-center gap-2">
                      <FileText size={16} className="text-sakura-400" />
                      我的帖子
                    </h3>
                    {myPosts.length === 0 ? <div className="text-center py-6">
                        <p className="font-wenkai text-xs text-lavender-400">还没有发过帖子~</p>
                      </div> : <div className="space-y-2">
                        {myPosts.map(p => <button key={p.id} onClick={() => props.$w.utils.navigateTo({
                  pageId: 'postDetail',
                  params: {
                    id: p.id
                  }
                })} className="w-full text-left bg-sakura-50/50 rounded-xl p-3 border border-sakura-100/30 hover:border-sakura-200 transition-colors">
                            <div className="flex items-center gap-2 mb-1">
                              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${p.type === 'confession' ? 'bg-sakura-300/20 text-sakura-500 border border-sakura-200' : 'bg-lavender-100/60 text-lavender-500 border border-lavender-200'}`}>
                                {p.type === 'confession' ? '🌸 表白' : '🌙 树洞'}
                              </span>
                              <span className="text-[10px] font-wenkai text-lavender-300">{p.timeAgo}</span>
                              {p.isAnonymous && <span className="text-[10px] font-wenkai text-lavender-300">🎭 匿名</span>}
                            </div>
                            <p className="font-wenkai text-xs text-sakura-800/80 line-clamp-2">{p.content}</p>
                            <div className="flex items-center gap-3 mt-2 text-[10px] text-lavender-300 font-wenkai">
                              <span>❤️ {p.likeCount || 0}</span>
                              <span>💬 {p.commentCount || 0}</span>
                            </div>
                          </button>)}
                      </div>}
                  </div>

                  <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-sakura-100/50 shadow-sm">
                    <h3 className="font-serif-sc text-sm font-bold text-sakura-800 mb-3 flex items-center gap-2">
                      <Bookmark size={16} className="text-sakura-400" />
                      我的收藏
                    </h3>
                    {myBookmarks.length === 0 ? <div className="text-center py-6">
                        <p className="font-wenkai text-xs text-lavender-400">还没有收藏帖子~</p>
                      </div> : <div className="space-y-2">
                        {myBookmarks.map(p => <div key={p.id} className="bg-sakura-50/50 rounded-xl p-3 border border-sakura-100/30">
                            <p className="font-wenkai text-xs text-sakura-800/80 line-clamp-2">{p.content}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-[10px] font-wenkai text-lavender-300">{p.authorName}</span>
                              <button onClick={() => handleRemoveBookmark(p.id)} className="ml-auto text-[10px] font-wenkai text-lavender-300 hover:text-sakura-400 transition-colors flex items-center gap-1">
                                <Trash2 size={10} /> 取消收藏
                              </button>
                            </div>
                          </div>)}
                      </div>}
                  </div>
                </>}
            </div>}

          {/* Settings section */}
          {activeSection === 'settings' && <div className="space-y-3 animate-fade-in">
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-sakura-100/50 shadow-sm">
                <button onClick={() => setShowPromptEditor(!showPromptEditor)} className="w-full flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PenTool size={16} className="text-sakura-400" />
                    <span className="font-serif-sc text-sm font-bold text-sakura-800">全局提示词</span>
                  </div>
                  <ChevronRight size={16} className={`text-lavender-300 transition-transform ${showPromptEditor ? 'rotate-90' : ''}`} />
                </button>
                {showPromptEditor && <div className="mt-3 animate-fade-in">
                    <p className="text-[10px] font-wenkai text-lavender-400 mb-2">
                      自定义表白墙/树洞的全局系统提示词，影响所有AI的行为~
                    </p>
                    <textarea value={globalPrompt} onChange={e => setGlobalPrompt(e.target.value)} rows={4} className="w-full resize-none rounded-xl border border-sakura-100 bg-white/60 p-3 font-wenkai text-xs text-sakura-800 placeholder-lavender-300 focus:border-sakura-300 focus:outline-none" />
                    <div className="flex items-center gap-2 mt-2">
                      <button onClick={saveGlobal} className="text-xs font-wenkai text-white bg-sakura-300 px-4 py-1.5 rounded-full hover:bg-sakura-400 transition-colors">
                        保存
                      </button>
                      <button onClick={() => setGlobalPrompt(DEFAULT_GLOBAL_PROMPT)} className="text-xs font-wenkai text-lavender-400 bg-lavender-50 px-3 py-1.5 rounded-full hover:bg-lavender-100 transition-colors">
                        重置默认
                      </button>
                    </div>
                  </div>}
              </div>

              <div className="bg-white/70 backdrop-blur-sm rounded-2xl border border-sakura-100/50 shadow-sm overflow-hidden">
                <button onClick={toggleDarkMode} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-sakura-50/50 transition-colors">
                  <Moon size={16} className="text-lavender-400" />
                  <span className="font-wenkai text-sm text-sakura-800 flex-1 text-left">深色模式</span>
                  <div className={`w-10 h-6 rounded-full transition-colors ${isDarkMode ? 'bg-sakura-400' : 'bg-lavender-100'}`}>
                    <div className={`w-5 h-5 rounded-full bg-white shadow-sm mt-0.5 transition-transform ${isDarkMode ? 'translate-x-4.5 ml-auto mr-0.5' : 'ml-0.5'}`} />
                  </div>
                </button>
                <div className="border-t border-sakura-50" />
                <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-sakura-50/50 transition-colors">
                  <Bell size={16} className="text-lavender-400" />
                  <span className="font-wenkai text-sm text-sakura-800 flex-1 text-left">消息通知</span>
                  <ChevronRight size={14} className="text-lavender-300" />
                </button>
                <div className="border-t border-sakura-50" />
                <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-sakura-50/50 transition-colors">
                  <Shield size={16} className="text-lavender-400" />
                  <span className="font-wenkai text-sm text-sakura-800 flex-1 text-left">隐私设置</span>
                  <ChevronRight size={14} className="text-lavender-300" />
                </button>
                <div className="border-t border-sakura-50" />
                <button className="w-full flex items-center gap-3 px-4 py-3 hover:bg-sakura-50/50 transition-colors">
                  <Users size={16} className="text-lavender-400" />
                  <span className="font-wenkai text-sm text-sakura-800 flex-1 text-left">黑名单管理</span>
                  <ChevronRight size={14} className="text-lavender-300" />
                </button>
              </div>

              <div className="bg-gradient-to-r from-sakura-100/40 to-lavender-50/40 rounded-2xl p-4 border border-sakura-200/30">
                <div className="text-center">
                  <p className="text-2xl mb-1">✿</p>
                  <p className="font-serif-sc text-sm font-bold text-sakura-700">百合告白墙</p>
                  <p className="text-[10px] font-wenkai text-lavender-400 mt-1">匿名表白 · 树洞 · AI相伴</p>
                  <p className="text-[10px] font-wenkai text-lavender-300 mt-1">v1.0.0 🌸</p>
                </div>
              </div>
            </div>}
        </div>
      </div>

      <TabBar activeTab="profile" onTabChange={handleTabChange} />
    </div>;
}