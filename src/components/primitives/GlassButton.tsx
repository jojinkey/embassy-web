// EMBASSY CATERING — src/components/primitives/GlassButton.tsx
// The one button on the site. One material, one set of tokens (glass-button.css).
'use client';

import React, { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';

export type GlassTone = 'auto' | 'clear' | 'light';

type CommonProps = {
  children: React.ReactNode;
  /** Second, smaller line under the label. Only where a button truly needs one. */
  sublabel?: React.ReactNode;
  /** 'auto' reads the ground behind the button and picks clear or tint. */
  tone?: GlassTone;
  shape?: 'pill' | 'block';
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

type AnchorProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  type?: never;
};

type ButtonProps = CommonProps & {
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  target?: never;
  rel?: never;
};

export type GlassButtonProps = AnchorProps | ButtonProps;

function luminance(r: number, g: number, b: number) {
  const f = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

/** Reads the ground behind the button and decides clear vs tint. */
function detectTone(el: HTMLElement): 'clear' | 'light' {
  let node: HTMLElement | null = el.parentElement;
  while (node && node !== document.documentElement) {
    const cs = getComputedStyle(node);
    // only an actual image counts as a photographic ground; gradients are flat
    if (cs.backgroundImage && cs.backgroundImage.includes('url(')) return 'clear';
    const m = cs.backgroundColor.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const p = m[1].split(',').map((v) => parseFloat(v));
      const a = p.length > 3 ? p[3] : 1;
      if (a > 0.05) {
        const r = p[0] * a + 255 * (1 - a);
        const g = p[1] * a + 255 * (1 - a);
        const b = p[2] * a + 255 * (1 - a);
        return luminance(r, g, b) > 0.45 ? 'light' : 'clear';
      }
    }
    node = node.parentElement;
  }
  return 'light';
}

export default function GlassButton(props: GlassButtonProps) {
  const { children, sublabel, tone = 'auto', shape = 'pill', fullWidth, disabled, className = '', style } = props;
  const ref = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (tone !== 'auto') {
      el.dataset.tone = tone;
      return;
    }
    el.dataset.tone = detectTone(el);
  }, [tone]);

  const classes = [
    'glass-btn',
    fullWidth ? 'glass-btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const shared = {
    className: classes,
    'data-tone': tone === 'auto' ? 'clear' : tone,
    'data-shape': shape,
    style,
  } as const;

  const inner = (
    <>
      <span className="glass-btn__label">{children}</span>
      {sublabel ? <span className="glass-btn__sub">{sublabel}</span> : null}
    </>
  );

  if ('href' in props && props.href) {
    const { href, target, rel, onClick } = props;
    const external = /^https?:\/\//.test(href);
    if (external) {
      return (
        <a ref={ref as React.RefObject<HTMLAnchorElement>} href={href} target={target} rel={rel} onClick={onClick} {...shared}>
          {inner}
        </a>
      );
    }
    return (
      <Link ref={ref as unknown as React.Ref<HTMLAnchorElement>} href={href} onClick={onClick} {...shared}>
        {inner}
      </Link>
    );
  }

  const { type = 'button', onClick } = props;
  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick as unknown as React.MouseEventHandler<HTMLButtonElement>}
      disabled={disabled}
      {...shared}
    >
      {inner}
    </button>
  );
}
