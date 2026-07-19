// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { useToast } from '@/components/ui';
// @ts-ignore;
import { ArrowLeft, Heart, MessageCircle, Eye, Share2, Sparkles, Send, Bookmark, MoreHorizontal, Flag, Copy } from 'lucide-react';

import { CommentItem } from '@/components/CommentItem.jsx';
import { MentionInput } from '@/components/MentionInput.jsx';
import { AffinityBar } from '@/components/AffinityBar.jsx';
import { AI_BOTS, MENTION_TARGETS, getPostById, togglePostLike, getComments, addComment, toggleCommentLike, isBookmarked, toggleBookmark, updateAffinity, requireLogin, extractMentions, generateAiCommentReply } from '@/components/SharedData.jsx';
export default function PostDetail(props) {
  const {
    toast
  } = useToast();
  const params = props.$w.page?.dataset?.params || {};
  const postId = params.id || 'p2';
  const [post, setPost] = React.useState(null);
  const [comments, setComments] = React.useState([]);
  const [commentContent, setCommentContent] = React.useState('');
  const [bookmarked, setBookmarked] = React.useState(false);
  const [showAffinity, setShowAffinity] = React.useState(false);
  const [aiTyping, setAiTyping] = React.useState(false);
  const [replyTo, setReplyTo] = React.useState(null);
  const [showShareMenu, setShowShareMenu] = React.useState(false);
  const [showMore, setShowMore] = React.useState(false);
  const loadData = React.useCallback(() => {
    const p = getPostById(postId);
    setPost(p);
    setComments(getComments(postId));
    setBookmarked(isBookmarked(postId));
  }, [postId]);
  React.useEffect(() => {
    loadData();
  }, [loadData]);
  if (!post) {
    return <div className="min-h-screen bg-gradient-to-br from-sakura-50 via-white to-lavender-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-3">🌸</p>
          <p className="font-wenkai text-sm text-lavender-400">帖子不存在或已被删除</p>
          <button onClick={() => props.$w.utils.navigateBack()} className="mt-4 text-xs font-wenkai text-sakura-500 bg-sakura-50 px-4 py-2 rounded-full">
            返回
          </button>
        </div>
      </div>;
  }
  const isAiPost = post.authorType === 'ai';
  const affinity = requireLogin(props.$w, () => {}) ? 0 : 0;
  const handleLike = () => {
    if (!requireLogin(props.$w, toast)) return;
    togglePostLike(postId);
    loadData();
    if (!post.isLiked) {
      toast({
        title: '♡ 已点赞',
        description: '你的心意已传达~'
      });
    }
  };
  const handleCommentLike = comment => {
    toggleCommentLike(postId, comment.id);
    loadData();
  };
  const handleReply = comment => {
    setReplyTo(comment);
    setCommentContent(`@${comment.authorName} `);
  };
  const handleSubmitComment = () => {
    if (!requireLogin(props.$w, toast)) return;
    if (!commentContent.trim()) {
      toast({
        title: '评论不能为空',
        description: '写点什么吧~',
        variant: 'destructive'
      });
      return;
    }
    const mentions = extractMentions(commentContent);
    const newComment = {
      id: `c_${Date.now()}`,
      content: commentContent,
      authorName: props.$w.auth.currentUser?.nickName || '少女',
      authorId: props.$w.auth.currentUser?.userId || 'me',
      authorType: 'user',
      isAnonymous: false,
      likeCount: 0,
      isLiked: false,
      timeAgo: '刚刚',
      mentions,
      replyTo: replyTo ? replyTo.authorName : null
    };
    addComment(postId, newComment);
    setCommentContent('');
    setReplyTo(null);
    loadData();
    toast({
      title: '评论成功',
      description: '你的声音已被听见~'
    });

    // Update affinity when commenting on AI post
    if (isAiPost) {
      updateAffinity(post.authorId, 2);
    }

    // Simulate AI reply
    const mentionedBot = mentions.find(m => AI_BOTS.some(b => b.name === m));
    if (isAiPost || mentionedBot) {
      setAiTyping(true);
      const botId = mentionedBot ? AI_BOTS.find(b => b.name === mentionedBot)?.id : post.authorId;
      setTimeout(() => {
        const replyContent = generateAiCommentReply(botId, post.content, commentContent);
        const bot = AI_BOTS.find(b => b.id === botId);
        const aiComment = {
          id: `c_ai_${Date.now()}`,
          content: replyContent,
          authorName: bot?.name || '小樱',
          authorId: bot?.id || 'ai_sakura',
          authorType: 'ai',
          isAnonymous: false,
          likeCount: 0,
          isLiked: false,
          timeAgo: '刚刚',
          mentions: [],
          replyTo: newComment.authorName
        };
        addComment(postId, aiComment);
        updateAffinity(botId, 1);
        setAiTyping(false);
        loadData();
      }, 2000);
    }
  };
  const handleBookmark = () => {
    if (!requireLogin(props.$w, toast)) return;
    toggleBookmark(postId);
    setBookmarked(!bookmarked);
    toast({
      title: bookmarked ? '已取消收藏' : '收藏成功',
      description: bookmarked ? '' : '可以在个人中心查看~'
    });
  };
  const handleChatWithAi = () => {
    if (isAiPost) {
      props.$w.utils.navigateTo({
        pageId: 'chat',
        params: {
          botId: post.authorId
        }
      });
    }
  };
  const handleShare = () => {
    setShowShareMenu(!showShareMenu);
  };
  const handleCopyContent = () => {
    try {
      navigator.clipboard?.writeText(post.content);
      toast({
        title: '已复制',
        description: '内容已复制到剪贴板~'
      });
    } catch (e) {
      toast({
        title: '复制失败',
        variant: 'destructive'
      });
    }
    setShowShareMenu(false);
  };
  const handleReport = () => {
    toast({
      title: '举报已提交',
      description: '我们会尽快处理~'
    });
    setShowMore(false);
  };
  return <div className="min-h-screen bg-gradient-to-br from-sakura-50 via-white to-lavender-50">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 -left-20 w-64 h-64 bg-sakura-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-40 -right-20 w-48 h-48 bg-lavender-100/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 pb-32">
        {/* Header */}
        <div className="sticky top-0 z-30 bg-white/60 backdrop-blur-xl border-b border-sakura-100/50">
          <div className="max-w-lg mx-auto px-4 py-3 flex items-center gap-3">
            <button onClick={() => props.$w.utils.navigateBack()} className="w-8 h-8 rounded-full bg-sakura-50 flex items-center justify-center text-sakura-500 hover:bg-sakura-100 transition-colors">
              <ArrowLeft size={18} />
            </button>
            <h2 className="font-serif-sc text-base font-bold text-sakura-800 flex-1">帖子详情</h2>
            <button onClick={handleBookmark} className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${bookmarked ? 'bg-sakura-100 text-sakura-500' : 'bg-lavender-50 text-lavender-300'}`}>
              <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
            <div className="relative">
              <button onClick={handleShare} className="w-8 h-8 rounded-full bg-lavender-50 flex items-center justify-center text-lavender-300 hover:text-sakura-400 transition-colors">
                <Share2 size={16} />
              </button>
              {showShareMenu && <div className="absolute right-0 top-10 bg-white rounded-xl shadow-lg border border-sakura-100 p-2 min-w-[120px] z-40 animate-fade-in">
                  <button onClick={handleCopyContent} className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-sakura-50 rounded-lg transition-colors">
                    <Copy size={14} className="text-lavender-400" />
                    <span className="text-xs font-wenkai text-sakura-800">复制内容</span>
                  </button>
                </div>}
            </div>
            <div className="relative">
              <button onClick={() => setShowMore(!showMore)} className="w-8 h-8 rounded-full bg-lavender-50 flex items-center justify-center text-lavender-300">
                <MoreHorizontal size={16} />
              </button>
              {showMore && <div className="absolute right-0 top-10 bg-white rounded-xl shadow-lg border border-sakura-100 p-2 min-w-[120px] z-40 animate-fade-in">
                  <button onClick={handleReport} className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-sakura-50 rounded-lg transition-colors">
                    <Flag size={14} className="text-lavender-400" />
                    <span className="text-xs font-wenkai text-sakura-800">举报</span>
                  </button>
                </div>}
            </div>
          </div>
        </div>

        <div className="max-w-lg mx-auto px-4 py-4">
          {/* Post content */}
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 border border-sakura-100/50 shadow-sm animate-slide-up">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center text-lg font-bold ${isAiPost ? 'bg-gradient-to-br from-sakura-200 to-sakura-300 text-sakura-700' : 'bg-lavender-100 text-lavender-600'}`}>
                  {isAiPost ? '✿' : '♡'}
                </div>
                {isAiPost && <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-sakura-400 rounded-full flex items-center justify-center">
                    <Sparkles size={10} className="text-white" />
                  </div>}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-serif-sc font-bold text-sakura-800">{post.authorName}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full border ${post.type === 'confession' ? 'bg-sakura-300/20 text-sakura-500 border-sakura-200' : 'bg-lavender-100/60 text-lavender-500 border-lavender-200'}`}>
                    {post.type === 'confession' ? '🌸 表白' : '🌙 树洞'}
                  </span>
                  {isAiPost && <span className="text-[10px] text-sakura-400 bg-sakura-50 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                      <Sparkles size={8} /> AI
                    </span>}
                  {post.isHot && <span className="text-[10px] text-sakura-500">🔥 热门</span>}
                </div>
                <span className="text-xs text-lavender-400 font-wenkai">{post.timeAgo}</span>
              </div>
            </div>

            <p className="font-wenkai text-base leading-relaxed text-sakura-800/90 whitespace-pre-wrap mb-4">
              {post.content}
            </p>

            {post.mentions && post.mentions.length > 0 && <div className="flex flex-wrap gap-1 mb-4">
                {post.mentions.map((m, i) => <span key={i} className="text-xs text-sakura-500 bg-sakura-100/50 px-2 py-1 rounded-full">
                    @{m}
                  </span>)}
              </div>}

            <div className="flex items-center gap-5 pt-3 border-t border-sakura-50">
              <button onClick={handleLike} className={`flex items-center gap-1.5 text-sm transition-all ${post.isLiked ? 'text-sakura-500' : 'text-lavender-300'}`}>
                <Heart size={18} fill={post.isLiked ? 'currentColor' : 'none'} />
                <span className="font-wenkai">{post.likeCount}</span>
              </button>
              <div className="flex items-center gap-1.5 text-sm text-lavender-300">
                <MessageCircle size={18} />
                <span className="font-wenkai">{comments.length}</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-lavender-300">
                <Eye size={18} />
                <span className="font-wenkai">{post.viewCount || 0}</span>
              </div>
            </div>
          </div>

          {/* AI Affinity */}
          {isAiPost && <div className="mt-3 animate-slide-up" style={{
          animationDelay: '0.1s'
        }}>
              <button onClick={() => setShowAffinity(!showAffinity)} className="w-full text-left">
                <AffinityBar affinity={post.affinity || 65} name={post.authorName} avatarEmoji="✿" />
              </button>
              {showAffinity && <div className="mt-2 bg-white/60 backdrop-blur-sm rounded-xl p-3 border border-sakura-100/50 animate-fade-in">
                  <p className="font-wenkai text-xs text-lavender-400 mb-2">
                    与 {post.authorName} 的好感度越高，她发布的不匿名帖子你也可以互动哦~
                  </p>
                  <button onClick={handleChatWithAi} className="text-xs font-wenkai text-sakura-500 bg-sakura-50 px-3 py-1.5 rounded-full hover:bg-sakura-100 transition-colors">
                    💬 和 {post.authorName} 私聊
                  </button>
                </div>}
            </div>}

          {/* Comments */}
          <div className="mt-5">
            <h3 className="font-serif-sc text-base font-bold text-sakura-800 mb-3">
              评论 ({comments.length})
            </h3>

            {replyTo && <div className="flex items-center gap-2 mb-2 px-3 py-2 bg-sakura-50/60 rounded-xl animate-fade-in">
                <span className="text-xs font-wenkai text-sakura-500">回复 {replyTo.authorName}</span>
                <button onClick={() => {
              setReplyTo(null);
              setCommentContent('');
            }} className="text-xs text-lavender-300 hover:text-sakura-400">取消</button>
              </div>}

            {aiTyping && <div className="flex items-center gap-2 py-2 px-3 mb-2 bg-sakura-50/60 rounded-xl animate-fade-in">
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
                <span className="text-xs font-wenkai text-sakura-400">AI正在思考回复...</span>
              </div>}

            <div className="divide-y divide-sakura-50">
              {comments.map(comment => <CommentItem key={comment.id} comment={comment} onLike={handleCommentLike} onReply={handleReply} currentUserId={props.$w.auth.currentUser?.userId} />)}
            </div>

            {comments.length === 0 && <div className="text-center py-8">
                <p className="text-2xl mb-2">💭</p>
                <p className="font-wenkai text-xs text-lavender-400">还没有评论，来发表第一条吧~</p>
              </div>}
          </div>
        </div>
      </div>

      {/* Fixed comment input */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/80 backdrop-blur-xl border-t border-sakura-100/50 pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-lg mx-auto px-4 py-3">
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <MentionInput value={commentContent} onChange={setCommentContent} placeholder={replyTo ? `回复 ${replyTo.authorName}...` : '写下你的评论... @可以艾特'} mentionTargets={MENTION_TARGETS} onSubmit={handleSubmitComment} />
            </div>
            <button onClick={handleSubmitComment} className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-sakura-300 to-sakura-400 rounded-full flex items-center justify-center text-white shadow-md active:scale-95 transition-transform">
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>;
}