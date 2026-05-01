"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

/* ─── tiny hook: animate counter ─── */
function useCounter(target: number, duration = 1800) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      observer.disconnect();
      let start = 0;
      const step = Math.ceil(target / (duration / 16));
      const id = setInterval(() => {
        start = Math.min(start + step, target);
        setVal(start);
        if (start >= target) clearInterval(id);
      }, 16);
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);
  return { val, ref };
}

/* ─── Stat card ─── */
function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { val, ref } = useCounter(value);
  return (
    <div className="lp-stat-card">
      <span ref={ref} className="lp-stat-num">{val}{suffix}</span>
      <span className="lp-stat-label">{label}</span>
    </div>
  );
}

/* ─── Step card ─── */
function Step({ n, icon, title, desc }: { n: number; icon: string; title: string; desc: string }) {
  return (
    <div className="lp-step">
      <div className="lp-step-num">{n}</div>
      <div className="lp-step-icon">{icon}</div>
      <h3 className="lp-step-title">{title}</h3>
      <p className="lp-step-desc">{desc}</p>
    </div>
  );
}

/* ─── Feature card ─── */
function Feature({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div className="lp-feature">
      <span className="lp-feature-icon">{icon}</span>
      <h3 className="lp-feature-title">{title}</h3>
      <p className="lp-feature-desc">{desc}</p>
    </div>
  );
}

/* ─── Team member ─── */
function TeamMember({ name, role, emoji, isFounder }: { name: string; role: string; emoji: string; isFounder?: boolean }) {
  return (
    <div className={`lp-team-card ${isFounder ? "lp-team-card--founder" : ""}`}>
      {isFounder && <div className="lp-founder-badge">👑 Founder</div>}
      <div className="lp-team-avatar">{emoji}</div>
      <div className="lp-team-name">{name}</div>
      <div className="lp-team-role">{role}</div>
    </div>
  );
}

/* ─── Review card ─── */
const REVIEWS = [
  {
    type: "customer",
    name: "Riya Sharma",
    tag: "B.Tech Student, IIIT Bhopal",
    avatar: "👩‍🎓",
    stars: 5,
    text: "I used to waste 40 minutes every morning at the print shop. With Printable I just scan, upload and walk in — my prints are ready before I even reach the counter. Absolute game-changer!",
  },
  {
    type: "customer",
    name: "Arjun Mehta",
    tag: "MBA Student",
    avatar: "👨‍💼",
    stars: 5,
    text: "No more WhatsApp-ing files to random numbers. The PDF preview feature saved me from a huge assignment printing mistake. Pricing is transparent — exactly what students need.",
  },
  {
    type: "customer",
    name: "Priya Verma",
    tag: "Working Professional",
    avatar: "👩‍💻",
    stars: 4,
    text: "I needed urgent prints during lunch break. Ordered from my desk, paid online, picked up in 5 minutes. The live order tracking is super reassuring. Highly recommend!",
  },
  {
    type: "vendor",
    name: "Ramesh Print Works",
    tag: "Print Shop Owner, Bhopal",
    avatar: "🖨️",
    stars: 5,
    text: "Before Printable I had 10 students shouting orders at the same time. Now every job comes in digitally with all settings pre-filled. I just click print. My revenue has gone up 30% and stress has gone down 80%.",
  },
  {
    type: "vendor",
    name: "Sunil Copy Center",
    tag: "Print Agent, College Campus",
    avatar: "🏪",
    stars: 5,
    text: "The vendor dashboard is so simple. I can see all pending orders at a glance, confirm them, and mark done. Digital payments mean no change-making headaches. This is the future of print shops.",
  },
  {
    type: "vendor",
    name: "Kavita Stationery",
    tag: "Shop Owner, MP Nagar",
    avatar: "📋",
    stars: 4,
    text: "Setting up was very easy — I just display the QR code and customers do everything themselves. Fewer errors, faster service. My regular customers love it and I am getting new ones too.",
  },
];

function Review({ name, tag, avatar, stars, text, type }: typeof REVIEWS[0]) {
  return (
    <div className={`lp-review-card lp-review-card--${type}`}>
      <div className="lp-review-type">{type === "customer" ? "👤 Customer" : "🏪 Vendor"}</div>
      <div className="lp-review-stars">{"★".repeat(stars)}{"☆".repeat(5 - stars)}</div>
      <p className="lp-review-text">&ldquo;{text}&rdquo;</p>
      <div className="lp-review-author">
        <span className="lp-review-avatar">{avatar}</span>
        <div>
          <div className="lp-review-name">{name}</div>
          <div className="lp-review-tag">{tag}</div>
        </div>
      </div>
    </div>
  );
}

/* ─── Screenshot Gallery ─── */
/* ── Data ── */
const CUSTOMER_SCREENS = [
  { src: "/screenshots/screen-01.png", step: 1,  label: "Home",              desc: "QR code scan entry point — customers land here after scanning the shop's QR code." },
  { src: "/screenshots/screen-02.png", step: 2,  label: "Select Files",      desc: "Choose files to print — from local storage, Google Drive, or photo library." },
  { src: "/screenshots/screen-03.png", step: 3,  label: "Media Sources",     desc: "Seamlessly pick from multiple sources: Drive, local files, or device library." },
  { src: "/screenshots/screen-04.png", step: 4,  label: "File Browser",      desc: "Internal file browser opens for quick document selection." },
  { src: "/screenshots/screen-05.png", step: 5,  label: "Uploaded Files",    desc: "Preview all uploaded files before proceeding — no surprises." },
  { src: "/screenshots/screen-06.png", step: 6,  label: "Document Preview",  desc: "Full page-by-page preview of the uploaded document." },
  { src: "/screenshots/screen-07.png", step: 7,  label: "Print Settings",    desc: "Choose B&W or Color, single/double-sided, and print orientation." },
  { src: "/screenshots/screen-08.png", step: 8,  label: "Copies & Options",  desc: "Fine-tune copy count, page range, and final print configuration." },
  { src: "/screenshots/screen-09.png", step: 9,  label: "Checkout",          desc: "Transparent price breakdown with UPI, card, and wallet payment options." },
  { src: "/screenshots/screen-10.png", step: 10, label: "Order History",     desc: "Confirmed order with unique tracking ID — monitor status anytime." },
];

const VENDOR_SCREENS = [
  { src: "/screenshots/screen-11.png", step: 1, label: "Dashboard Overview", desc: "Real-time analytics: total revenue, orders processed, and shop performance at a glance." },
  { src: "/screenshots/screen-12.png", step: 2, label: "Order History",      desc: "Complete log of all past orders — searchable and filterable by date or status." },
  { src: "/screenshots/screen-13.png", step: 3, label: "Print Queue",        desc: "Live queue of incoming jobs — see file details, settings, and trigger printing instantly." },
  { src: "/screenshots/screen-14.png", step: 4, label: "Final Overview",     desc: "Comprehensive summary view of shop operations, daily stats, and revenue trends." },
];

const ALL_SCREENS = [
  ...CUSTOMER_SCREENS.map(s => ({ ...s, type: "Customer" as const })),
  ...VENDOR_SCREENS.map(s => ({ ...s, type: "Vendor" as const })),
];

/* ── Phone Frame wrapper ── */
function PhoneFrame({ src, alt, onClick, step, label, desc, index }: {
  src: string; alt: string; onClick: () => void;
  step: number; label: string; desc: string; index: number;
}) {
  return (
    <div className="glr-phone-col" style={{ animationDelay: `${index * 60}ms` }}>
      <button className="glr-phone-btn" onClick={onClick} title={`View: ${label}`}>
        <div className="glr-phone-frame">
          <div className="glr-phone-notch" />
          <img src={src} alt={alt} className="glr-phone-img" />
          <div className="glr-phone-hover">
            <span className="glr-zoom-icon">🔍</span>
          </div>
        </div>
      </button>
      <div className="glr-phone-caption">
        <span className="glr-step-badge">Step {step}</span>
        <strong className="glr-cap-label">{label}</strong>
        <p className="glr-cap-desc">{desc}</p>
      </div>
    </div>
  );
}

/* ── Desktop Frame wrapper ── */
function DesktopFrame({ src, alt, onClick, step, label, desc, index }: {
  src: string; alt: string; onClick: () => void;
  step: number; label: string; desc: string; index: number;
}) {
  return (
    <div className="glr-desk-col" style={{ animationDelay: `${index * 80}ms` }}>
      <button className="glr-desk-btn" onClick={onClick} title={`View: ${label}`}>
        <div className="glr-desk-frame">
          <div className="glr-desk-bar">
            <span /><span /><span />
            <div className="glr-desk-url">printable.in/vendor</div>
          </div>
          <img src={src} alt={alt} className="glr-desk-img" />
          <div className="glr-phone-hover">
            <span className="glr-zoom-icon">🔍</span>
          </div>
        </div>
      </button>
      <div className="glr-phone-caption">
        <span className="glr-step-badge glr-step-badge--vendor">Screen {step}</span>
        <strong className="glr-cap-label">{label}</strong>
        <p className="glr-cap-desc">{desc}</p>
      </div>
    </div>
  );
}

/* ── Lightbox ── */
function Lightbox({ screens, activeIndex, onClose, onPrev, onNext }: {
  screens: typeof ALL_SCREENS; activeIndex: number;
  onClose: () => void; onPrev: () => void; onNext: () => void;
}) {
  const s = screens[activeIndex];
  return (
    <div className="lp-lightbox" onClick={onClose}>
      <div className="lp-lightbox-inner" onClick={e => e.stopPropagation()}>
        <button className="lp-lb-close" onClick={onClose}>✕</button>
        <button className="lp-lb-nav lp-lb-nav--prev" onClick={onPrev}>‹</button>
        <img src={s.src} alt={s.label} className={`lp-lb-img ${s.type === "Vendor" ? "lp-lb-img--wide" : ""}`} />
        <button className="lp-lb-nav lp-lb-nav--next" onClick={onNext}>›</button>
        <div className="lp-lb-caption">
          <span className={`lp-gallery-type ${s.type === "Vendor" ? "lp-gallery-type--vendor" : ""}`}>
            {s.type === "Customer" ? "👤 Customer" : "🖨️ Vendor"}
          </span>
          <span>{s.label} — {s.desc}</span>
          <span className="lp-lb-counter">{activeIndex + 1} / {screens.length}</span>
        </div>
      </div>
    </div>
  );
}

/* ── GallerySection ── */
function GallerySection() {
  const [lightboxScreens, setLightboxScreens] = useState<typeof ALL_SCREENS | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const openLightbox = (screens: typeof ALL_SCREENS, idx: number) => {
    setLightboxScreens(screens);
    setActiveIndex(idx);
  };
  const closeLightbox = () => setLightboxScreens(null);
  const prev = () => lightboxScreens && setActiveIndex(i => (i - 1 + lightboxScreens.length) % lightboxScreens.length);
  const next = () => lightboxScreens && setActiveIndex(i => (i + 1) % lightboxScreens.length);

  return (
    <>
      {/* ── Customer Journey ── */}
      <div className="glr-section-header">
        <div className="glr-section-pill glr-section-pill--customer">📱 Customer Journey</div>
        <h3 className="glr-section-title">10 Screens · From QR Scan to Order Placed</h3>
        <p className="glr-section-sub">Every step a customer takes — scan, upload, configure, pay, and track.</p>
      </div>
      <div className="glr-phone-grid">
        {CUSTOMER_SCREENS.map((s, i) => (
          <PhoneFrame
            key={s.src} {...s} alt={s.label} index={i}
            onClick={() => openLightbox(ALL_SCREENS, i)}
          />
        ))}
      </div>

      <div className="glr-divider" />

      {/* ── Vendor Dashboard ── */}
      <div className="glr-section-header">
        <div className="glr-section-pill glr-section-pill--vendor">🖨️ Vendor Dashboard</div>
        <h3 className="glr-section-title">4 Screens · Full Shop Management</h3>
        <p className="glr-section-sub">Everything the print agent needs — analytics, queue, history, and overview.</p>
      </div>
      <div className="glr-desk-grid">
        {VENDOR_SCREENS.map((s, i) => (
          <DesktopFrame
            key={s.src} {...s} alt={s.label} index={i}
            onClick={() => openLightbox(ALL_SCREENS, CUSTOMER_SCREENS.length + i)}
          />
        ))}
      </div>

      {/* Lightbox */}
      {lightboxScreens && (
        <Lightbox
          screens={lightboxScreens}
          activeIndex={activeIndex}
          onClose={closeLightbox}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  );
}


export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="lp-root">
      {/* ── NAV ── */}
      <nav className={`lp-nav ${scrolled ? "lp-nav--scrolled" : ""}`}>
        <div className="lp-nav-inner">
          <button onClick={() => scrollTo("hero")} className="lp-logo">
            Print<span>able</span>
          </button>
          <div className="lp-nav-links">
            {["problem","solution","how","features","reviews","gallery","about","contact"].map(id => (
              <button key={id} onClick={() => scrollTo(id)} className="lp-nav-link">
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}

          </div>
          <button className="lp-hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
        {menuOpen && (
          <div className="lp-mobile-menu">
            {["problem","solution","how","features","reviews","gallery","about","contact"].map(id => (
              <button key={id} onClick={() => scrollTo(id)} className="lp-mobile-link">
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}

          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="hero" className="lp-hero">
        <div className="lp-hero-bg" />
        <div className="lp-hero-glow lp-hero-glow--1" />
        <div className="lp-hero-glow lp-hero-glow--2" />
        <div className="lp-hero-content">
          <div className="lp-badge">🎓 Built by IIIT Bhopal Students</div>
          <h1 className="lp-hero-title">
            Printing, Finally<br />
            <span className="lp-hero-accent">Reinvented.</span>
          </h1>
          <p className="lp-hero-sub">
            Scan a QR code. Upload your file. Done. No queues, no confusion —
            just smart, automated printing for the modern world.
          </p>
          <div className="lp-hero-actions">
            <button onClick={() => scrollTo("how")} className="lp-btn-primary">See How It Works →</button>
            <button onClick={() => scrollTo("reviews")} className="lp-btn-ghost">Read Reviews</button>
          </div>
          <div className="lp-hero-stats">
            <Stat value={3} suffix=" steps" label="To print" />
            <Stat value={90} suffix="%" label="Time saved" />
            <Stat value={0} suffix=" queues" label="No waiting" />
          </div>
        </div>
        <div className="lp-hero-visual">
          <div className="lp-phone-mockup">
            <div className="lp-phone-screen">
              <div className="lp-phone-qr">
                <div className="lp-qr-inner">
                  {[1,0,1,1,0,0,1,0,1,1,1,0,0,1,0,1,0,1,1,0,1,1,0,1,0].map((on,i)=>(
                    <div key={i} className={`lp-qr-dot ${on ? "lp-qr-dot--on" : ""}`} />
                  ))}
                </div>
              </div>
              <div className="lp-phone-label">Scan to Print</div>
              <div className="lp-phone-status">✅ Shop Open</div>
            </div>
          </div>
          <img src="/hero-illustration.png" alt="QR Print Shop" className="lp-hero-img" />
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section id="problem" className="lp-section lp-section--alt">
        <div className="lp-container">
          <div className="lp-section-tag">The Problem</div>
          <h2 className="lp-section-title">Print Shops Are Stuck in 2005</h2>
          <p className="lp-section-sub">Every student and professional knows this frustration.</p>
          <div className="lp-problem-grid">
            {[
              { icon: "⏳", title: "Long Queues", desc: "Standing in line for 30+ minutes just to hand over a USB drive." },
              { icon: "📂", title: "File Transfer Chaos", desc: "WhatsApp-ing files, USB drives, email attachments — all error-prone and slow." },
              { icon: "💬", title: "Manual Negotiation", desc: "Explaining print settings verbally leads to mistakes and reprints." },
              { icon: "💸", title: "Opaque Pricing", desc: "No clear pricing upfront — customers often overpay or get surprised." },
            ].map(p => (
              <div key={p.title} className="lp-problem-card">
                <span className="lp-problem-icon">{p.icon}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLUTION ── */}
      <section id="solution" className="lp-section">
        <div className="lp-container">
          <div className="lp-solution-wrap">
            <div className="lp-solution-text">
              <div className="lp-section-tag">Our Solution</div>
              <h2 className="lp-section-title lp-section-title--left">One QR Code.<br />Infinite Simplicity.</h2>
              <p className="lp-solution-desc">
                Printable replaces the chaos of traditional print shops with a fully automated, QR-driven workflow. 
                Customers scan, configure, and pay — all on their own phone. The print agent receives a ready-to-print 
                job with a single click.
              </p>
              <ul className="lp-solution-points">
                <li>✅ No USB drives or file transfers via chat</li>
                <li>✅ Automated pricing — no haggling</li>
                <li>✅ Real-time order tracking</li>
                <li>✅ Digital payments built in</li>
                <li>✅ Print agent dashboard — one-click operations</li>
              </ul>
              <Link href="/upload" className="lp-btn-primary lp-btn-primary--sm">Experience It Live →</Link>
            </div>
            <div className="lp-solution-visual">
              <div className="lp-flow">
                {["📱 Customer Scans QR", "📄 Uploads & Configures", "💳 Pays Online", "🖨️ Agent Clicks Print", "✅ Order Done"].map((s, i) => (
                  <div key={i} className="lp-flow-step">
                    <div className="lp-flow-dot" />
                    <span>{s}</span>
                    {i < 4 && <div className="lp-flow-line" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" className="lp-section lp-section--alt">
        <div className="lp-container">
          <div className="lp-section-tag">How It Works</div>
          <h2 className="lp-section-title">See It In Action</h2>
          <p className="lp-section-sub">A seamless experience for both customers and print vendors — from scan to delivery.</p>

          {/* Step pills */}
          <div className="lp-steps-grid" style={{marginBottom: "3rem"}}>
            <Step n={1} icon="📷" title="Scan the QR Code" desc="Every print shop has a unique QR code at the counter. Scan it with any smartphone camera — no app download needed." />
            <Step n={2} icon="📄" title="Upload &amp; Configure" desc="Upload your PDF, choose B&amp;W or Color, select pages &amp; copies, and see the price auto-calculated instantly." />
            <Step n={3} icon="🖨️" title="Pay &amp; It Prints" desc="Pay securely online. The vendor's dashboard shows your job instantly — one click and it's done." />
          </div>

          {/* Screenshot tabs */}
          <div className="lp-demo-tabs">
            <div className="lp-demo-tab-btns">
              <button
                id="tab-customer"
                className="lp-demo-tab-btn lp-demo-tab-btn--active"
                onClick={() => {
                  document.getElementById('panel-customer')!.style.display = 'block';
                  document.getElementById('panel-vendor')!.style.display = 'none';
                  document.getElementById('tab-customer')!.classList.add('lp-demo-tab-btn--active');
                  document.getElementById('tab-vendor')!.classList.remove('lp-demo-tab-btn--active');
                }}
              >
                📱 Customer View
              </button>
              <button
                id="tab-vendor"
                className="lp-demo-tab-btn"
                onClick={() => {
                  document.getElementById('panel-vendor')!.style.display = 'block';
                  document.getElementById('panel-customer')!.style.display = 'none';
                  document.getElementById('tab-vendor')!.classList.add('lp-demo-tab-btn--active');
                  document.getElementById('tab-customer')!.classList.remove('lp-demo-tab-btn--active');
                }}
              >
                🖨️ Vendor Dashboard
              </button>
            </div>

            <div id="panel-customer" className="lp-demo-panel">
              <div className="lp-demo-panel-text">
                <h3>Customer Experience</h3>
                <p>After scanning the QR code, customers land on a clean web page where they can upload their file, set print options, preview the document, and pay — all in under 2 minutes.</p>
                <ul className="lp-demo-points">
                  <li>✅ Upload PDF directly from phone</li>
                  <li>✅ Pick B&amp;W / Color, pages, copies</li>
                  <li>✅ See live price before paying</li>
                  <li>✅ Pay via UPI, card or wallet</li>
                  <li>✅ Get an order ID to track status</li>
                </ul>
              </div>
            </div>

            <div id="panel-vendor" className="lp-demo-panel" style={{display: "none"}}>
              <div className="lp-demo-panel-text">
                <h3>Vendor Dashboard</h3>
                <p>Print agents get a clean, distraction-free dashboard showing all incoming orders. Every job has file, settings, and customer info pre-filled — just click Print Now.</p>
                <ul className="lp-demo-points">
                  <li>✅ See all pending orders at a glance</li>
                  <li>✅ File &amp; print settings pre-filled</li>
                  <li>✅ One-click Print Now button</li>
                  <li>✅ Mark orders complete instantly</li>
                  <li>✅ Digital payments — no cash handling</li>
                </ul>
              </div>
              <div className="lp-demo-panel-img">
                <img src="/vendor-dashboard-screenshot.png" alt="Vendor dashboard screenshot" className="lp-screenshot lp-screenshot--desktop" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="lp-section">
        <div className="lp-container">
          <div className="lp-section-tag">Features</div>
          <h2 className="lp-section-title">Everything You Need</h2>
          <div className="lp-features-grid">
            <Feature icon="🔳" title="QR-Based Entry" desc="Each shop gets a unique QR code — no app download required, works in any browser." />
            <Feature icon="📑" title="PDF Preview" desc="Customers preview their document before printing to avoid costly mistakes." />
            <Feature icon="⚙️" title="Smart Print Config" desc="Select pages, copies, color mode, single/double-sided — all with an intuitive UI." />
            <Feature icon="💰" title="Auto Pricing" desc="Transparent, auto-calculated pricing based on selections. No surprises." />
            <Feature icon="🔔" title="Live Order Tracking" desc="Unique order IDs let customers track their job status in real time." />
            <Feature icon="📊" title="Agent Dashboard" desc="Print agents see all pending jobs, can confirm, print, and mark complete with one tap." />
            <Feature icon="💳" title="Digital Payments" desc="Integrated payment gateway — UPI, cards, wallets all supported." />
            <Feature icon="🌙" title="Dark Mode" desc="Comfortable UI in any lighting condition, especially for late-night students." />
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section id="reviews" className="lp-section lp-section--alt">
        <div className="lp-container">
          <div className="lp-section-tag">Testimonials</div>
          <h2 className="lp-section-title">What People Are Saying</h2>
          <p className="lp-section-sub">Real feedback from students, professionals, and print shop owners.</p>
          <div className="lp-reviews-tabs">
            <div className="lp-reviews-group">
              <div className="lp-reviews-group-label"> Customer Reviews</div>
              <div className="lp-reviews-grid">
                {REVIEWS.filter(r => r.type === "customer").map(r => (
                  <Review key={r.name} {...r} />
                ))}
              </div>
            </div>
            <div className="lp-reviews-group">
              <div className="lp-reviews-group-label"> Vendor Reviews</div>
              <div className="lp-reviews-grid">
                {REVIEWS.filter(r => r.type === "vendor").map(r => (
                  <Review key={r.name} {...r} />
                ))}
              </div>
            </div>
          </div>

          {/* ── VIDEO TESTIMONIALS ── */}
          <div className="lp-video-section">
            <div className="lp-reviews-group-label" style={{marginTop:"3rem"}}>🎥 Video Testimonials</div>
            <p className="lp-video-intro">
              Watch real users and print shop owners share their experience with Printable.
            </p>
            <div className="lp-video-grid">

              <div className="lp-video-card">
                <div className="lp-video-wrap">
                  <iframe src="https://www.youtube.com/embed/NRXZ4vUNBg4"
                    title="Customer Review – Kunal Sharma"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen className="lp-video-iframe" />
                </div>
                <div className="lp-video-meta">
                  <span className="lp-video-type lp-video-type--customer">👤 Customer</span>
                  <div className="lp-video-reviewer">Kunal Sharma</div>
                  <div className="lp-video-tag">B.Tech Student, IES University  Bhopal</div>
                  <p className="lp-video-caption">&ldquo;Saved me 40 minutes every day. Must-have for every student.&rdquo;</p>
                </div>
              </div>

              <div className="lp-video-card">
                <div className="lp-video-wrap">
                  <iframe src="https://www.youtube.com/embed/8sZxb3AzlsU"
                    title="Customer Review – Satyam Sharma "
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen className="lp-video-iframe" />
                </div>
                <div className="lp-video-meta">
                  <span className="lp-video-type lp-video-type--customer">👤 Customer</span>
                  <div className="lp-video-reviewer">Satyam Sharma</div>
                  <div className="lp-video-tag">MBA Student</div>
                  <p className="lp-video-caption">&ldquo;No more WhatsApp files. Just scan and print. That&apos;s it.&rdquo;</p>
                </div>
              </div>

              <div className="lp-video-card">
                <div className="lp-video-wrap">
                  <iframe src="https://www.youtube.com/embed/ykGhg2xWY6k"
                    title="Vendor Review – Yadav Print Works"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen className="lp-video-iframe" />
                </div>
                <div className="lp-video-meta">
                  <span className="lp-video-type lp-video-type--vendor">🖨️ Vendor</span>
                  <div className="lp-video-reviewer">Yadav Print Works</div>
                  <div className="lp-video-tag">Shop Owner, Bhopal</div>
                  <p className="lp-video-caption">&ldquo;Fast and easy to use. The dashboard is incredibly simple.&rdquo;</p>
                </div>
              </div>

              {/* <div className="lp-video-card">
                <div className="lp-video-wrap">
                  <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1"
                    title="Vendor Review – Sunil Copy Center"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen className="lp-video-iframe" />
                </div>
                <div className="lp-video-meta">
                  <span className="lp-video-type lp-video-type--vendor">🖨️ Vendor</span>
                  <div className="lp-video-reviewer">Sunil Copy Center</div>
                  <div className="lp-video-tag">Print Agent, Campus</div>
                  <p className="lp-video-caption">&ldquo;This is the future of print shops. Can&apos;t imagine going back.&rdquo;</p>
                </div>
              </div> */}

            </div>
          </div>

        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="lp-section lp-section--dark">
        <div className="lp-container">
          <div className="lp-section-tag lp-section-tag--light">About Us</div>
          <h2 className="lp-section-title lp-section-title--white">Built by Students,<br />For Everyone.</h2>
          <p className="lp-about-intro">
            We are a team of <strong className="lp-iiit-highlight">eight passionate engineers</strong> from{" "}
            <strong className="lp-iiit-highlight">IIIT Bhopal</strong> who got tired of wasting time at 
            the campus print shop. What started as a shared frustration became a mission — to modernize 
            printing for colleges, offices, and beyond.
          </p>
          <div className="lp-team-grid">
            <TeamMember name="Darsh Dave" role="Founder & Product Vision" emoji="🚀" isFounder />
            <TeamMember name="Shashank Agarwal" role="System Engineer & Co-Founder" emoji="🖥️" />
            <TeamMember name="Abhay Jadon" role="CTO & Co-Founder" emoji="⚙️" />
            <TeamMember name="Anish Kumar" role="Software Developer & Co-Founder" emoji="🎨" />
            <TeamMember name="Aayush Sharma" role="Software Developer & Co-Founder" emoji="💻" />
            <TeamMember name="MD. Kaif Siddique" role="CMO & Co-Founder" emoji="📣" />
            <TeamMember name="Shashank" role="CFO & Co-Founder" emoji="💰" />
            <TeamMember name="Soham Kulkarni" role="COO & Co-Founder" emoji="📊" />
          </div>
          <div className="lp-iiit-badge">
            <span className="lp-iiit-icon">🎓</span>
            <div>
              <div className="lp-iiit-name">Indian Institute of Information Technology, Bhopal</div>
              <div className="lp-iiit-sub">Where the idea was born — out of real campus frustration.</div>
            </div>
          </div>
          <div className="lp-mission">
            <h3>Our Mission</h3>
            <p>
              To eliminate every friction point in the printing process — from file transfer to payment — 
              and make printing as effortless as sending a WhatsApp message. We believe technology should 
              solve real, everyday problems, not just complex enterprise ones.
            </p>
          </div>
        </div>
      </section>
      {/* ── SCREENSHOT GALLERY ── */}
      <section id="gallery" className="lp-section">
        <div className="lp-container">
          <div className="lp-section-tag">App Gallery</div>
          <h2 className="lp-section-title">See Every Screen</h2>
          <p className="lp-section-sub">
            A full walkthrough of the Printable app — customer & vendor views. Click any screenshot to enlarge.
          </p>
          <GallerySection />
        </div>
      </section>

      {/* ── INVESTOR CTA ── */}
      <section className="lp-section lp-section--green">
        <div className="lp-container lp-investor">
          <div className="lp-section-tag lp-section-tag--white">For Investors</div>
          <h2 className="lp-investor-title">Back the Future of Print</h2>
          <p className="lp-investor-sub">
            ₹4,000 Cr+ Indian print market. Fragmented, offline, ripe for disruption.<br />
            We have the product, the team, and the vision.
          </p>
          <div className="lp-investor-stats">
            {[
              { v: "₹4000 Cr+", l: "Indian Print Market" },
              { v: "500M+", l: "Print Orders Annually" },
              { v: "~0%", l: "Currently Digitized" },
            ].map(s => (
              <div key={s.l} className="lp-inv-stat">
                <div className="lp-inv-val">{s.v}</div>
                <div className="lp-inv-lbl">{s.l}</div>
              </div>
            ))}
          </div>
          <button onClick={() => scrollTo("contact")} className="lp-btn-white">
            Get in Touch →
          </button>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="lp-section">
        <div className="lp-container">
          <div className="lp-section-tag">Contact</div>
          <h2 className="lp-section-title">Let's Talk</h2>
          <p className="lp-section-sub">Investors, partners, or just curious? We'd love to hear from you.</p>
          <div className="lp-contact-wrap">
            <div className="lp-contact-info">
              <h3>Reach Us</h3>
              <div className="lp-contact-item">📧 <a href="mailto:t23u02008@iiitbhopal.ac.in">23u02008@iiitbhopal.ac.in</a></div>
              <div className="lp-contact-item">📍 IIIT Bhopal, Madhya Pradesh, India</div>
              <div className="lp-contact-note">
                We respond within 24 hours. For investor inquiries, please mention "Investment" in the subject.
              </div>
            </div>
            <div className="lp-contact-form-wrap">
              {sent ? (
                <div className="lp-form-success">
                  <div className="lp-success-icon">✅</div>
                  <h3>Message Sent!</h3>
                  <p>We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="lp-form">
                  <div className="lp-form-group">
                    <label htmlFor="cf-name">Your Name</label>
                    <input id="cf-name" type="text" placeholder="John Doe" required
                      value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                  </div>
                  <div className="lp-form-group">
                    <label htmlFor="cf-email">Email Address</label>
                    <input id="cf-email" type="email" placeholder="john@example.com" required
                      value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                  </div>
                  <div className="lp-form-group">
                    <label htmlFor="cf-msg">Message</label>
                    <textarea id="cf-msg" rows={4} placeholder="Tell us about your interest..." required
                      value={form.msg} onChange={e => setForm(f => ({ ...f, msg: e.target.value }))} />
                  </div>
                  <button type="submit" className="lp-btn-primary lp-btn-primary--full">Send Message →</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="lp-footer">
        <div className="lp-footer-inner">
          <div className="lp-footer-brand">
            <span className="lp-logo">Print<span>able</span></span>
            <p>Automating printing, one QR code at a time.</p>
          </div>
          <div className="lp-footer-links">
            {["problem","solution","how","features","reviews","about","contact"].map(id => (
              <button key={id} onClick={() => scrollTo(id)} className="lp-footer-link">
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            ))}
          </div>
          <div className="lp-footer-bottom">
            <span>© 2026 Printable. Built with ❤️ at IIIT Bhopal.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
