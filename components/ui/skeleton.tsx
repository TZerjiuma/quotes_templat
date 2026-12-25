import type { HTMLAttributes, ReactNode } from "react";

/**
 * 骨架占位基础块：加载态与最终布局保持同一尺寸，避免数据到达时页面跳动（CLS）。
 * 仅做视觉占位（aria-hidden），可访问性文案由外层 role="status" + sr-only 提供。
 */
export function Skeleton({ className = "", ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      aria-hidden="true"
      className={`block animate-pulse rounded-md bg-white/[0.07] motion-reduce:animate-none ${className}`}
      {...rest}
    />
  );
}

/** 加载态容器：带 role="status" / aria-busy，并把加载文案留给读屏器（不占据视觉版面） */
export function LoadingRegion({
  label,
  className = "",
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div role="status" aria-busy="true" aria-live="polite" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
