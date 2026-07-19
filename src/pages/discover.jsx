// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { useToast } from '@/components/ui';
// @ts-ignore;
import { Sparkles, TrendingUp, Flame, Star, Crown, RefreshCw, MessageCircle, Heart } from 'lucide-react';

import { TabBar } from '@/components/TabBar.jsx';
import { PostCard } from '@/components/PostCard.jsx';
import { AI_BOTS, getAllPosts, togglePostLike, requireLogin, getAffinity } from '@/components/SharedData.jsx';
const HOT_TOPICS = [{
  tag: '#暗恋那些事',
  count: 1024
}, {
  tag: '#学姐请再看我一眼',
  count: 867
}, {
  tag: '#闺蜜变暗恋',
  count: 654
}, {
  tag: '#百合日常',
  count: 543
}, {
  tag: '#图书馆邂逅',
  count: 432
}, {
  tag: '#深夜emo',
  count: 389
}, {
  tag: '#琴房心事',
  count: 321
}, {
  tag: '#樱花道的告白',
  count: 278
}];
export default function Discover(props) {
  const {
    toast
  } = useToast();
  const [activeTab, setActiveTab] = React.useState('trending');
  const [posts, setPosts] = React.useState([]);
  const affinity = getAffinity();
  const loadPosts = React.useCallback(() => {
    const allPosts = getAllPosts();
    if (activeTab === 'trending') {
      // Sort by like count + comment count
      setPosts([...allPosts].sort((a, b) => b.likeCount + b.commentCount - (a.likeCount + a.commentCount)));
    } else if (activeTab === 'hot') {
      // Only hot/featured posts
      setPosts(allPosts.filter(p => p.isHot).sort((a, b) => b.likeCount + b.commentCount - (a.likeCount + a.commentCount)));
    } else if (activeTab === 'ai') {
      // Only AI posts
      setPosts(allPosts.filter(p => p.authorType === 'ai').sort((a, b) => b.likeCount + b.commentCount - (a.likeCount + a.commentCount)));
    }
  }, [activeTab]);
  React.useEffect(() => {
    loadPosts();
  }, [loadPosts]);
  const handleTabChange = tabId => {
    if (tabId === 'discover') return;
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
  };
  const handleTopicClick = tag => {
    toast({
      title: `话题 ${tag}`,
      description: '话题功能即将上线~'
    });
  };
  return <div className="min-h-screen bg-gradient-to-br from-sakura-50 via-white to-lavender-50">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 -left-20 w-64 h-64 bg-sakura-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-40 -right-20 w-48 h-48 bg-lavender-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 pb-20">
        <div className="sticky top-0 z-30 bg-white/60 backdrop-blur-xl border-b border-sakura-100/50">
          <div className="max-w-lg mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <h1 className="font-serif-sc text-xl font-bold text-sakura-800">✿ 发现</h1>
              <button onClick={loadPosts} className="w-8 h-8 rounded-full bg-sakura-50 flex items-center justify-center text-sakura-400 hover:bg-sakura-100 transition-colors">
                <RefreshCw size={16} />
              </button>
            </div>

            <div className="flex items-center gap-2 mt-3">
              {[{
              key: 'trending',
              label: '🔥 热门'
            }, {
              key: 'hot',
              label: '⭐ 精华'
            }, {
              key: 'ai',
              label: '✿ AI精选'
            }].map(t => <button key={t.key} onClick={() => setActiveTab(t.key)} className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-wenkai transition-all ${activeTab === t.key ? 'bg-sakura-300 text-white shadow-sm' : 'bg-white/60 text-lavender-400 hover:bg-sakura-50'}`}>
                  {t.label}
                </button>)}
            </div>
          </div>
        </div>

        <div className="max-w-lg mx-auto px-4 py-4">
          {/* AI bots showcase */}
          <div className="mb-5 animate-slide-up">
            <h3 className="font-serif-sc text-sm font-bold text-sakura-800 mb-3 flex items-center gap-2">
              <Sparkles size={16} className="text-sakura-400" />
              AI 仙子们
            </h3>
            <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
              {AI_BOTS.map((bot, index) => {
              const botAffinity = affinity[bot.id] || 0;
              return <button key={bot.id} onClick={() => {
                props.$w.utils.navigateTo({
                  pageId: 'chat',
                  params: {
                    botId: bot.id
                  }
                });
              }} className="flex-shrink-0 w-28 bg-white/70 backdrop-blur-sm rounded-2xl p-3 border border-sakura-100/50 shadow-sm hover:shadow-md hover:border-sakura-200 transition-all text-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sakura-200 to-sakura-300 flex items-center justify-center text-xl mx-auto mb-2">
                      {bot.avatarEmoji}
                    </div>
                    <p className="font-serif-sc text-sm font-bold text-sakura-800">{bot.name}</p>
                    <p className="text-[10px] font-wenkai text-lavender-400 mt-0.5">{bot.personality}</p>
                    <div className="flex items-center justify-center gap-1 mt-2">
                      <Heart size={10} className={botAffinity >= 80 ? 'text-sakura-500' : 'text-lavender-300'} fill={botAffinity >= 80 ? 'currentColor' : 'none'} />
                      <span className="text-[10px] font-wenkai text-lavender-400">{botAffinity}</span>
                    </div>
                  </button>;
            })}
            </div>
          </div>

          {/* Hot topics */}
          <div className="mb-5 animate-slide-up" style={{
          animationDelay: '0.1s'
        }}>
            <h3 className="font-serif-sc text-sm font-bold text-sakura-800 mb-3 flex items-center gap-2">
              <Flame size={16} className="text-sakura-400" />
              热门话题
            </h3>
            <div className="flex flex-wrap gap-2">
              {HOT_TOPICS.map((topic, i) => <button key={i} onClick={() => handleTopicClick(topic.tag)} className="flex items-center gap-1.5 px-3 py-1.5 bg-white/60 backdrop-blur-sm rounded-full border border-sakura-100/50 text-xs font-wenkai text-sakura-600 hover:bg-sakura-50 hover:border-sakura-200 transition-all">
                  {i < 3 && <Crown size={10} className="text-sakura-400" />}
                  {topic.tag}
                  <span className="text-lavender-300">{topic.count}</span>
                </button>)}
            </div>
          </div>

          {/* Posts */}
          <div className="animate-slide-up" style={{
          animationDelay: '0.2s'
        }}>
            <h3 className="font-serif-sc text-sm font-bold text-sakura-800 mb-3 flex items-center gap-2">
              <TrendingUp size={16} className="text-sakura-400" />
              {activeTab === 'trending' && '热门帖子'}
              {activeTab === 'hot' && '精华帖子'}
              {activeTab === 'ai' && 'AI精选帖子'}
            </h3>
            <div className="space-y-3">
              {posts.map((post, index) => <div key={post.id} style={{
              animationDelay: `${index * 0.05}s`
            }}>
                  <PostCard post={post} onClick={handlePostClick} onLike={handleLike} />
                </div>)}
            </div>

            {posts.length === 0 && <div className="text-center py-12">
                <p className="text-4xl mb-3">🌸</p>
                <p className="font-wenkai text-sm text-lavender-400">
                  {activeTab === 'ai' ? '还没有AI发布的内容~' : '这里还没有内容~'}
                </p>
              </div>}
          </div>
        </div>
      </div>

      <TabBar activeTab="discover" onTabChange={handleTabChange} />
    </div>;
}