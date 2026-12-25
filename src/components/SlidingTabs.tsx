import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

export interface IndicatorRect {
  x: number;
  y: number;
  width: number;
  height: number;
  ready: boolean;
}

/**
 * Measures the active element inside a horizontal or wrapping tab/nav container
 * cleanly in both LTR and RTL without forcing layout animations on scroll.
 */
export function useSlidingIndicator(
  containerRef: React.RefObject<HTMLElement | null>,
  activeKey: string | number | null | undefined,
  deps: unknown[] = []
): IndicatorRect {
  const [rect, setRect] = useState<IndicatorRect>({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLElement>('[data-tab-active="true"]');
    if (!activeEl) {
      setRect((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }

    const cRect = container.getBoundingClientRect();
    const eRect = activeEl.getBoundingClientRect();
    const x = eRect.left - cRect.left + container.scrollLeft;
    const y = eRect.top - cRect.top + container.scrollTop;

    setRect({
      x,
      y,
      width: eRect.width,
      height: eRect.height,
      ready: eRect.width > 0 && eRect.height > 0,
    });
  }, [containerRef]);

  useLayoutEffect(() => {
    measure();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeKey, measure, ...deps]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => measure())
        : null;
    ro?.observe(container);

    const onResize = () => measure();
    window.addEventListener('resize', onResize, { passive: true });
    document.fonts?.ready?.then(measure).catch(() => {});

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [containerRef, measure]);

  return rect;
}

export interface SlidingTabItem<T extends string = string> {
  id: T;
  label: string;
  count?: number;
}

interface SlidingTabsProps<T extends string = string> {
  items: SlidingTabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  variant?: 'accent' | 'surface';
  size?: 'sm' | 'md';
  className?: string;
  deps?: unknown[];
}

export function SlidingTabs<T extends string = string>({
  items,
  value,
  onChange,
  ariaLabel,
  variant = 'accent',
  size = 'md',
  className = '',
  deps = [],
}: SlidingTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const indicator = useSlidingIndicator(containerRef, value, [items.length, ...deps]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      onChange(items[(idx + 1) % items.length].id);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      onChange(items[(idx - 1 + items.length) % items.length].id);
    }
  };

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label={ariaLabel}
      className={`relative inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface/90 border border-hairline ${className}`}
    >
      {indicator.ready && (
        <span
          aria-hidden="true"
          style={{
            left: 0,
            top: 0,
            width: `${indicator.width}px`,
            height: `${indicator.height}px`,
            transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)`,
            transition:
              'transform 280ms cubic-bezier(0.16, 1, 0.3, 1), width 260ms cubic-bezier(0.16, 1, 0.3, 1), height 260ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className={`pointer-events-none absolute rounded-lg ${
            variant === 'accent'
              ? 'bg-accent shadow-[0_6px_20px_-6px_rgba(208,24,64,0.75)]'
              : 'bg-surface-elevated border border-accent/65'
          }`}
        />
      )}

      {items.map((item, idx) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            data-tab-active={active ? 'true' : undefined}
            aria-pressed={active}
            onClick={() => onChange(item.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`relative z-10 rounded-lg font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              size === 'sm' ? 'px-3 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs'
            } ${
              active
                ? variant === 'accent'
                  ? 'text-white'
                  : 'text-ink'
                : 'text-muted hover:text-ink'
            }`}
          >
            <span>{item.label}</span>
            {typeof item.count === 'number' && (
              <span
                className={`font-mono text-[10px] tabular-nums transition-colors ${
                  active && variant === 'accent' ? 'text-white/85' : 'text-subtle'
                }`}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
