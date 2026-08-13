import { createElement, useEffect, useMemo } from 'react';
import { Platform } from 'react-native';

const CSS = `
  html, body, #root { height: 100%; margin: 0; }
  #root { display: flex; flex-direction: column; }
  .lg-shell {
    flex: 1;
    min-height: 100%;
    display: grid;
    grid-template-rows: auto 1fr;
    font-family: "SF Pro Display", "Segoe UI", system-ui, sans-serif;
    background:
      radial-gradient(800px 420px at 15% 0%, rgba(187, 20, 44, 0.18), transparent 55%),
      radial-gradient(700px 380px at 90% 10%, rgba(252, 168, 103, 0.1), transparent 50%),
      #140c0d;
    color: #f4f1ea;
  }
  .lg-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 14px 20px;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    background: rgba(0,0,0,0.25);
    backdrop-filter: blur(10px);
  }
  .lg-eyebrow {
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #e8b4b0;
    font-weight: 600;
  }
  .lg-title {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 650;
    letter-spacing: -0.02em;
  }
  .lg-stage {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 28px 16px 40px;
  }
  .lg-phone {
    width: min(390px, calc(100vw - 32px));
    aspect-ratio: 390 / 844;
    max-height: calc(100vh - 150px);
    background: linear-gradient(160deg, #3a2426, #1a1213 40%, #0e0a0a);
    border-radius: 42px;
    padding: 12px;
    box-shadow:
      0 0 0 1px rgba(255,255,255,0.08),
      0 30px 80px rgba(0,0,0,0.55),
      inset 0 1px 0 rgba(255,255,255,0.12);
    position: relative;
  }
  .lg-phone::before {
    content: "";
    position: absolute;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    width: 112px;
    height: 32px;
    background: #050605;
    border-radius: 999px;
    z-index: 5;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,0.06);
    pointer-events: none;
  }
  .lg-screen {
    width: 100%;
    height: 100%;
    border-radius: 30px;
    overflow: hidden;
    background: #fcf9f8;
    position: relative;
    display: flex;
    flex-direction: column;
    box-shadow: 0 0 0 1px #0a0c0b;
  }
  .lg-status {
    flex-shrink: 0;
    height: 50px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding: 0 22px 10px;
    background: #fcf9f8;
    color: #111111;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1;
    position: relative;
    z-index: 4;
    user-select: none;
    pointer-events: none;
  }
  .lg-status .icons {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .lg-status .icons svg { display: block; fill: currentColor; }
  .lg-iframe {
    width: 100%;
    flex: 1;
    min-height: 0;
    border: 0;
    display: block;
    background: #fcf9f8;
  }
  .lg-hint {
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgba(255,255,255,0.45);
    text-align: center;
  }
`;

export function shouldUsePhoneFrame(): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return false;
  if (window.self !== window.top) return false;
  return window.innerWidth > 520;
}

export default function WebPhoneFrame() {
  const src = useMemo(
    () => (typeof window !== 'undefined' ? window.location.href : ''),
    [],
  );

  useEffect(() => {
    const id = 'lumiere-phone-frame';
    if (!document.getElementById(id)) {
      const style = document.createElement('style');
      style.id = id;
      style.textContent = CSS;
      document.head.appendChild(style);
    }
    const prevBg = document.body.style.background;
    document.body.style.background = '#140c0d';
    return () => {
      document.body.style.background = prevBg;
    };
  }, []);

  return createElement(
    'div',
    { className: 'lg-shell' },
    createElement(
      'header',
      { className: 'lg-topbar' },
      createElement(
        'div',
        null,
        createElement('div', { className: 'lg-eyebrow' }, 'LocalGovy · Mobile preview'),
        createElement('h1', { className: 'lg-title' }, 'LUMIÈRE'),
      ),
    ),
    createElement(
      'main',
      { className: 'lg-stage' },
      createElement(
        'div',
        { className: 'lg-phone' },
        createElement(
          'div',
          { className: 'lg-screen' },
          createElement(
            'div',
            { className: 'lg-status', 'aria-hidden': true },
            createElement('span', null, '9:41'),
            createElement('div', {
              className: 'icons',
              dangerouslySetInnerHTML: {
                __html: `
                  <svg width="17" height="12" viewBox="0 0 17 12"><rect x="0" y="8" width="3" height="4" rx="0.6"/><rect x="4.5" y="5" width="3" height="7" rx="0.6"/><rect x="9" y="2.5" width="3" height="9.5" rx="0.6"/><rect x="13.5" y="0" width="3" height="12" rx="0.6"/></svg>
                  <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 9.6a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8Zm0-3.5c1.7 0 3.2.7 4.3 1.7l-1.3 1.3A4.1 4.1 0 0 0 8 8.1c-1.1 0-2.1.4-2.9 1L3.8 7.8A6 6 0 0 1 8 6.1Zm0-3.5c2.7 0 5.1 1.1 6.9 2.8L13.6 6.7A7.7 7.7 0 0 0 8 4.4c-2.1 0-4 .8-5.5 2.2L1.2 5.3A9.9 9.9 0 0 1 8 2.6Z"/></svg>
                  <svg width="27" height="13" viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" stroke-opacity="0.4" stroke-width="1"/><rect x="2" y="2" width="18" height="9" rx="2"/><path d="M25 4.5v4a2 2 0 0 0 0-4Z" fill="currentColor" fill-opacity="0.45"/></svg>
                `,
              },
            }),
          ),
          createElement('iframe', {
            className: 'lg-iframe',
            title: 'LUMIÈRE',
            src,
            allow: 'clipboard-read; clipboard-write',
          }),
        ),
      ),
      createElement('div', { className: 'lg-hint' }, 'Scroll inside the phone'),
    ),
  );
}
