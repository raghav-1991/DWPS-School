import React, { useState, useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { NAV, FOOTER_COLS, ENQUIRY_URL } from "../data/site.js";
import { useReveal } from "./ui.jsx";
import { cx } from "../lib/assets.js";

const Logo = ({ compact }) => (
  <Link to="/" className={cx("logo", compact && "logo--compact")} aria-label="Delhi World Public School — home">
    <img className="logo__full" src="/dwps-logo.png"
      alt="Delhi World Public School — under the aegis of Delhi World Foundation, CBSE affiliation no. 831712" />
    <img className="logo__crest" src="/dwps-crest.png" alt="Delhi World Public School crest" />
  </Link>
);

function AnnouncementBar() {
  const text = "ADMISSIONS OPEN 2027–28  ·  Admissions are now open for the Academic Year 2027–28. Submit the enquiry form or contact our Admissions Office: 9611360631 | 9611457761  ·  ";
  return (
    <div className="ann">
      <span className="ann__badge">Admissions 2027–28</span>
      <div className="ann__viewport"><div className="ann__track">{[0, 1].map((i) => <span key={i} className="ann__item">{text}</span>)}</div></div>
      <a className="ann__cta" href={ENQUIRY_URL} target="_blank" rel="noopener noreferrer">Enquire Now →</a>
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(null);
  const [mobile, setMobile] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setMobile(false); setOpen(null); }, [loc.pathname]);

  return (
    <header className={cx("hdr", scrolled && "hdr--compact")}>
      <div className="hdr__inner">
        <Logo compact={scrolled} />
        <nav className="hdr__nav" onMouseLeave={() => setOpen(null)}>
          {NAV.map((n) => (
            <div key={n.label} className="navitem" onMouseEnter={() => setOpen(n.menu ? n.label : null)}>
              <NavLink to={n.to} className={({ isActive }) => cx("navlink", isActive && "is-active")}>
                {n.label}{n.menu && <i className="navlink__caret" />}
              </NavLink>
              {n.menu && open === n.label && (
                <div className="mega">
                  {n.menu.map((col) => (
                    <div key={col.h} className="mega__col">
                      <p className="mega__h">{col.h}</p>
                      {col.items.map(([label, to]) => <Link key={label + to} to={to} className="mega__link">{label}</Link>)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="hdr__actions">
          <Link to="/admissions" className="btn btn--green hdr__adm">Admissions 2027–28</Link>
          <button className="iconbtn hamb" aria-label="Menu" onClick={() => setMobile(true)}>
            <svg width="22" height="22" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>
          </button>
        </div>
      </div>

      {mobile && (
        <div className="msheet" role="dialog" aria-modal="true">
          <div className="msheet__top">
            <Logo />
            <button className="iconbtn" aria-label="Close" onClick={() => setMobile(false)}>
              <svg width="22" height="22" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>
            </button>
          </div>
          <nav className="msheet__nav">
            {NAV.map((n) => <Link key={n.label} to={n.to} className="msheet__link">{n.label}</Link>)}
          </nav>
          <div className="msheet__cta">
            <Link to="/admissions" className="btn btn--green">Admissions 2027–28</Link>
            <a href={ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--outline-green">Enquire Now</a>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="ft">
      <div className="ft__top">
        <div className="ft__brand">
          <div className="ftlogo">
            <img className="ftlogo__crest" src="/dwps-crest.png" alt="Delhi World Public School crest" />
            <div className="ftlogo__text"><strong>Delhi World Public School</strong><span>Under the aegis of Delhi World Foundation · CBSE 831712</span></div>
          </div>
          <p className="ft__tag">A future-ready school where education, character, technology, creativity and excellence come together.</p>
          <a href={ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--gold">Admissions 2027–28</a>
          <div className="ft__social">{["Instagram", "Facebook", "YouTube"].map((s) => <a key={s} href="#" className="ft__soc">{s}</a>)}</div>
        </div>
        {FOOTER_COLS.map((c) => (
          <div key={c.h} className="ft__col">
            <p className="ft__h">{c.h}</p>
            {c.items.map(([label, to]) => <Link key={label + to} to={to} className="ft__link">{label}</Link>)}
          </div>
        ))}
        <div className="ft__col">
          <p className="ft__h">Contact</p>
          <p className="ft__addr">DWPS campus, city (editable placeholder).</p>
          <a href="tel:9611360631" className="ft__link">9611360631</a>
          <a href="tel:9611457761" className="ft__link">9611457761</a>
          <p className="ft__addr">Office hours: Mon–Sat, 8:00–16:00</p>
        </div>
      </div>
      <div className="ft__bottom">
        <span>© {new Date().getFullYear()} Delhi World Public School</span>
        <div className="ft__legal"><a href="#">Privacy Policy</a><a href="#">Terms & Conditions</a><Link to="/mandatory-disclosure">Mandatory Disclosure</Link></div>
      </div>
    </footer>
  );
}

export function Breadcrumbs({ trail }) {
  return (
    <nav className="crumb" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {trail.map((t, i) => (
        <React.Fragment key={i}>
          <span>/</span>
          {t.to ? <Link to={t.to}>{t.label}</Link> : <b>{t.label}</b>}
        </React.Fragment>
      ))}
    </nav>
  );
}

function MobileStickyCTA() {
  return (
    <div className="msticky">
      <Link to="/admissions" className="btn btn--green">Admissions 2027–28</Link>
      <a href={ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--outline-green">Enquire</a>
    </div>
  );
}

export default function Layout() {
  const loc = useLocation();
  useReveal(loc.pathname);
  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);
  return (
    <div className="dwps">
      <AnnouncementBar />
      <Header />
      <main><Outlet /></main>
      <Footer />
      <MobileStickyCTA />
    </div>
  );
}
