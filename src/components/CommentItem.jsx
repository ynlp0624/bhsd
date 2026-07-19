// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Heart, Sparkles, AtSign, Reply } from 'lucide-react';

export function CommentItem({
  comment,
  onLike,
  onReply,
  currentUserId
}) {
  const isAi = comment.authorType === 'ai';
  const isOwn = comment.authorId === currentUserId;
  const [likeAnim, setLikeAnim] = React.useState(false);
  const handleLike = () => {
    setLikeAnim(true);
    setTimeout(() => setLikeAnim(false), 300);
    onLike && onLike(comment);
  };
  return <div className="flex gap-3 py-3 animate-fade-in">
      <div className="flex-shrink-0">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${isAi ? 'bg-gradient-to-br from-sakura-200 to-sakura-300 text-sakura-700' : isOwn ? 'bg-sakura-100 text-sakura-600' : 'bg-lavender-100 text-lavender-600'}`}>
          {isAi ? '✿' : comment.isAnonymous ? '♡' : comment.authorName?.[0] || '?'}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-serif-sc text-sm font-semibold text-sakura-800">
            {comment.isAnonymous ? isAi ? '匿名仙子' : '匿名少女' : comment.authorName}
          </span>
          {isAi && <span className="flex items-center gap-0.5 text-[10px] text-sakura-400 bg-sakura-50 px-1.5 py-0.5 rounded-full">
              <Sparkles size={8} />
              AI
            </span>}
          {comment.replyTo && <span className="text-[10px] font-wenkai text-lavender-300">回复 {comment.replyTo}</span>}
          <span className="text-[10px] text-lavender-400 font-wenkai ml-auto">
            {comment.timeAgo || '刚刚'}
          </span>
        </div>
        <p className="font-wenkai text-sm text-sakura-800/80 leading-relaxed whitespace-pre-wrap">
          {comment.content}
        </p>
        {comment.mentions && comment.mentions.length > 0 && <div className="flex flex-wrap gap-1 mt-1">
            {comment.mentions.map((m, i) => <span key={i} className="text-[10px] text-sakura-500 bg-sakura-50 px-1 py-0.5 rounded-full">
                <AtSign size={8} className="inline mr-0.5" />
                {m}
              </span>)}
          </div>}
        <div className="flex items-center gap-3 mt-2">
          <button onClick={handleLike} className={`flex items-center gap-1 text-xs transition-all duration-200 ${comment.isLiked ? 'text-sakura-500' : 'text-lavender-300 hover:text-sakura-400'}`}>
            <Heart size={12} fill={comment.isLiked ? 'currentColor' : 'none'} className={`transition-transform ${likeAnim ? 'scale-150' : ''}`} />
            <span className="font-wenkai">{comment.likeCount || 0}</span>
          </button>
          {onReply && <button onClick={() => onReply(comment)} className="flex items-center gap-1 text-xs text-lavender-300 hover:text-sakura-400 transition-colors">
              <Reply size={12} />
              <span className="font-wenkai">回复</span>
            </button>}
        </div>
      </div>
    </div>;
}