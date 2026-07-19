// @ts-ignore;
import React from 'react';

export function MentionInput({
  value,
  onChange,
  placeholder,
  mentionTargets,
  onSubmit
}) {
  const [showMentions, setShowMentions] = React.useState(false);
  const [mentionSearch, setMentionSearch] = React.useState('');
  const inputRef = React.useRef(null);
  const filteredTargets = (mentionTargets || []).filter(t => t.name.toLowerCase().includes(mentionSearch.toLowerCase()));
  const handleInput = e => {
    const val = e.target.value;
    onChange(val);

    // Detect @ mention
    const lastAtIndex = val.lastIndexOf('@');
    if (lastAtIndex !== -1) {
      const afterAt = val.slice(lastAtIndex + 1);
      if (!afterAt.includes(' ') && afterAt.length < 20) {
        setMentionSearch(afterAt);
        setShowMentions(true);
        return;
      }
    }
    setShowMentions(false);
  };
  const insertMention = target => {
    const lastAtIndex = value.lastIndexOf('@');
    const newValue = value.slice(0, lastAtIndex) + `@${target.name} `;
    onChange(newValue);
    setShowMentions(false);
    inputRef.current?.focus();
  };
  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit && onSubmit();
    }
  };
  return <div className="relative">
      <textarea ref={inputRef} value={value} onChange={handleInput} onKeyDown={handleKeyDown} placeholder={placeholder} rows={2} className="w-full resize-none rounded-xl border border-sakura-100 bg-white/60 p-3 font-wenkai text-sm text-sakura-800 placeholder-lavender-300 focus:border-sakura-300 focus:ring-2 focus:ring-sakura-200/50 focus:outline-none transition-all" />
      {showMentions && filteredTargets.length > 0 && <div className="absolute bottom-full left-0 right-0 mb-1 bg-white rounded-xl shadow-lg border border-sakura-100 max-h-32 overflow-y-auto z-20">
          {filteredTargets.map((target, i) => <button key={i} onClick={() => insertMention(target)} className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-sakura-50 transition-colors">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${target.type === 'ai' ? 'bg-sakura-200 text-sakura-700' : 'bg-lavender-100 text-lavender-600'}`}>
                {target.type === 'ai' ? '✿' : '♡'}
              </div>
              <span className="text-sm font-wenkai text-sakura-800">
                {target.name}
              </span>
              {target.type === 'ai' && <span className="text-[10px] text-sakura-400 ml-auto">AI</span>}
            </button>)}
        </div>}
    </div>;
}