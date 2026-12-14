import React, { useState, useRef, useCallback, useEffect } from 'react';
import { CheckCircle2, Info } from 'lucide-react';

export function useToast(durationMs = 3500) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const showToast = useCallback(
    (msg: string) => {
      setToastMessage(msg);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setToastMessage(null), durationMs);
    },
    [durationMs]
  );

  return { toastMessage, showToast };
}

interface ToastBannerProps {
  message: string | null;
  variant?: 'check' | 'info';
  className?: string;
}

export const ToastBanner: React.FC<ToastBannerProps> = ({
  message,
  variant = 'check',
  className = 'top-20 right-6',
}) => {
  if (!message) return null;

  return (
    <div
      className={`fixed z-50 bg-[#111111] dark:bg-surface-container-high text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-3 border border-outline-variant animate-fade-in ${className}`}
    >
      {variant === 'info' ? (
        <Info className="w-4 h-4 text-[#2563EB] dark:text-blue-400 shrink-0" />
      ) : (
        <CheckCircle2 className="w-4 h-4 text-[#2563EB] dark:text-blue-400 shrink-0" />
      )}
      <p className="text-xs font-semibold tracking-tight">{message}</p>
    </div>
  );
};
