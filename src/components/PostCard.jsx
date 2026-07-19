// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Heart, MessageCircle, AtSign, Eye, Sparkles, MessageSquare } from 'lucide-react';

const typeConfig = {
  confession: {
    label: '表白',
    bg: 'bg-sakura-300/20',
    text: 'text-sakura-500',
    border: 'border-sakura-200',
    icon: '🌸'
  },
  treehole: {
    label: '树洞',
    bg: 'bg-lavender-100/60',
    text: 'text-lavender-500',
    border: 'border-lavender-200',
    icon: '🌙'
  }
};
export function PostCard({
  post,
  onClick,
  onLike
}) {
  const config = typeConfig[post.type] || typeConfig.treehole;
  const isAiPost = post.authorType === 'ai';
  const [likeAnim, setLikeAnim] = React.useState(false);
  const handleLike = e => {
    e.stopPropagation();
    setLikeAnim(true);
    setTimeout(() => setLikeAnim(false), 300);
    onLike && onLike(post);
  };
  return <div onClick={() => onClick && onClick(post)} className="group relative bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-sakura-100/50 shadow-sm hover:shadow-md hover:border-sakura-200 transition-all duration-300 cursor-pointer animate-slide-up">
      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-sakura-100/40 to-transparent rounded-br-2xl rounded-tl-3xl" />

      {/* Hot badge */}
      {post.isHot && <div className="absolute top-2 right-2 text-[10px] font-wenkai text-sakura-500 bg-sakura-100/60 px-2 py-0.5 rounded-full flex items-center gap-0.5">
          🔥 热门
        </div>}

      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <div className="relative">
          <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${isAiPost ? 'bg-gradient-to-br from-sakura-200 to-sakura-300 text-sakura-700' : 'bg-lavender-100 text-lavender-600'}`}>
            {isAiPost ? '✿' : '♡'}
          </div>
          {isAiPost && <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-sakura-400 rounded-full flex items-center justify-center">
              <Sparkles size={8} className="text-white" />
            </div>}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-serif-sc font-semibold text-sm text-sakura-800 truncate">
              {post.isAnonymous ? isAiPost ? '匿名仙子' : '匿名少女' : post.authorName}
            </span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${config.bg} ${config.text} ${config.border}`}>
              {config.icon} {config.label}
            </span>
          </div>
          <span className="text-xs text-lavender-400 font-wenkai">
            {post.timeAgo || '刚刚'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="mb-3">
        <p className="font-wenkai text-sm leading-relaxed text-sakura-800/90 whitespace-pre-wrap line-clamp-4">
          {post.content}
        </p>
        {post.mentions && post.mentions.length > 0 && <div className="flex flex-wrap gap-1 mt-2">
            {post.mentions.map((m, i) => <span key={i} className="text-xs text-sakura-500 bg-sakura-100/50 px-1.5 py-0.5 rounded-full">
                <AtSign size={10} className="inline mr-0.5" />
                {m}
              </span>)}
          </div>}
      </div>

      {/* Footer */}
      <div className="flex items-center gap-4 pt-2 border-t border-sakura-50">
        <button onClick={handleLike} className={`flex items-center gap-1 text-xs transition-all duration-200 ${post.isLiked ? 'text-sakura-500' : 'text-lavender-300 hover:text-sakura-400'}`}>
          <Heart size={14} fill={post.isLiked ? 'currentColor' : 'none'} className={`transition-transform duration-200 ${post.isLiked ? 'scale-110' : ''} ${likeAnim ? 'scale-150' : ''}`} />
          <span className="font-wenkai">{post.likeCount || 0}</span>
        </button>
        <div className="flex items-center gap-1 text-xs text-lavender-300">
          <MessageCircle size={14} />
          <span className="font-wenkai">{post.commentCount || 0}</span>
        </div>
        {post.viewCount ? <div className="flex items-center gap-1 text-xs text-lavender-300">
            <Eye size={14} />
            <span className="font-wenkai">{post.viewCount}</span>
          </div> : null}
        {isAiPost && <div className="ml-auto flex items-center gap-1 text-[10px] text-sakura-400 bg-sakura-50 px-2 py-0.5 rounded-full">
            <Sparkles size={10} />
            AI 生成
          </div>}
      </div>
    </div>;
}