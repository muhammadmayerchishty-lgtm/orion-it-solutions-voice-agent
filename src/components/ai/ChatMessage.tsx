import { RotateCcw } from 'lucide-react';
import type { ChatMessage as ChatMessageModel } from '../../types/ai';

interface ChatMessageProps {
  message: ChatMessageModel;
  onRetry?: (messageId: string) => void;
}

function formatMessageTime(isoTimestamp: string): string {
  try {
    const date = new Date(isoTimestamp);
    if (Number.isNaN(date.getTime())) return '';
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  } catch {
    return '';
  }
}

export function ChatMessage({ message, onRetry }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const timeLabel = formatMessageTime(message.timestamp);

  return (
    <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
      <div
        className={`max-w-[82%] rounded-2xl px-4 py-3 font-body text-[14px] leading-[1.6] break-words [overflow-wrap:anywhere] ${
          isUser
            ? 'text-[#ECE6D8] shadow-[0_8px_24px_rgba(179,18,27,0.32)]'
            : 'bg-[#141417] border border-[rgba(255,255,255,0.08)] text-[#ECE6D8]'
        }`}
        style={
          isUser
            ? {
                background: 'linear-gradient(135deg, #E02530 0%, #B3121B 54%, #6E0A10 100%)',
              }
            : undefined
        }
      >
        <p className="m-0 whitespace-pre-wrap">{message.content}</p>
      </div>

      {/* Timestamp & Error Retry Row */}
      <div className="mt-1.5 px-1 flex items-center gap-2">
        {timeLabel && (
          <span className="font-mono-label text-[10px] text-[#A8A398] tracking-[0.08em]">
            {timeLabel}
          </span>
        )}

        {isUser && message.status === 'error' && onRetry && (
          <button
            type="button"
            onClick={() => onRetry(message.id)}
            className="inline-flex items-center gap-1 font-mono-label text-[10px] text-[#FCA5A5] hover:text-[#ECE6D8] underline underline-offset-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E02530] rounded"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>Failed to send. Retry</span>
          </button>
        )}
      </div>
    </div>
  );
}
export default ChatMessage;
