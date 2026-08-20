import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Band, SectionHead, Eyebrow, Arrow, Media, PageHero, CTASection } from "../components/ui.jsx";
import { Breadcrumbs } from "../components/layout.jsx";
import { CONTENT } from "../data/content.js";
import { img, slug } from "../lib/assets.js";
import { ENQUIRY_URL, PHONES } from "../data/site.js";

/* ---- individual block renderers ---- */

const Prose = ({ b }) => (
  <div className="prose">
    {b.heading && <h3>{b.heading}</h3>}
    {b.paras.map((p, i) => <p key={i}>{p}</p>)}
  </div>
);

const Cards = ({ b }) => (
  <>
    {b.title && <SectionHead eyebrow="Explore" title={b.title} aside={b.aside} />}
    <div className="grid grid--3">
      {b.items.map((c) => {
        const inner = (
          <>
            <Media src={img("explore-" + slug(c.name) + ".jpg")} alt={c.name} ratio="4 / 3" className="card__media" />
            <div className="card__body">
              <span className="card__title card__title--sm">{c.name}</span>
              <p className="card__desc">{c.note}</p>
              {c.to && <span className="card__more">Read more <Arrow /></span>}
            </div>
          </>
        );
        return c.to
          ? <Link key={c.name} to={c.to} className="card">{inner}</Link>
          : <div key={c.name} className="card">{inner}</div>;
      })}
    </div>
  </>
);

const Features = ({ b }) => (
  <>
    {b.title && <SectionHead eyebrow="Details" title={b.title} />}
    <div className="featurelist">
      {b.items.map((f) => (
        <div key={f.name} className="feature">
          <span className="feature__ic">{f.icon}</span>
          <div><strong className="feature__name">{f.name}</strong><p className="feature__note">{f.note}</p></div>
        </div>
      ))}
    </div>
  </>
);

const Steps = ({ b }) => (
  <>
    {b.title && <SectionHead eyebrow="Process" title={b.title} />}
    <div className="steps">
      {b.items.map((s, i) => (
        <div key={i} className="step">
          <span className="step__n">{s.n}</span>
          <div><strong className="step__name">{s.name}</strong><p className="step__note">{s.note}</p></div>
        </div>
      ))}
    </div>
  </>
);

const Stages = ({ b }) => (
  <div className="grid grid--4">
    {b.items.map((st) => (
      <div key={st.n} className="stage">
        <span className="stage__n">{st.n}</span>
        <Media src={img("academics-" + slug(st.name) + ".jpg")} alt={st.name} ratio="1 / 1" className="stage__media" />
        <h3 className="stage__name">{st.name}</h3>
        <p className="stage__note">{st.note}</p>
      </div>
    ))}
  </div>
);

function Faqs({ b }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="accordion">
      {b.items.map((f, i) => (
        <div key={i} className={"acc" + (open === i ? " is-open" : "")}>
          <button className="acc__q" onClick={() => setOpen(open === i ? -1 : i)}>{f.q}<span>+</span></button>
          <div className="acc__a"><p>{f.a}</p></div>
        </div>
      ))}
    </div>
  );
}

const DownloadsLike = ({ b }) => (
  <>
    {b.title && <SectionHead eyebrow="Reference" title={b.title} />}
    <div className="dltable">
      <div className="dlrow dlrow--head">{b.head.map((h) => <span key={h}>{h}</span>)}</div>
      {b.rows.map((r, i) => (
        <div key={i} className="dlrow" style={{ gridTemplateColumns: `repeat(${r.length}, 1fr)` }}>
          {r.map((c, j) => j === 0 ? <b key={j}>{c}</b> : <span key={j}>{c}</span>)}
        </div>
      ))}
    </div>
  </>
);

const Downloads = ({ b }) => (
  <>
    {b.title && <SectionHead eyebrow="Downloads" title={b.title} />}
    <div className="dltable">
      <div className="dlrow dlrow--head"><span>Document</span><span>Category</span><span>Date</span><span>File</span></div>
      {b.items.map((d, i) => (
        <div key={i} className="dlrow">
          <b>{d.title}</b><span className="tag">{d.cat}</span><span>{d.date}</span>
          <a className="dl" href="#" onClick={(e) => e.preventDefault()}>{d.ftype} ↓</a>
        </div>
      ))}
    </div>
  </>
);

const News = ({ b }) => (
  <div className="grid grid--3">
    {b.items.map((e, i) => (
      <div key={i} className="ncard">
        <Media src={img("event-" + slug(e.cat) + ".jpg")} alt={e.cat} ratio="4 / 3" className="card__media" />
        <div className="ncard__meta"><span className="ncard__cat">{e.cat}</span><span className="ncard__date">{e.date}</span></div>
        <p className="ncard__title">{e.title}</p>
      </div>
    ))}
  </div>
);

const AchStats = ({ b }) => (
  <div className="achrow">
    {b.items.map((a, i) => (<div key={i} className="achstat"><strong>{a.v}</strong><span>{a.l}</span></div>))}
  </div>
);

const Leaders = ({ b }) => (
  <div className="grid grid--3">
    {b.items.map((l) => (
      <figure key={l.role} className="lcard">
        <Media src={img("leader-" + slug(l.role) + ".jpg")} alt={l.role} ratio="1 / 1" className="lcard__media" />
        <blockquote className="lcard__quote">“{l.quote}”</blockquote>
        <figcaption className="lcard__cap"><strong>{l.name}</strong><span>{l.role}'s Message</span></figcaption>
      </figure>
    ))}
  </div>
);

const Jobs = ({ b }) => (
  <div className="jobs">
    {b.items.map((j, i) => (
      <div key={i} className="job">
        <div>
          <div className="job__role">{j.role}</div>
          <div className="job__meta"><span>◦ {j.dept}</span><span>◦ {j.loc}</span><span>◦ {j.type}</span></div>
        </div>
        <a href={ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--outline-green">Apply</a>
      </div>
    ))}
  </div>
);

const Gallery = ({ b }) => (
  <div className="masonry">
    {Array.from({ length: b.count }).map((_, i) => {
      const tall = i % 3 === 1;
      return (
        <div key={i} className="mtile">
          <Media src={img("gallery-" + String((i % 8) + 1).padStart(2, "0") + ".jpg")} alt="DWPS gallery image" ratio={tall ? "3 / 4" : "4 / 3"} className="mtile__media" />
        </div>
      );
    })}
  </div>
);

const Note = ({ b }) => <p className="band__note band__note--dark">{b.text}</p>;

function Enquiry() {
  return (
    <div className="grid grid--2" style={{ alignItems: "center" }}>
      <div className="prose">
        <h3>Start your enquiry</h3>
        <p>Submit the form and our Admissions Office will get in touch. Prefer to talk? Call {PHONES[0]} or {PHONES[1]}.</p>
        <a href={ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--gold btn--lg">Open Enquiry Form</a>
      </div>
      <div className="formcard">
        <div className="fld"><label>Student's name</label><input placeholder="Full name" /></div>
        <div className="fld"><label>Grade applying for</label><input placeholder="e.g. Grade I" /></div>
        <div className="fld"><label>Parent's phone</label><input placeholder="Mobile number" /></div>
        <div className="fld"><label>Message</label><textarea placeholder="Anything you'd like us to know" /></div>
        <a href={ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--green btn--lg" style={{ width: "100%" }}>Submit Enquiry →</a>
        <p className="band__note band__note--dark" style={{ marginTop: ".8rem" }}>This form links to the official enquiry portal.</p>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <div className="grid grid--2" style={{ alignItems: "center", gap: "3rem" }}>
      <div>
        <dl className="contact__list">
          <div><dt>Address</dt><dd>DWPS campus, city — editable placeholder.</dd></div>
          <div><dt>Phone</dt><dd><a href={"tel:" + PHONES[0]}>{PHONES[0]}</a> · <a href={"tel:" + PHONES[1]}>{PHONES[1]}</a></dd></div>
          <div><dt>Email</dt><dd>info@delhiworldpublicschool.in <em>(placeholder)</em></dd></div>
          <div><dt>Office hours</dt><dd>Mon–Sat, 8:00 – 16:00</dd></div>
        </dl>
        <a href={ENQUIRY_URL} target="_blank" rel="noopener noreferrer" className="btn btn--green btn--lg">Submit Enquiry</a>
      </div>
      <Media src={img("contact-map.jpg")} alt="Map / campus location — embed Google Map here" ratio="4 / 3" />
    </div>
  );
}

/* ---- band tone rotation so long pages don't feel flat ---- */
const TONES = ["paper", "paper2", "cream"];

function Block({ b, tone }) {
  const map = {
    prose: Prose, cards: Cards, features: Features, steps: Steps, stages: Stages,
    faqs: Faqs, downloads: Downloads, downloads_like: DownloadsLike, news: News,
    achstats: AchStats, leaders: Leaders, jobs: Jobs, gallery: Gallery, note: Note,
    enquiry: Enquiry, contact: Contact,
  };
  if (b.type === "cta") return <CTASection />;
  const Cmp = map[b.type];
  if (!Cmp) return null;
  const dark = b.type === "leaders";
  return <Band tone={dark ? "dark" : tone}><Cmp b={b} /></Band>;
}

export default function InteriorPage({ slug: key }) {
  const page = CONTENT[key];
  if (!page) {
    const title = key.split("/").pop().replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
    return (
      <>
        <PageHero eyebrow="DWPS" title={title} sub="This page is part of the DWPS site." />
        <Breadcrumbs trail={[{ label: title }]} />
        <Band tone="paper"><div className="prose"><p>Content for this page has not been added yet.</p></div></Band>
        <CTASection />
      </>
    );
  }
  let toneI = 0;
  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} sub={page.sub} image={page.image} />
      <Breadcrumbs trail={page.trail} />
      {page.blocks.map((b, i) => {
        const tone = b.type === "cta" || b.type === "leaders" ? null : TONES[toneI++ % TONES.length];
        return <Block key={i} b={b} tone={tone} />;
      })}
    </>
  );
}
