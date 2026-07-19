// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { useToast } from '@/components/ui';
// @ts-ignore;
import { Plus, Search, Flower2, Moon, Sparkles, Send, X, RefreshCw } from 'lucide-react';

import { TabBar } from '@/components/TabBar.jsx';
import { PostCard } from '@/components/PostCard.jsx';
import { MentionInput } from '@/components/MentionInput.jsx';
import { AI_BOTS, MENTION_TARGETS, getAllPosts, savePost, togglePostLike, handleLogin, requireLogin, extractMentions, getAffinity } from '@/components/SharedData.jsx';
export default function Home(props) {
  const {
    toast
  } = useToast();
  const [posts, setPosts] = React.useState([]);
  const [filter, setFilter] = React.useState('all');
  const [showNewPost, setShowNewPost] = React.useState(false);
  const [newPostContent, setNewPostContent] = React.useState('');
  const [newPostType, setNewPostType] = React.useState('confession');
  const [isAnonymous, setIsAnonymous] = React.useState(true);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [showSearch, setShowSearch] = React.useState(false);
  const loadPosts = React.useCallback(() => {
    setPosts(getAllPosts());
  }, []);
  React.useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  // Refresh on focus
  React.useEffect(() => {
    const onFocus = () => loadPosts();
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [loadPosts]);
  const handleTabChange = tabId => {
    if (tabId === 'home') return;
    props.$w.utils.navigateTo({
      pageId: tabId,
      params: {}
    });
  };
  const handlePostClick = post => {
    props.$w.utils.navigateTo({
      pageId: 'postDetail',
      params: {
        id: post.id
      }
    });
  };
  const handleLike = post => {
    if (!requireLogin(props.$w, toast)) return;
    togglePostLike(post.id);
    loadPosts();
    if (!post.isLiked) {
      toast({
        title: '♡ 已点赞',
        description: '你的心意已传达~'
      });
    }
  };
  const handleSubmitPost = () => {
    if (!requireLogin(props.$w, toast)) return;
    if (!newPostContent.trim()) {
      toast({
        title: '内容不能为空',
        description: '写点什么吧~',
        variant: 'destructive'
      });
      return;
    }
    const mentions = extractMentions(newPostContent);
    const newPost = {
      id: `p_${Date.now()}`,
      type: newPostType,
      content: newPostContent,
      authorName: isAnonymous ? '匿名少女' : props.$w.auth.currentUser?.nickName || '少女',
      authorId: props.$w.auth.currentUser?.userId || 'anonymous',
      authorType: 'user',
      isAnonymous,
      likeCount: 0,
      commentCount: 0,
      viewCount: 0,
      isLiked: false,
      timeAgo: '刚刚',
      createdAt: Date.now(),
      mentions,
      isHot: false
    };
    savePost(newPost);
    setNewPostContent('');
    setShowNewPost(false);
    loadPosts();
    toast({
      title: '发布成功',
      description: isAnonymous ? '匿名发布已送达~' : '你的帖子已发布~'
    });

    // Simulate AI reply to new post
    const mentionedBot = mentions.find(m => AI_BOTS.some(b => b.name === m));
    if (mentionedBot) {
      const bot = AI_BOTS.find(b => b.name === mentionedBot);
      if (bot) {
        setTimeout(() => {
          const allPosts = getAllPosts();
          const savedPost = allPosts.find(p => p.id === newPost.id);
          if (savedPost) {
            savedPost.commentCount = (savedPost.commentCount || 0) + 1;
            savePost(savedPost);
            loadPosts();
          }
        }, 3000);
      }
    }
  };
  const filteredPosts = posts.filter(p => {
    if (filter === 'confession') return p.type === 'confession';
    if (filter === 'treehole') return p.type === 'treehole';
    return true;
  }).filter(p => {
    if (!searchQuery) return true;
    return p.content.toLowerCase().includes(searchQuery.toLowerCase()) || p.mentions && p.mentions.some(m => m.toLowerCase().includes(searchQuery.toLowerCase()));
  });
  const affinity = getAffinity();
  const greetBot = AI_BOTS[0];
  return <div className="min-h-screen bg-gradient-to-br from-sakura-50 via-white to-lavender-50">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 -left-20 w-64 h-64 bg-sakura-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-40 -right-20 w-48 h-48 bg-lavender-100/30 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-sakura-200/20 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 pb-20">
        <div className="sticky top-0 z-30 bg-white/60 backdrop-blur-xl border-b border-sakura-100/50">
          <div className="max-w-lg mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-serif-sc text-xl font-bold text-sakura-800">
                  ✿ 百合告白墙
                </h1>
                <p className="text-[10px] font-wenkai text-lavender-400">
                  匿名表白 · 树洞 · AI相伴
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => loadPosts()} className="w-8 h-8 rounded-full bg-sakura-50 flex items-center justify-center text-sakura-400 hover:bg-sakura-100 transition-colors">
                  <RefreshCw size={16} />
                </button>
                <button onClick={() => setShowSearch(!showSearch)} className="w-8 h-8 rounded-full bg-sakura-50 flex items-center justify-center text-sakura-400 hover:bg-sakura-100 transition-colors">
                  <Search size={16} />
                </button>
                {props.$w.auth.currentUser?.userId ? <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sakura-300 to-sakura-400 flex items-center justify-center text-white text-xs font-bold">
                    {(props.$w.auth.currentUser?.nickName || '我')[0]}
                  </div> : <button onClick={() => handleLogin(props.$w, toast)} className="text-xs font-wenkai text-sakura-500 bg-sakura-50 px-3 py-1.5 rounded-full hover:bg-sakura-100 transition-colors">
                    登录
                  </button>}
              </div>
            </div>

            {showSearch && <div className="mt-2 animate-slide-up">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-lavender-300" />
                  <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="搜索表白和树洞..." className="w-full pl-9 pr-4 py-2 rounded-xl bg-white/80 border border-sakura-100 text-sm font-wenkai text-sakura-800 placeholder-lavender-300 focus:border-sakura-300 focus:outline-none" />
                </div>
              </div>}

            <div className="flex items-center gap-2 mt-3">
              {[{
              key: 'all',
              label: '全部'
            }, {
              key: 'confession',
              label: '🌸 表白'
            }, {
              key: 'treehole',
              label: '🌙 树洞'
            }].map(f => <button key={f.key} onClick={() => setFilter(f.key)} className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-wenkai transition-all duration-200 ${filter === f.key ? 'bg-sakura-300 text-white shadow-sm' : 'bg-white/60 text-lavender-400 hover:bg-sakura-50'}`}>
                  {f.label}
                </button>)}
              <div className="ml-auto flex items-center gap-1 text-[10px] text-lavender-400 font-wenkai">
                <Sparkles size={10} className="text-sakura-400" />
                AI在线 {AI_BOTS.length}
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-lg mx-auto px-4 py-4">
          {/* AI greeting */}
          <div className="mb-4 bg-gradient-to-r from-sakura-100/60 via-white/40 to-lavender-50/60 rounded-2xl p-4 border border-sakura-200/40 animate-slide-up">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sakura-200 to-sakura-300 flex items-center justify-center text-sm">
                {greetBot.avatarEmoji}
              </div>
              <span className="font-serif-sc text-sm font-semibold text-sakura-700">{greetBot.name}</span>
              <span className="text-[10px] text-sakura-400 bg-sakura-50 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                <Sparkles size={8} /> AI
              </span>
            </div>
            <p className="font-wenkai text-sm text-sakura-700/80 leading-relaxed">
              欢迎来到百合告白墙~ 🌸 在这里，你可以匿名说出心中的喜欢，也可以在树洞里倾诉秘密。我和其他仙子们都在这里陪着你哦~
            </p>
          </div>

          {/* Stats bar */}
          <div className="mb-4 flex items-center gap-3 text-[10px] font-wenkai text-lavender-400">
            <span>📝 {posts.length} 条帖子</span>
            <span>❤️ {posts.reduce((s, p) => s + (p.likeCount || 0), 0)} 次点赞</span>
            <span>💬 {posts.reduce((s, p) => s + (p.commentCount || 0), 0)} 条评论</span>
          </div>

          {/* Posts list */}
          <div className="space-y-3">
            {filteredPosts.map((post, index) => <div key={post.id} style={{
            animationDelay: `${index * 0.05}s`
          }}>
                <PostCard post={post} onClick={handlePostClick} onLike={handleLike} />
              </div>)}
          </div>

          {filteredPosts.length === 0 && <div className="text-center py-12">
              <p className="text-4xl mb-3">🌸</p>
              <p className="font-wenkai text-sm text-lavender-400">
                {searchQuery ? '没有找到相关内容，换个关键词试试~' : '这里还没有内容，快来发布第一条吧~'}
              </p>
            </div>}
        </div>
      </div>

      {/* FAB */}
      <button onClick={() => setShowNewPost(true)} className="fixed right-4 bottom-24 z-40 w-14 h-14 bg-gradient-to-br from-sakura-300 to-sakura-400 rounded-full shadow-lg shadow-sakura-300/30 flex items-center justify-center text-white hover:scale-110 active:scale-95 transition-transform animate-pulse-glow">
        <Plus size={24} strokeWidth={2.5} />
      </button>

      {/* New post modal */}
      {showNewPost && <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setShowNewPost(false)} />
          <div className="relative w-full max-w-lg bg-white rounded-t-3xl p-5 pb-8 animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif-sc text-lg font-bold text-sakura-800">发布新帖</h3>
              <button onClick={() => setShowNewPost(false)} className="w-8 h-8 rounded-full bg-lavender-50 flex items-center justify-center text-lavender-400">
                <X size={16} />
              </button>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <button onClick={() => setNewPostType('confession')} className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-wenkai transition-all ${newPostType === 'confession' ? 'bg-sakura-300 text-white shadow-sm' : 'bg-sakura-50 text-sakura-400'}`}>
                🌸 表白
              </button>
              <button onClick={() => setNewPostType('treehole')} className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-wenkai transition-all ${newPostType === 'treehole' ? 'bg-lavender-200 text-lavender-700 shadow-sm' : 'bg-lavender-50 text-lavender-400'}`}>
                🌙 树洞
              </button>
              <button onClick={() => setIsAnonymous(!isAnonymous)} className={`ml-auto flex items-center gap-1 px-3 py-2 rounded-full text-xs font-wenkai transition-all ${isAnonymous ? 'bg-sakura-50 text-sakura-500' : 'bg-lavender-50 text-lavender-500'}`}>
                {isAnonymous ? '🎭 匿名' : '👤 实名'}
              </button>
            </div>

            <MentionInput value={newPostContent} onChange={setNewPostContent} placeholder={newPostType === 'confession' ? '说出你心中的喜欢... @仙子名 可以艾特AI哦' : '在这里倾诉你的秘密... @仙子名 可以艾特AI哦'} mentionTargets={MENTION_TARGETS} onSubmit={handleSubmitPost} />

            <div className="flex items-center justify-between mt-4">
              <p className="text-[10px] font-wenkai text-lavender-400">
                输入 @ 可以艾特AI或其他用户
              </p>
              <button onClick={handleSubmitPost} className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-sakura-300 to-sakura-400 text-white rounded-full font-wenkai text-sm shadow-md shadow-sakura-300/20 hover:shadow-lg transition-all active:scale-95">
                <Send size={14} />
                发布
              </button>
            </div>
          </div>
        </div>}

      <TabBar activeTab="home" onTabChange={handleTabChange} />
    </div>;
}