'use client';
import { useEffect, useRef, useState } from 'react';
import { EXTERNAL_LINKS } from '@/lib/constants';
import { BASE_PATH, getAssetPath } from '@/lib/basePath';
import { NAV, LABELS } from '@/lib/landing/content';
import BrandMark from './BrandMark';

const hugoOrigin = BASE_PATH ? EXTERNAL_LINKS.MAIN_SITE : '';
const brainlifePages = [
  { label: 'About', href: getAssetPath('/about/') },
  { label: 'Team', href: `${hugoOrigin}/team/` },
  { label: 'Users', href: `${hugoOrigin}/users/` },
  { label: 'Mobile', href: `${hugoOrigin}/mobile/` },
];

/**
 * Logo left, links right. At 840px and below the links collapse behind a menu button (CSS `.site.open`);
 * the panel closes on Escape, on a link click, and when the viewport grows past the breakpoint.
 * The brainlife.io dropdown closes on Escape, when focus leaves it, and on a click outside it
 * (Safari does not focus a clicked <summary>, so blur alone would not close it there).
 */
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const onPointer = (e: PointerEvent) => {
      const menu = menuRef.current;
      if (menu && !menu.contains(e.target as Node)) menu.open = false;
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [menuOpen]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const mq = window.matchMedia('(width > 840px)');
    const onMq = () => { if (mq.matches) setOpen(false); };
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => { window.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq); };
  }, [open]);
  return (
    <div className={open ? 'site open' : 'site'}>
      <a className="brand" href={getAssetPath('/about/')} aria-label="brainlife.io home">
        <BrandMark /><span>brainlife<i>.io</i></span>
      </a>
      <button type="button" className="menu-btn" aria-expanded={open} aria-controls="site-nav"
        aria-label={open ? LABELS.closeMenu : LABELS.openMenu} onClick={() => setOpen(v => !v)}>
        <span /><span /><span />
      </button>
      <nav id="site-nav" className="nav" aria-label="Primary" onClick={e => { if ((e.target as HTMLElement).closest('a')) setOpen(false); }}>
        {NAV.map(n => <a key={n.label} href={n.href}>{n.label}</a>)}
        <details className="brainlife-nav" ref={menuRef}
          onToggle={e => setMenuOpen(e.currentTarget.open)}
          onBlur={e => {
            if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
          }}
          onKeyDown={e => {
            if (e.key !== 'Escape' || !e.currentTarget.open) return;
            e.stopPropagation();
            e.currentTarget.open = false;
            e.currentTarget.querySelector('summary')?.focus();
          }}>
          <summary>brainlife.io</summary>
          <ul>
            {brainlifePages.map(({ label, href }) => (
              <li key={label}>
                <a href={href} aria-current={label === 'About' ? 'page' : undefined}>{label}</a>
              </li>
            ))}
          </ul>
        </details>
        <a className="btn" href={EXTERNAL_LINKS.PORTAL}>{LABELS.signIn}</a>
      </nav>
    </div>
  );
}
