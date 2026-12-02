import '@/features/LandingV3/landing-v3.css';

const STAT_WIDTHS = [
    { val: '78px', lbl: '48px' },
    { val: '96px', lbl: '44px' },
    { val: '82px', lbl: '96px' },
    { val: '54px', lbl: '128px' },
    { val: '112px', lbl: '52px' },
];

const SCALE_TILES = [
    { t: '82%', s: '68%' },
    { t: '88%', s: '62%' },
    { t: '76%', s: '58%' },
    { t: '84%', s: '54%' },
    { t: '72%', s: '74%' },
    { t: '86%', s: '70%' },
    { t: '78%', s: '56%' },
    { t: '62%', s: '50%' },
];

const AXIS_TICKS = [
    { left: '0', w: '78px' },
    { left: '25%', w: '60px' },
    { left: '50%', w: '74px' },
    { left: '75%', w: '76px' },
];

const IMPORT_CHIPS = ['86px', '68px', '64px', '152px', '104px'];
const FORMAT_CHIPS = ['52px', '56px', '96px', '166px', '48px', '54px', '46px'];

export default function Loading() {
    return (
        <div className="lv3 sk-page" aria-busy="true" aria-label="Loading brainlife.io">
            <style>{`
                @keyframes lv3Shimmer {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
                .sk-page {
                    min-height: 100vh;
                    overflow-x: hidden;
                }
                .sk-bar {
                    display: block;
                    position: relative;
                    overflow: hidden;
                    border-radius: 4px;
                    background: color-mix(in srgb, var(--ink) 10%, transparent);
                }
                .sk-bar::after {
                    content: '';
                    position: absolute;
                    inset: 0;
                    transform: translateX(-100%);
                    background: linear-gradient(
                        90deg,
                        transparent 0%,
                        color-mix(in srgb, var(--accent) 16%, transparent) 50%,
                        transparent 100%
                    );
                    animation: lv3Shimmer 1.6s infinite cubic-bezier(0.4, 0, 0.2, 1);
                }
                .sk-hero-bar {
                    background: rgba(238, 243, 246, 0.11);
                }
                .sk-hero-bar::after {
                    background: linear-gradient(
                        90deg,
                        transparent 0%,
                        rgba(59, 159, 208, 0.22) 50%,
                        transparent 100%
                    );
                }
                .sk-accent-bar {
                    background: rgba(59, 159, 208, 0.34);
                }
                .sk-hero-ambient {
                    position: absolute;
                    inset: 0;
                    pointer-events: none;
                    background:
                        radial-gradient(ellipse 55% 85% at 88% 45%, rgba(249, 201, 38, 0.08), transparent 65%),
                        radial-gradient(ellipse 45% 75% at 62% 55%, rgba(229, 117, 54, 0.07), transparent 65%),
                        radial-gradient(ellipse 40% 60% at 38% 40%, rgba(169, 38, 44, 0.05), transparent 65%);
                }
                .sk-pill {
                    border-radius: 999px;
                }
                .sk-btn {
                    border-radius: 6px;
                    height: 44px;
                }
                .sk-nav-btn {
                    border-radius: 6px;
                    height: 36px;
                    border: 1px solid rgba(238, 243, 246, 0.28);
                }
                .sk-mobile-menu {
                    display: none;
                    width: 42px;
                    height: 42px;
                    border-radius: 6px;
                    border: 1px solid rgba(238, 243, 246, 0.28);
                }
                @media (max-width: 760px) {
                    .sk-desktop-nav {
                        display: none !important;
                    }
                    .sk-mobile-menu {
                        display: block;
                    }
                }
                @media (prefers-reduced-motion: reduce) {
                    .sk-bar::after {
                        animation: none;
                        display: none;
                    }
                }
            `}</style>

            {/* Hero Stage matching LandingV3 Hero (bleed / flow-field layout) */}
            <header className="hero">
                <div className="sk-hero-ambient" aria-hidden="true" />

                {/* Top Navigation Band */}
                <div className="site-band">
                    <div className="wrap">
                        <div className="site">
                            <div className="brand" aria-hidden="true">
                                <span
                                    className="sk-bar sk-hero-bar"
                                    style={{ width: '34px', height: '34px', borderRadius: '8px' }}
                                />
                                <span
                                    className="sk-bar sk-hero-bar"
                                    style={{ width: '104px', height: '20px' }}
                                />
                            </div>

                            <span className="sk-bar sk-hero-bar sk-mobile-menu" aria-hidden="true" />

                            <div className="nav sk-desktop-nav" aria-hidden="true">
                                <span className="sk-bar sk-hero-bar" style={{ width: '38px', height: '14px' }} />
                                <span className="sk-bar sk-hero-bar" style={{ width: '62px', height: '14px' }} />
                                <span className="sk-bar sk-hero-bar" style={{ width: '84px', height: '14px' }} />
                                <span className="sk-bar sk-hero-bar" style={{ width: '36px', height: '14px' }} />
                                <span className="sk-bar sk-hero-bar sk-nav-btn" style={{ width: '78px' }} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Hero Copy Block */}
                <div className="wrap">
                    <div className="hero-grid bleed">
                        <div className="copy">
                            {/* Eyebrow */}
                            <span
                                className="sk-bar sk-hero-bar sk-accent-bar"
                                style={{ width: 'min(300px, 75%)', height: '11px' }}
                            />

                            {/* 3-line Headline */}
                            <div style={{ display: 'grid', gap: '10px', marginTop: '16px', maxWidth: '540px' }}>
                                <span
                                    className="sk-bar sk-hero-bar"
                                    style={{ width: '92%', height: 'clamp(1.85rem, 3.2vw + 0.5rem, 3rem)', borderRadius: '6px' }}
                                />
                                <span
                                    className="sk-bar sk-hero-bar"
                                    style={{ width: '84%', height: 'clamp(1.85rem, 3.2vw + 0.5rem, 3rem)', borderRadius: '6px' }}
                                />
                                <span
                                    className="sk-bar sk-hero-bar"
                                    style={{ width: '66%', height: 'clamp(1.85rem, 3.2vw + 0.5rem, 3rem)', borderRadius: '6px' }}
                                />
                            </div>

                            {/* Lede Paragraph */}
                            <div style={{ display: 'grid', gap: '9px', marginTop: '18px', maxWidth: '490px' }}>
                                <span className="sk-bar sk-hero-bar" style={{ width: '100%', height: '15px' }} />
                                <span className="sk-bar sk-hero-bar" style={{ width: '92%', height: '15px' }} />
                                <span className="sk-bar sk-hero-bar" style={{ width: '68%', height: '15px' }} />
                            </div>

                            {/* CTA Buttons */}
                            <div className="cta">
                                <span
                                    className="sk-bar sk-hero-bar sk-accent-bar sk-btn"
                                    style={{ width: '144px', border: '1px solid rgba(59, 159, 208, 0.5)' }}
                                />
                                <span
                                    className="sk-bar sk-hero-bar sk-btn"
                                    style={{ width: '214px', border: '1px solid rgba(238, 243, 246, 0.25)' }}
                                />
                            </div>

                            {/* Flow-Field Caption */}
                            <span
                                className="sk-bar sk-hero-bar"
                                style={{ width: 'min(360px, 85%)', height: '10px', marginTop: '14px' }}
                            />
                        </div>
                    </div>
                </div>

                {/* 4-Color Brand Stripe */}
                <div className="stripe" />
            </header>

            {/* Stats Row & Funding Line */}
            <div className="wrap">
                <div className="stats">
                    {STAT_WIDTHS.map((s, idx) => (
                        <div className="stat" key={idx}>
                            <span className="sk-bar" style={{ width: s.val, height: '28px', borderRadius: '5px' }} />
                            <span className="sk-bar" style={{ width: s.lbl, height: '13px', marginTop: '8px' }} />
                        </div>
                    ))}
                </div>
                <div className="funding">
                    <span className="sk-bar" style={{ width: 'min(370px, 85%)', height: '13px' }} />
                </div>
            </div>

            {/* Measurements Across Scales Section */}
            <section>
                <div className="wrap">
                    <div className="sec-head row">
                        <div style={{ width: '100%', maxWidth: '60ch' }}>
                            <span className="sk-bar sk-accent-bar" style={{ width: '190px', height: '11px' }} />
                            <span
                                className="sk-bar"
                                style={{ width: 'min(520px, 95%)', height: '30px', borderRadius: '6px' }}
                            />
                            <div style={{ display: 'grid', gap: '8px', marginTop: '2px' }}>
                                <span className="sk-bar" style={{ width: '96%', height: '14px' }} />
                                <span className="sk-bar" style={{ width: '74%', height: '14px' }} />
                            </div>
                        </div>
                        <span className="sk-bar" style={{ width: '170px', height: '16px' }} />
                    </div>

                    {/* 8 Square Datatype Tiles */}
                    <div className="scales">
                        <div className="tiles">
                            {SCALE_TILES.map((tile, idx) => (
                                <div className="tile" key={idx}>
                                    <div className="img">
                                        <span className="sk-bar" style={{ width: '100%', height: '100%', borderRadius: 0 }} />
                                    </div>
                                    <span className="sk-bar" style={{ width: tile.t, height: '13px', marginTop: '10px' }} />
                                    <span className="sk-bar" style={{ width: tile.s, height: '10px', marginTop: '5px' }} />
                                </div>
                            ))}
                        </div>

                        {/* Scale Axis */}
                        <div className="axis" aria-hidden="true">
                            {AXIS_TICKS.map((tk, idx) => (
                                <span className="tk" key={idx} style={{ left: tk.left }}>
                                    <span className="sk-bar" style={{ width: tk.w, height: '9px' }} />
                                </span>
                            ))}
                            <span className="tk" style={{ right: 0 }}>
                                <span className="sk-bar" style={{ width: '74px', height: '9px' }} />
                            </span>
                        </div>
                    </div>

                    {/* Import From & Formats Chip Rows */}
                    <div className="sources">
                        <span className="lbl">
                            <span className="sk-bar" style={{ width: '76px', height: '10px' }} />
                        </span>
                        {IMPORT_CHIPS.map((w, idx) => (
                            <span key={idx} className="sk-bar sk-pill" style={{ width: w, height: '28px' }} />
                        ))}
                    </div>
                    <div className="sources">
                        <span className="lbl">
                            <span className="sk-bar" style={{ width: '58px', height: '10px' }} />
                        </span>
                        {FORMAT_CHIPS.map((w, idx) => (
                            <span key={idx} className="sk-bar sk-pill" style={{ width: w, height: '28px' }} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Publications Carousel Band Preview */}
            <section className="band">
                <div className="wrap">
                    <div className="sec-head row">
                        <div style={{ width: '100%', maxWidth: '60ch' }}>
                            <span className="sk-bar sk-accent-bar" style={{ width: '160px', height: '11px' }} />
                            <span
                                className="sk-bar"
                                style={{ width: 'min(480px, 90%)', height: '30px', borderRadius: '6px' }}
                            />
                            <span className="sk-bar" style={{ width: '88%', height: '14px' }} />
                        </div>
                        <span className="sk-bar" style={{ width: '145px', height: '16px' }} />
                    </div>

                    <div className="track" style={{ overflowX: 'hidden' }}>
                        {[0, 1, 2, 3].map((idx) => (
                            <div className="pub" key={idx}>
                                <div className="thumb">
                                    <span
                                        className="sk-bar sk-hero-bar"
                                        style={{ width: '100%', height: '100%', borderRadius: 0 }}
                                    />
                                </div>
                                <div className="body">
                                    <span className="sk-bar" style={{ width: '88%', height: '16px' }} />
                                    <span className="sk-bar" style={{ width: '64%', height: '16px' }} />
                                    <span className="sk-bar" style={{ width: '100%', height: '12px', marginTop: '4px' }} />
                                    <span className="sk-bar" style={{ width: '82%', height: '12px' }} />
                                    <span className="sk-bar" style={{ width: '52%', height: '11px', marginTop: '6px' }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
