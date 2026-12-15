// EMBASSY CATERING — src/components/primitives/GlassButton.tsx
// The one button on the site. One material, one set of tokens (glass-button.css).
'use client';

import React, { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';

export type GlassTone = 'auto' | 'clear' | 'light' | 'bar';

type CommonProps = {
  children: React.ReactNode;
  /** Second, smaller line under the label. Only where a button truly needs one. */
  sublabel?: React.ReactNode;
  /** 'auto' reads the ground behind the button and picks clear, tint or bar. */
  tone?: GlassTone;
  /** Within one material: primary carries a stronger edge, secondary sits back. */
  emphasis?: 'primary' | 'secondary';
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

/** Classifies a ground colour into the tone the material needs on it. */
function classify(r: number, g: number, b: number): 'clear' | 'light' | 'bar' {
  const lum = luminance(r, g, b);
  if (lum > 0.45) return 'light';
  // A saturated, dark, red-dominant ground is the brand crimson. A tinted fill
  // would read as a pink slab there and clear glass re-saturates the red under
  // the pill, so it takes the edge-only bar treatment.
  if (r > 90 && r > g * 1.7 && r > b * 1.5 && lum < 0.22) return 'bar';
  return 'clear';
}

/** Reads the ground behind the button and decides clear, tint or bar. */
function detectTone(el: HTMLElement): 'clear' | 'light' | 'bar' {
  let node: HTMLElement | null = el.parentElement;
  while (node && node !== document.documentElement) {
    const cs = getComputedStyle(node);
    const bi = cs.backgroundImage;
    // an actual image is a photographic ground
    if (bi && bi.includes('url(')) return 'clear';
    // a flat gradient: classify its first stop, which is the colour behind the pill
    if (bi && bi.includes('gradient')) {
      const g = bi.match(/rgba?\(([^)]+)\)/);
      if (g) {
        const p = g[1].split(',').map((v) => parseFloat(v));
        const a = p.length > 3 ? p[3] : 1;
        if (a > 0.05) {
          return classify(p[0] * a + 255 * (1 - a), p[1] * a + 255 * (1 - a), p[2] * a + 255 * (1 - a));
        }
      }
    }
    const m = cs.backgroundColor.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const p = m[1].split(',').map((v) => parseFloat(v));
      const a = p.length > 3 ? p[3] : 1;
      if (a > 0.05) {
        return classify(p[0] * a + 255 * (1 - a), p[1] * a + 255 * (1 - a), p[2] * a + 255 * (1 - a));
      }
    }
    node = node.parentElement;
  }
  return 'light';
}

export default function GlassButton(props: GlassButtonProps) {
  const { children, sublabel, tone = 'auto', emphasis, shape = 'pill', fullWidth, disabled, className = '', style } = props;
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
    'data-emphasis': emphasis,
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
