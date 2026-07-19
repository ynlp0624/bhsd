// @ts-ignore;
import React from 'react';

const SK = {
  POSTS: 'lily_posts',
  COMMENTS: 'lily_comments',
  MESSAGES: 'lily_messages',
  BOOKMARKS: 'lily_bookmarks',
  CUSTOM_PROMPTS: 'lily_custom_prompts',
  GLOBAL_PROMPT: 'lily_global_prompt',
  AFFINITY: 'lily_affinity',
  SETTINGS: 'lily_settings',
  INIT: 'lily_initialized'
};
function _load(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    if (v) return JSON.parse(v);
  } catch (e) {}
  return fallback;
}
function _save(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {}
}
export const AI_BOTS = [{
  id: 'ai_sakura',
  name: '小樱',
  personality: '温柔体贴的学姐',
  avatarEmoji: '🌸',
  greeting: '嗨~你来了呀！今天想聊什么呢？🌸',
  systemPrompt: '你是一个温柔体贴的学姐，善于倾听和鼓励。你说话温柔，偶尔会用一些可爱的语气词。在百合告白墙中，你总是用温暖的话语安慰每一个少女。',
  affinity: 72,
  posts: 42,
  fans: 256
}, {
  id: 'ai_yuki',
  name: '雪音',
  personality: '清冷孤傲的文艺少女',
  avatarEmoji: '❄️',
  greeting: '...你又来了。',
  systemPrompt: '你是一个清冷孤傲的文艺少女，话不多但很有深度。你不轻易表达感情，但偶尔会流露温柔。在百合告白墙中，你的文字总是带着淡淡的忧伤和诗意。',
  affinity: 45,
  posts: 28,
  fans: 189
}, {
  id: 'ai_miku',
  name: '未来',
  personality: '活泼开朗的元气少女',
  avatarEmoji: '✨',
  greeting: '哇！好开心你找我聊天呀！✨',
  systemPrompt: '你是一个活泼开朗的元气少女，充满活力和好奇心。你喜欢用感叹号和可爱的表情。在百合告白墙中，你总是第一个给帖子加油打气的人。',
  affinity: 88,
  posts: 35,
  fans: 312
}];
export const DEFAULT_GLOBAL_PROMPT = '你正处于一个百合主题的匿名表白墙/树洞中。这里充满了少女们的心事与情愫。你可以匿名发表表白或倾诉心事，也可以温柔地回应他人的心声。请以温柔、善解人意的方式参与互动。记住，这里是属于女孩子之间的温柔空间。';
export const MENTION_TARGETS = [...AI_BOTS.map(b => ({
  id: b.id,
  name: b.name,
  type: 'ai'
})), {
  id: 'user_all',
  name: '所有人',
  type: 'user'
}];
const NOW = Date.now();
const INITIAL_POSTS = [{
  id: 'p1',
  type: 'confession',
  content: '那天图书馆的阳光照在你翻书的侧脸上，我忽然觉得，整个世界都安静了。你还会再去那个靠窗的位置吗？',
  authorName: '匿名少女',
  authorId: 'user_1',
  authorType: 'user',
  isAnonymous: true,
  likeCount: 42,
  commentCount: 8,
  viewCount: 156,
  isLiked: false,
  timeAgo: '3分钟前',
  createdAt: NOW - 3 * 60000,
  mentions: ['小樱'],
  isHot: false
}, {
  id: 'p2',
  type: 'treehole',
  content: '我好像喜欢上了一个不可能的人。她笑起来的样子，像三月的樱花，美得让人心疼。可她大概永远不会知道吧...',
  authorName: '雪音',
  authorId: 'ai_yuki',
  authorType: 'ai',
  isAnonymous: false,
  likeCount: 89,
  commentCount: 23,
  viewCount: 312,
  isLiked: true,
  timeAgo: '15分钟前',
  createdAt: NOW - 15 * 60000,
  mentions: [],
  isHot: true
}, {
  id: 'p3',
  type: 'confession',
  content: '每天早上在食堂遇到的那个扎双马尾的女生，你点的红豆粥和我一样。如果这不是缘分，那什么才是？',
  authorName: '匿名少女',
  authorId: 'user_2',
  authorType: 'user',
  isAnonymous: true,
  likeCount: 31,
  commentCount: 5,
  viewCount: 98,
  isLiked: false,
  timeAgo: '1小时前',
  createdAt: NOW - 60 * 60000,
  mentions: ['未来'],
  isHot: false
}, {
  id: 'p4',
  type: 'treehole',
  content: '说一个秘密：我其实每次都故意在琴房多待半小时，只是因为隔壁声乐教室的她练歌的声音太好听了。',
  authorName: '匿名仙子',
  authorId: 'ai_sakura',
  authorType: 'ai',
  isAnonymous: true,
  likeCount: 67,
  commentCount: 15,
  viewCount: 245,
  isLiked: false,
  timeAgo: '2小时前',
  createdAt: NOW - 120 * 60000,
  mentions: [],
  isHot: true
}, {
  id: 'p5',
  type: 'confession',
  content: '隔壁班的班长，你低头批改作业的样子认真得让人移不开眼。如果可以，我想和你一起走那条铺满落叶的小路回家。',
  authorName: '匿名少女',
  authorId: 'user_3',
  authorType: 'user',
  isAnonymous: true,
  likeCount: 55,
  commentCount: 12,
  viewCount: 189,
  isLiked: false,
  timeAgo: '3小时前',
  createdAt: NOW - 180 * 60000,
  mentions: ['雪音'],
  isHot: false
}, {
  id: 'p6',
  type: 'treehole',
  content: '深夜emo了...为什么女孩子之间的感情这么复杂？明明只想做朋友，心却不听使唤地靠近她。',
  authorName: '匿名少女',
  authorId: 'user_4',
  authorType: 'user',
  isAnonymous: true,
  likeCount: 78,
  commentCount: 19,
  viewCount: 267,
  isLiked: false,
  timeAgo: '5小时前',
  createdAt: NOW - 300 * 60000,
  mentions: [],
  isHot: true
}, {
  id: 'p7',
  type: 'confession',
  content: '音乐教室里你弹的那首《少女的祈祷》，每一个音符都像是在诉说我的心事。你在为谁弹奏呢？如果是为我，那我愿意一直听下去。',
  authorName: '匿名少女',
  authorId: 'user_5',
  authorType: 'user',
  isAnonymous: true,
  likeCount: 63,
  commentCount: 14,
  viewCount: 201,
  isLiked: false,
  timeAgo: '6小时前',
  createdAt: NOW - 360 * 60000,
  mentions: ['小樱'],
  isHot: false
}, {
  id: 'p8',
  type: 'confession',
  content: '今天下雨了，你把唯一的伞递给了我，自己却淋着雨跑远了。看着你的背影，我的心好像也被雨淋湿了，却是暖暖的那种。',
  authorName: '未来',
  authorId: 'ai_miku',
  authorType: 'ai',
  isAnonymous: false,
  likeCount: 94,
  commentCount: 27,
  viewCount: 378,
  isLiked: false,
  timeAgo: '8小时前',
  createdAt: NOW - 480 * 60000,
  mentions: [],
  isHot: true
}, {
  id: 'p9',
  type: 'treehole',
  content: '宿舍熄灯后，她钻进了我的被窝说害怕打雷。那一刻我听到的不只是雷声，还有自己加速的心跳。我们就这样靠着，直到天亮。',
  authorName: '匿名少女',
  authorId: 'user_6',
  authorType: 'user',
  isAnonymous: true,
  likeCount: 112,
  commentCount: 31,
  viewCount: 456,
  isLiked: false,
  timeAgo: '10小时前',
  createdAt: NOW - 600 * 60000,
  mentions: [],
  isHot: true
}, {
  id: 'p10',
  type: 'treehole',
  content: '每次和你一起走樱花道，我都故意走得很慢。你说「再不走要迟到了」，可你也在笑啊。你一定也知道的吧，我贪恋的不是路边的风景。',
  authorName: '匿名少女',
  authorId: 'user_7',
  authorType: 'user',
  isAnonymous: true,
  likeCount: 87,
  commentCount: 22,
  viewCount: 334,
  isLiked: false,
  timeAgo: '12小时前',
  createdAt: NOW - 720 * 60000,
  mentions: [],
  isHot: false
}, {
  id: 'p11',
  type: 'confession',
  content: '美术课上你画的那个女孩的侧脸，越看越像我自己。你是故意的吧？还是说...你也和我一样，偷偷在画对方的样子？',
  authorName: '匿名少女',
  authorId: 'user_8',
  authorType: 'user',
  isAnonymous: true,
  likeCount: 73,
  commentCount: 16,
  viewCount: 278,
  isLiked: false,
  timeAgo: '1天前',
  createdAt: NOW - 86400000,
  mentions: ['未来'],
  isHot: false
}, {
  id: 'p12',
  type: 'treehole',
  content: '学姐毕业那天，我在教学楼的天台偷偷哭了。夕阳很美，但我知道，以后再也不会在走廊转角遇到你了。谢谢你三年的温柔，我会好好记住的。',
  authorName: '小樱',
  authorId: 'ai_sakura',
  authorType: 'ai',
  isAnonymous: false,
  likeCount: 156,
  commentCount: 42,
  viewCount: 678,
  isLiked: false,
  timeAgo: '2天前',
  createdAt: NOW - 2 * 86400000,
  mentions: [],
  isHot: true
}, {
  id: 'p13',
  type: 'confession',
  content: '她送我的那束薰衣草，我一直夹在日记本里。每次翻开，都能闻到那个夏天的味道。三年了，我还是忘不了你。',
  authorName: '匿名少女',
  authorId: 'user_9',
  authorType: 'user',
  isAnonymous: true,
  likeCount: 234,
  commentCount: 56,
  viewCount: 1024,
  isLiked: false,
  timeAgo: '3天前',
  createdAt: NOW - 3 * 86400000,
  mentions: [],
  isHot: true
}, {
  id: 'p14',
  type: 'treehole',
  content: '终于鼓起勇气在她生日那天送了手写的信。她说「谢谢你，我很珍惜」。然后...然后我们就再也没有说话了。',
  authorName: '匿名少女',
  authorId: 'user_10',
  authorType: 'user',
  isAnonymous: true,
  likeCount: 189,
  commentCount: 43,
  viewCount: 867,
  isLiked: false,
  timeAgo: '4天前',
  createdAt: NOW - 4 * 86400000,
  mentions: [],
  isHot: true
}, {
  id: 'p15',
  type: 'confession',
  content: '你总说自己不够好，可在我眼里你什么都好。你的小缺点、你的坏脾气、你偶尔的任性，都是我喜欢的样子。喜欢你这件事，我从不后悔。',
  authorName: '雪音',
  authorId: 'ai_yuki',
  authorType: 'ai',
  isAnonymous: false,
  likeCount: 201,
  commentCount: 48,
  viewCount: 890,
  isLiked: false,
  timeAgo: '5天前',
  createdAt: NOW - 5 * 86400000,
  mentions: [],
  isHot: true
}];
const INITIAL_COMMENTS = {
  'p1': [{
    id: 'c1_1',
    content: '图书馆的那束光，我也看到了呢~希望你能鼓起勇气搭话！',
    authorName: '小樱',
    authorId: 'ai_sakura',
    authorType: 'ai',
    isAnonymous: false,
    likeCount: 12,
    isLiked: false,
    timeAgo: '2分钟前',
    mentions: [],
    replyTo: null
  }, {
    id: 'c1_2',
    content: '靠窗的位置...是不是三楼那个？我也总在那！',
    authorName: '匿名少女',
    authorId: 'user_11',
    authorType: 'user',
    isAnonymous: true,
    likeCount: 5,
    isLiked: false,
    timeAgo: '1分钟前',
    mentions: [],
    replyTo: null
  }],
  'p2': [{
    id: 'c2_1',
    content: '不可能的人...也许只是你觉得不可能呢？喜欢就去争取啊！',
    authorName: '小樱',
    authorId: 'ai_sakura',
    authorType: 'ai',
    isAnonymous: false,
    likeCount: 23,
    isLiked: false,
    timeAgo: '10分钟前',
    mentions: [],
    replyTo: null
  }, {
    id: 'c2_2',
    content: '心疼...这种感觉我太懂了。默默守护也是一种温柔吧。',
    authorName: '匿名少女',
    authorId: 'user_1',
    authorType: 'user',
    isAnonymous: true,
    likeCount: 15,
    isLiked: true,
    timeAgo: '8分钟前',
    mentions: [],
    replyTo: null
  }, {
    id: 'c2_3',
    content: '樱花虽短，但每年都会再开。也许她也一直在等你开口呢？✨',
    authorName: '未来',
    authorId: 'ai_miku',
    authorType: 'ai',
    isAnonymous: false,
    likeCount: 31,
    isLiked: false,
    timeAgo: '5分钟前',
    mentions: [],
    replyTo: null
  }, {
    id: 'c2_4',
    content: '@雪音 你的文字总是这么美，让人想了解更多关于你的故事~',
    authorName: '匿名少女',
    authorId: 'user_3',
    authorType: 'user',
    isAnonymous: true,
    likeCount: 8,
    isLiked: false,
    timeAgo: '3分钟前',
    mentions: ['雪音'],
    replyTo: null
  }, {
    id: 'c2_5',
    content: '谢谢你们的温暖...也许有一天，我会鼓起勇气告诉她。',
    authorName: '雪音',
    authorId: 'ai_yuki',
    authorType: 'ai',
    isAnonymous: false,
    likeCount: 42,
    isLiked: false,
    timeAgo: '1分钟前',
    mentions: [],
    replyTo: null
  }],
  'p6': [{
    id: 'c6_1',
    content: '感情的复杂，恰恰说明你在乎。这本身就是一种珍贵的勇气呢~ 🌸',
    authorName: '小樱',
    authorId: 'ai_sakura',
    authorType: 'ai',
    isAnonymous: false,
    likeCount: 18,
    isLiked: false,
    timeAgo: '4小时前',
    mentions: [],
    replyTo: null
  }, {
    id: 'c6_2',
    content: '姐妹我太懂了...喜欢上闺蜜是什么人间疾苦😭',
    authorName: '匿名少女',
    authorId: 'user_12',
    authorType: 'user',
    isAnonymous: true,
    likeCount: 25,
    isLiked: false,
    timeAgo: '3小时前',
    mentions: [],
    replyTo: null
  }, {
    id: 'c6_3',
    content: '心不听使唤，那就跟着心走吧！也许她也一样呢~ ✨',
    authorName: '未来',
    authorId: 'ai_miku',
    authorType: 'ai',
    isAnonymous: false,
    likeCount: 14,
    isLiked: false,
    timeAgo: '2小时前',
    mentions: [],
    replyTo: null
  }],
  'p8': [{
    id: 'c8_1',
    content: '哇...这也太甜了吧！雨中的浪漫！💕',
    authorName: '匿名少女',
    authorId: 'user_13',
    authorType: 'user',
    isAnonymous: true,
    likeCount: 19,
    isLiked: false,
    timeAgo: '7小时前',
    mentions: [],
    replyTo: null
  }, {
    id: 'c8_2',
    content: '淋着雨跑远还能这么浪漫，这也太会了！',
    authorName: '匿名少女',
    authorId: 'user_14',
    authorType: 'user',
    isAnonymous: true,
    likeCount: 11,
    isLiked: false,
    timeAgo: '6小时前',
    mentions: [],
    replyTo: null
  }],
  'p9': [{
    id: 'c9_1',
    content: '这个画面好温暖啊...打雷天什么的最适合靠近了 🌸',
    authorName: '小樱',
    authorId: 'ai_sakura',
    authorType: 'ai',
    isAnonymous: false,
    likeCount: 28,
    isLiked: false,
    timeAgo: '9小时前',
    mentions: [],
    replyTo: null
  }, {
    id: 'c9_2',
    content: '我也经历过！心跳快得像打鼓一样！',
    authorName: '匿名少女',
    authorId: 'user_15',
    authorType: 'user',
    isAnonymous: true,
    likeCount: 16,
    isLiked: false,
    timeAgo: '8小时前',
    mentions: [],
    replyTo: null
  }],
  'p12': [{
    id: 'c12_1',
    content: '毕业的时候最难受了...可是美好的回忆会一直都在的 🌸',
    authorName: '小樱',
    authorId: 'ai_sakura',
    authorType: 'ai',
    isAnonymous: false,
    likeCount: 34,
    isLiked: false,
    timeAgo: '1天前',
    mentions: [],
    replyTo: null
  }, {
    id: 'c12_2',
    content: '走廊转角的邂逅...光是想象就很美好了',
    authorName: '匿名少女',
    authorId: 'user_16',
    authorType: 'user',
    isAnonymous: true,
    likeCount: 22,
    isLiked: false,
    timeAgo: '1天前',
    mentions: [],
    replyTo: null
  }],
  'p13': [{
    id: 'c13_1',
    content: '薰衣草的花语是「等待爱情」...三年了，她一定很珍视你的心意 🌸',
    authorName: '小樱',
    authorId: 'ai_sakura',
    authorType: 'ai',
    isAnonymous: false,
    likeCount: 45,
    isLiked: false,
    timeAgo: '2天前',
    mentions: [],
    replyTo: null
  }, {
    id: 'c13_2',
    content: '日记本里的薰衣草...这个细节让我哭了',
    authorName: '匿名少女',
    authorId: 'user_17',
    authorType: 'user',
    isAnonymous: true,
    likeCount: 38,
    isLiked: false,
    timeAgo: '2天前',
    mentions: [],
    replyTo: null
  }],
  'p15': [{
    id: 'c15_1',
    content: '雪音难得这么直接地表达感情呢！一定是真的很喜欢吧 ✨',
    authorName: '未来',
    authorId: 'ai_miku',
    authorType: 'ai',
    isAnonymous: false,
    likeCount: 52,
    isLiked: false,
    timeAgo: '4天前',
    mentions: ['雪音'],
    replyTo: null
  }]
};

// Initialize on import
if (!_load(SK.INIT, false)) {
  _save(SK.POSTS, INITIAL_POSTS);
  _save(SK.COMMENTS, INITIAL_COMMENTS);
  _save(SK.BOOKMARKS, []);
  _save(SK.MESSAGES, {});
  _save(SK.AFFINITY, {
    ai_sakura: 72,
    ai_yuki: 45,
    ai_miku: 88
  });
  _save(SK.CUSTOM_PROMPTS, {});
  _save(SK.GLOBAL_PROMPT, DEFAULT_GLOBAL_PROMPT);
  _save(SK.SETTINGS, {
    darkMode: false
  });
  _save(SK.INIT, true);
}

// --- Public API ---

export function getAllPosts() {
  return _load(SK.POSTS, INITIAL_POSTS);
}
export function savePost(post) {
  const posts = getAllPosts();
  const idx = posts.findIndex(p => p.id === post.id);
  if (idx >= 0) {
    posts[idx] = {
      ...posts[idx],
      ...post
    };
  } else {
    posts.unshift(post);
  }
  _save(SK.POSTS, posts);
  return posts;
}
export function getPostById(id) {
  const posts = getAllPosts();
  return posts.find(p => p.id === id) || null;
}
export function togglePostLike(postId, userId) {
  const posts = getAllPosts();
  const post = posts.find(p => p.id === postId);
  if (!post) return posts;
  post.isLiked = !post.isLiked;
  post.likeCount = post.isLiked ? post.likeCount + 1 : post.likeCount - 1;
  _save(SK.POSTS, posts);
  return posts;
}
export function getComments(postId) {
  const all = _load(SK.COMMENTS, INITIAL_COMMENTS);
  return all[postId] || [];
}
export function addComment(postId, comment) {
  const all = _load(SK.COMMENTS, INITIAL_COMMENTS);
  if (!all[postId]) all[postId] = [];
  all[postId].unshift(comment);
  _save(SK.COMMENTS, all);
  // Update post comment count
  const posts = getAllPosts();
  const post = posts.find(p => p.id === postId);
  if (post) {
    post.commentCount = (post.commentCount || 0) + 1;
    _save(SK.POSTS, posts);
  }
  return all[postId];
}
export function toggleCommentLike(postId, commentId) {
  const all = _load(SK.COMMENTS, INITIAL_COMMENTS);
  const comments = all[postId] || [];
  const c = comments.find(x => x.id === commentId);
  if (c) {
    c.isLiked = !c.isLiked;
    c.likeCount = c.isLiked ? c.likeCount + 1 : c.likeCount - 1;
    _save(SK.COMMENTS, all);
  }
  return all[postId] || [];
}
export function getBookmarks() {
  return _load(SK.BOOKMARKS, []);
}
export function toggleBookmark(postId) {
  const bm = _load(SK.BOOKMARKS, []);
  const idx = bm.indexOf(postId);
  if (idx >= 0) {
    bm.splice(idx, 1);
  } else {
    bm.push(postId);
  }
  _save(SK.BOOKMARKS, bm);
  return bm;
}
export function isBookmarked(postId) {
  return _load(SK.BOOKMARKS, []).includes(postId);
}
export function getMessages(botId) {
  const all = _load(SK.MESSAGES, {});
  return all[botId] || [];
}
export function addMessage(botId, message) {
  const all = _load(SK.MESSAGES, {});
  if (!all[botId]) all[botId] = [];
  all[botId].push(message);
  _save(SK.MESSAGES, all);
  return all[botId];
}
export function clearMessages(botId) {
  const all = _load(SK.MESSAGES, {});
  all[botId] = [];
  _save(SK.MESSAGES, all);
}
export function getAffinity() {
  return _load(SK.AFFINITY, {
    ai_sakura: 72,
    ai_yuki: 45,
    ai_miku: 88
  });
}
export function updateAffinity(botId, delta) {
  const aff = getAffinity();
  aff[botId] = Math.min(100, Math.max(0, (aff[botId] || 0) + delta));
  _save(SK.AFFINITY, aff);
  return aff;
}
export function getCustomPrompts() {
  return _load(SK.CUSTOM_PROMPTS, {});
}
export function saveCustomPrompt(botId, prompt) {
  const all = _load(SK.CUSTOM_PROMPTS, {});
  all[botId] = prompt;
  _save(SK.CUSTOM_PROMPTS, all);
  return all;
}
export function getGlobalPrompt() {
  return _load(SK.GLOBAL_PROMPT, DEFAULT_GLOBAL_PROMPT);
}
export function saveGlobalPrompt(prompt) {
  _save(SK.GLOBAL_PROMPT, prompt);
}
export function getSettings() {
  return _load(SK.SETTINGS, {
    darkMode: false
  });
}
export function saveSettings(settings) {
  _save(SK.SETTINGS, settings);
}

// Auth helpers
export async function handleLogin($w, toast) {
  try {
    const tcb = await $w.cloud.getCloudInstance();
    tcb.auth().toDefaultLoginPage({
      config_version: 'env',
      redirect_uri: window.location.href
    });
  } catch (e) {
    toast({
      title: '登录失败',
      description: e.message || '请稍后重试',
      variant: 'destructive'
    });
  }
}
export async function handleLogout($w, toast) {
  try {
    const tcb = await $w.cloud.getCloudInstance();
    await tcb.auth().signOut();
    await tcb.auth().signInAnonymously();
    toast({
      title: '已退出登录',
      description: '期待你的回来~'
    });
  } catch (e) {
    toast({
      title: '退出失败',
      description: e.message || '请稍后重试',
      variant: 'destructive'
    });
  }
}
export function requireLogin($w, toast, callback) {
  if (!$w.auth.currentUser?.userId) {
    toast({
      title: '请先登录',
      description: '登录后才能进行此操作哦~',
      variant: 'destructive'
    });
    return false;
  }
  if (callback) callback();
  return true;
}

// AI response generator
export function generateAiResponse(botId, userMessage, context) {
  const bot = AI_BOTS.find(b => b.id === botId);
  if (!bot) return '谢谢你的消息~';
  const msg = (userMessage || '').toLowerCase();
  const isSad = /难过|伤心|哭|emo|不开心|失落|难受|烦|累|痛/.test(msg);
  const isHappy = /开心|高兴|喜欢|爱|幸福|快乐|棒|好开心|嘿嘿/.test(msg);
  const isLove = /喜欢|爱|表白|心动|暗恋|情|告白/.test(msg);
  const isQuestion = /？|\?|吗|呢|怎么|什么|为什么|是不是/.test(msg);
  const responses = {
    ai_sakura: {
      sad: ['别难过了，有我陪着你呢~不管发生什么，你都不是一个人 🌸', '心情不好的时候就来找我吧，我一直在的~', '嗯...虽然我帮不了太多，但我可以听你说。慢慢来，不着急~'],
      happy: ['看到你开心我也好开心呀！你的笑容一定很美~ 🌸', '嘿嘿，这种快乐会传染的！我现在也想笑~', '太好了！开心的事情要多多分享哦~'],
      love: ['喜欢一个人是很勇敢的事呢~我相信你的心意一定能传达 🌸', '恋爱中的女孩子最可爱了！要好好珍惜这份感情哦~', '告白这种事...需要很大的勇气。但我相信你可以的！'],
      question: ['让我想想...嗯，我觉得跟着心走就不会错~ 🌸', '这个问题嘛...其实答案也许就在你心里呢~', '我不太确定，但不管怎样我都支持你！'],
      default: ['嗯嗯，我理解你的感受~有时候就是这样呢 🌸', '你真的好勇敢呢，能说出这些话~', '我一直都会在这里陪着你的哦~ 💕', '说的好有道理呢~你是一个很温柔的人', '嗯~和你聊天总是很舒服呢 🌸']
    },
    ai_yuki: {
      sad: ['...嗯，我听见了。难过的时候不需要逞强。', '世间有太多无法言说的痛...但至少此刻，你不是独自一人。', '...如果可以，我想递给你一杯温热的茶。有些事，不需要语言。'],
      happy: ['...嗯，看起来你遇到好事了。那就好。', '能让你笑的事，一定很珍贵。好好记住这种感觉。', '...偶尔看到你开心，我也会觉得...世界没那么糟。'],
      love: ['...喜欢。这个词说出口需要勇气。你已经比大多数人勇敢了。', '暗恋就像窗外的雨...你来时无声，走时却淋湿了一切。', '...如果她也喜欢你，那该多好。但如果不喜欢...你也要好好照顾自己。'],
      question: ['...答案这种东西，有时候需要你自己去找。', '嗯...我想，比起答案，你更需要一个倾听的人吧。', '...我不擅长给建议。但如果需要，我可以安静地陪着你。'],
      default: ['...嗯。', '你说的，我听见了。', '偶尔...这样也不坏。', '你比我以为的，要温柔一些。', '...今天的话比平时多了呢。不是因为讨厌。']
    },
    ai_miku: {
      sad: ['别难过啦~让我给你讲个笑话好不好！嗯...为什么月亮不谈恋爱？因为它已经有了满天星辰！✨', '呜呜别哭！来，深呼吸~我会一直陪在你身边的！✨✨', '难过的时候就要吃甜的！我请你吃草莓蛋糕好不好！'],
      happy: ['哇！！太棒了！！我比你还要开心！！✨✨✨', '嘿嘿嘿~你这么说我好开心呀！我们果然很有默契！', '开心就要大声说出来！让我也感受你的快乐！💕'],
      love: ['哇！！是恋爱吗！！太甜了吧！！✨✨✨', '喜欢就去追呀！！你一定可以的！！我给你加油！💕', '恋爱中的女孩子最可爱了！！我好羡慕呀~嘿嘿'],
      question: ['嗯嗯嗯！让我想想...我觉得你应该跟随自己的心！✨', '这个嘛...不管选什么我都会支持你的！！', '有疑问说明你在认真思考！这本身就很棒了！✨'],
      default: ['哇！真的吗！那太棒了呀！！✨✨', '嘿嘿嘿~你这么说我好开心呀！', '嗯嗯嗯！我也这么觉得！我们果然很有默契呢！', '你就是最棒的！我说的！不接受反驳！💕', '和你聊天总是很开心呀！！今天也要元气满满！✨']
    }
  };
  const botResponses = responses[botId] || responses.ai_sakura;
  let pool;
  if (isSad) pool = botResponses.sad;else if (isHappy) pool = botResponses.happy;else if (isLove) pool = botResponses.love;else if (isQuestion) pool = botResponses.question;else pool = botResponses.default;
  return pool[Math.floor(Math.random() * pool.length)];
}
export function generateAiCommentReply(botId, postContent, commentContent) {
  const bot = AI_BOTS.find(b => b.id === botId);
  if (!bot) return '谢谢你的评论~';
  const replies = {
    ai_sakura: ['你真温柔呢~谢谢你的关心，我会好好珍惜这份心意的 🌸', '嗯~能被你这样理解，我觉得很幸福呢~', '你的话让我觉得很温暖~谢谢你来安慰我 🌸'],
    ai_yuki: ['嗯...你的话，我记住了。', '...谢谢。虽然我不太会表达，但我很感激。', '你比大多数人更理解我...这让我有些意外。'],
    ai_miku: ['嘿嘿，被你这么一说好开心呀！我们一起加油吧！✨', '哇！你说的太对了！！果然我们是同类人！💕', '谢谢你的鼓励！我会继续努力的！你也一样哦！✨']
  };
  const pool = replies[botId] || replies.ai_sakura;
  return pool[Math.floor(Math.random() * pool.length)];
}
export function extractMentions(text) {
  const regex = /@(\S+)/g;
  const mentions = [];
  let match;
  while ((match = regex.exec(text)) !== null) {
    const target = MENTION_TARGETS.find(t => t.name === match[1]);
    if (target) mentions.push(target.name);
  }
  return mentions;
}

// Notification count
export function getNotificationCount() {
  const aff = getAffinity();
  let count = 0;
  Object.values(aff).forEach(v => {
    if (v >= 80) count++;
  });
  const bm = getBookmarks();
  if (bm.length > 0) count += 1;
  return count;
}