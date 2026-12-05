import { useState, useEffect } from 'react';
import { X, Copy, Check, Share2, Mail, MessageSquare } from 'lucide-react';

interface SocialShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  customMessage?: string;
  url?: string;
}

export default function SocialShareModal({
  isOpen,
  onClose,
  title = 'Preserve Our Chaldean Language',
  customMessage,
  url = 'https://chaldeanworld.com',
}: SocialShareModalProps) {
  const [copied, setCopied] = useState(false);

  const defaultShareText =
    customMessage ||
    'Help preserve our Chaldean language! Record 10 everyday phrases in your village dialect on Chaldean World — takes just 2 minutes on your phone:';

  useEffect(() => {
    if (!isOpen) setCopied(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(defaultShareText);
  const fullTextWithUrl = encodeURIComponent(`${defaultShareText} ${url}`);

  const shareChannels = [
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      description: 'Family & Church Groups',
      bg: 'bg-[#25D366] hover:bg-[#20ba5a] text-white',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24a7.51 7.51 0 0 1-1.4-1.74c-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.02 2.6c.13.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.3" />
        </svg>
      ),
      href: `https://api.whatsapp.com/send?text=${fullTextWithUrl}`,
      external: true,
    },
    {
      id: 'facebook',
      name: 'Facebook',
      description: 'Feed & Groups',
      bg: 'bg-[#1877F2] hover:bg-[#166fe5] text-white',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedText}`,
      external: true,
    },
    {
      id: 'x',
      name: 'X (Twitter)',
      description: 'Post to your feed',
      bg: 'bg-black hover:bg-neutral-800 text-white',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      external: true,
    },
    {
      id: 'sms',
      name: 'Text Message',
      description: 'SMS / iMessage',
      bg: 'bg-tigris-600 hover:bg-tigris-700 text-white',
      icon: <MessageSquare className="w-5 h-5" />,
      href: `sms:?&body=${fullTextWithUrl}`,
      external: false,
    },
    {
      id: 'email',
      name: 'Email',
      description: 'Share via email',
      bg: 'bg-ink-700 hover:bg-ink-800 text-white',
      icon: <Mail className="w-5 h-5" />,
      href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(
        `${defaultShareText}\n\n${url}`
      )}`,
      external: false,
    },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(`${defaultShareText} ${url}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: defaultShareText,
          url,
        });
        onClose();
      } catch {
        // user dismissed native sheet
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink-900/65 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white dark:bg-lapis-900 border border-parchment-200 dark:border-lapis-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-br from-lapis-700 via-lapis-600 to-lapis-800 text-white p-6 heritage-pattern">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-white/15 p-2 flex items-center justify-center">
              <Share2 className="w-5 h-5 text-gold-300" />
            </div>
            <div>
              <h2 id="share-modal-title" className="font-display text-xl font-bold leading-tight">
                {title}
              </h2>
              <p className="text-lapis-100 text-xs">Spread the word to preserve Sureth</p>
            </div>
          </div>

          <p className="text-xs text-lapis-100/90 leading-relaxed mt-2 bg-black/15 rounded-xl p-3">
            &ldquo;{defaultShareText}&rdquo;
          </p>
        </div>

        {/* Channels Grid */}
        <div className="p-5 space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            {shareChannels.map((ch) => (
              <a
                key={ch.id}
                href={ch.href}
                target={ch.external ? '_blank' : undefined}
                rel={ch.external ? 'noopener noreferrer' : undefined}
                onClick={onClose}
                className={`flex items-center gap-2.5 p-3 rounded-2xl font-bold text-xs shadow-sm transition-transform active:scale-95 ${ch.bg}`}
              >
                <div className="shrink-0">{ch.icon}</div>
                <div className="text-left truncate">
                  <span className="block text-sm leading-tight">{ch.name}</span>
                  <span className="block text-[10px] font-normal opacity-85 truncate">
                    {ch.description}
                  </span>
                </div>
              </a>
            ))}

            {/* Direct Copy Link Button */}
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-2.5 p-3 rounded-2xl font-bold text-xs bg-parchment-100 hover:bg-parchment-200 dark:bg-lapis-800 dark:hover:bg-lapis-700 text-ink-900 dark:text-white border border-parchment-300 dark:border-lapis-700 transition-transform active:scale-95"
            >
              <div className="shrink-0 text-lapis-600 dark:text-gold-400">
                {copied ? <Check className="w-5 h-5 text-tigris-600" /> : <Copy className="w-5 h-5" />}
              </div>
              <div className="text-left truncate">
                <span className="block text-sm leading-tight">
                  {copied ? 'Copied!' : 'Copy Link'}
                </span>
                <span className="block text-[10px] font-normal text-ink-500 dark:text-parchment-300 truncate">
                  {copied ? 'Ready to paste' : 'Copy link to clipboard'}
                </span>
              </div>
            </button>
          </div>

          {/* Native System Share if supported on iOS/Android */}
          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="w-full py-3 px-4 rounded-xl border border-parchment-300 dark:border-lapis-700 text-xs font-bold text-ink-700 dark:text-parchment-200 hover:bg-parchment-50 dark:hover:bg-lapis-950 inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <Share2 className="w-4 h-4 text-lapis-600 dark:text-gold-400" />
              <span>More Share Options (System Dialog)</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
