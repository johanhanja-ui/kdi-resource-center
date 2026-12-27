'use client';

import { useMemo, useState } from "react";

type Cadre = { name: string; email: string; birthplace: string; birthdate: string; origin: string; pdpm: string[] };

const copy = {
  id: {
    nav: ["Beranda", "Sumber Belajar", "Akademi Dakwah", "Jejaring Dai", "Publikasi", "Agenda"],
    eyebrow: "BIDANG KAJIAN DAKWAH ISLAM · IPM LAMPUNG",
    headline: "Belajar. Bergerak. Berdakwah.",
    sub: "Ruang terhubung untuk literasi keislaman, pengembangan dai pelajar, dan kaderisasi dakwah yang berkelanjutan.",
    explore: "Jelajahi Sumber Belajar", academy: "Akademi Dakwah",
    section: "Satu ruang, banyak kemungkinan.", sectionSub: "Temukan sumber daya dan ruang tumbuh untuk gerakan dakwah pelajar.",
    resources: "Sumber Belajar", resourcesDesc: "Materi, referensi, dan bacaan pilihan untuk memperkuat wawasan keislaman.",
    academyTitle: "Akademi Dakwah", academyDesc: "Kembangkan kapasitas komunikasi, kepemimpinan, dan kompetensi dai pelajar.",
    network: "Jejaring Dai", networkDesc: "Terhubung dan berkolaborasi dengan dai pelajar dari berbagai daerah.",
    publication: "Publikasi", publicationDesc: "Gagasan, artikel, dan hasil kajian dari kader pelajar.",
    featured: "Ruang belajar pilihan", seeAll: "Lihat semua", latest: "Dari ruang gagasan",
    join: "Punya gagasan untuk dakwah pelajar?", joinSub: "Mari tumbuh bersama dan hadirkan dakwah yang mencerahkan.",
    footer: "Knowledge for Movement. Resources for Da'wah."
  },
  en: {
    nav: ["Home", "Learning Resources", "Da'wah Academy", "Da'i Network", "Publications", "Events"],
    eyebrow: "ISLAMIC DA'WAH STUDIES DEPARTMENT · IPM LAMPUNG",
    headline: "Learn. Lead. Inspire.",
    sub: "A connected space for Islamic literacy, student da'i development, and sustainable da'wah movement.",
    explore: "Explore Resources", academy: "Explore Academy",
    section: "One space, endless possibilities.", sectionSub: "Discover resources and opportunities to grow the student da'wah movement.",
    resources: "Learning Resources", resourcesDesc: "Selected materials, references, and readings to deepen Islamic knowledge.",
    academyTitle: "Da'wah Academy", academyDesc: "Build communication, leadership, and student da'i competencies.",
    network: "Da'i Network", networkDesc: "Connect and collaborate with student preachers across regions.",
    publication: "Publications", publicationDesc: "Ideas, articles, and studies created by student cadres.",
    featured: "Featured learning space", seeAll: "View all", latest: "Ideas & perspectives",
    join: "Have an idea for student da'wah?", joinSub: "Let's grow together and bring meaningful da'wah to life.",
    footer: "Knowledge for Movement. Resources for Da'wah."
  }
};

const resourceCards = [
  { tag: "AKIDAH", title: "Mengenal Tauhid dalam Kehidupan Pelajar", desc: "Pengantar nilai tauhid dan penerapannya dalam keseharian.", kind: "Modul belajar", mark: "01" },
  { tag: "DAKWAH", title: "Komunikasi Efektif untuk Dai Pelajar", desc: "Panduan dasar menyampaikan pesan dengan percaya diri dan empati.", kind: "Panduan praktis", mark: "02" },
  { tag: "KEMUHAMMADIYAHAN", title: "Gerakan Pelajar dan Dakwah Pencerahan", desc: "Mengenal peran pelajar dalam gerakan dakwah berkemajuan.", kind: "Bacaan pilihan", mark: "03" }
];

export default function Home() {
  const [lang, setLang] = useState<"id" | "en">("id");
  const [active, setActive] = useState("Beranda");
  const [showLogin, setShowLogin] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [cadres, setCadres] = useState<Cadre[]>([{name:"",email:"",birthplace:"",birthdate:"",origin:"PR IPM",pdpm:[]}]);
  const [submitted, setSubmitted] = useState(false);
  const t = copy[lang];
  const menu = t.nav;

  const addCadre = () => setCadres([...cadres, {name:"",email:"",birthplace:"",birthdate:"",origin:"PR IPM",pdpm:[]}]);
  const updateCadre = (i:number, key:keyof Cadre, value:string|string[]) =>
    setCadres(cadres.map((c,idx)=>idx===i?{...c,[key]:value}:c));
  const validCount = useMemo(()=>cadres.filter(c=>c.name.trim() && c.email.trim()).length,[cadres]);

  const jump = (label:string) => {
    setActive(label);
    const target = document.getElementById(label === "Beranda" || label === "Home" ? "home" : label.toLowerCase().replaceAll(" ","-"));
    target?.scrollIntoView({behavior:"smooth"});
  };

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home" onClick={()=>setActive(menu[0])}>
          <span className="brand-mark">K</span>
          <span><b>KDI RESOURCE CENTER</b><small>BIDANG KAJIAN DAKWAH ISLAM · IPM LAMPUNG</small></span>
        </a>
        <nav className="desktop-nav">{menu.map((m)=><button key={m} className={active===m?"nav-active":""} onClick={()=>jump(m)}>{m}</button>)}</nav>
        <div className="top-actions">
          <button className="lang" onClick={()=>setLang(lang==="id"?"en":"id")}>{lang==="id"?"ID / EN":"EN / ID"}</button>
          <button className="login-btn" onClick={()=>setShowLogin(true)}>Login ↗</button>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid"></div>
        <div className="hero-content">
          <div className="eyebrow"><span></span>{t.eyebrow}</div>
          <h1>{t.headline}<em>✳</em></h1>
          <p>{t.sub}</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={()=>jump(menu[1])}>{t.explore} <span>↗</span></button>
            <button className="btn-ghost" onClick={()=>jump(menu[2])}>{t.academy} <span>→</span></button>
          </div>
          <div className="hero-note"><span className="note-line"></span><span>ONE PLATFORM · CONNECTED CADRES · SUSTAINABLE DA'WAH</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract graphic">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="art-card card-a"><span>01 / LEARN</span><b>Knowledge<br/>is movement.</b></div>
          <div className="art-card card-b"><span>02 / LEAD</span><b>Grow with<br/>purpose.</b></div>
          <div className="art-center"><span>✳</span><small>KDI<br/>IPM LAMPUNG</small></div>
          <div className="art-sticker">DA'WAH<br/>FOR THE<br/>NEXT GEN ↗</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE ↓</span><span>01 — 06</span></div>
      </section>

      <section className="intro section-wrap">
        <div><div className="eyebrow dark"><span></span>WHAT WE DO</div><h2>{t.section}</h2></div>
        <p>{t.sectionSub}</p>
      </section>

      <section className="feature-grid section-wrap">
        <article className="feature feature-dark" id="sumber-belajar">
          <div className="feature-top"><span>01 / KNOWLEDGE</span><span>↗</span></div><div className="feature-icon">▤</div>
          <h3>{t.resources}</h3><p>{t.resourcesDesc}</p><a href="#featured">{t.seeAll} ↗</a>
          <div className="feature-shape">K</div>
        </article>
        <article className="feature feature-sage" id="akademi-dakwah">
          <div className="feature-top"><span>02 / CAPACITY</span><span>↗</span></div><div className="feature-icon">✳</div>
          <h3>{t.academyTitle}</h3><p>{t.academyDesc}</p><a href="#join">{t.seeAll} ↗</a>
          <div className="feature-shape shape-sage">✳</div>
        </article>
        <article className="feature feature-gold" id="jejaring-dai">
          <div className="feature-top"><span>03 / CONNECTION</span><span>↗</span></div><div className="feature-icon">◎</div>
          <h3>{t.network}</h3><p>{t.networkDesc}</p><a href="#join">{t.seeAll} ↗</a>
          <div className="feature-shape shape-gold">◎</div>
        </article>
        <article className="feature feature-light" id="publikasi">
          <div className="feature-top"><span>04 / PERSPECTIVE</span><span>↗</span></div><div className="feature-icon">▧</div>
          <h3>{t.publication}</h3><p>{t.publicationDesc}</p><a href="#latest">{t.seeAll} ↗</a>
          <div className="feature-shape shape-light">✎</div>
        </article>
      </section>

      <section className="featured section-wrap" id="featured">
        <div className="section-heading"><div><div className="eyebrow dark"><span></span>CURATED FOR YOU</div><h2>{t.featured}</h2></div><button className="text-link">{t.seeAll} ↗</button></div>
        <div className="resource-grid">{resourceCards.map((r)=><article className="resource-card" key={r.mark}><div className="resource-art"><span>{r.mark}</span><b>{r.tag}</b><i>✳</i></div><div className="resource-info"><small>{r.kind}</small><h3>{r.title}</h3><p>{r.desc}</p><a href="#join">Baca selengkapnya ↗</a></div></article>)}</div>
      </section>

      <section className="quote-band" id="latest"><div className="quote-mark">“</div><div><div className="eyebrow light"><span></span>THE SPIRIT</div><h2>Dakwah yang mencerahkan<br/>dimulai dari pengetahuan.</h2><p>Knowledge grows when it is shared.</p></div><div className="quote-side">IPM<br/>LAMPUNG<br/><b>✳</b></div></section>

      <section className="join section-wrap" id="join"><div><div className="eyebrow dark"><span></span>BE PART OF THE MOVEMENT</div><h2>{t.join}</h2><p>{t.joinSub}</p></div><button className="btn-primary" onClick={()=>setShowLogin(true)}>Explore KDI ↗</button></section>

      <footer><div className="footer-brand"><span className="brand-mark">K</span><span><b>KDI RESOURCE CENTER</b><small>BIDANG KAJIAN DAKWAH ISLAM · IPM LAMPUNG</small></span></div><p>{t.footer}</p><small>© {new Date().getFullYear()} KDI Resource Center. IPM LAMPUNG.</small></footer>

      {showLogin && <div className="modal-backdrop" onClick={()=>setShowLogin(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowLogin(false)}>×</button><div className="eyebrow dark"><span></span>MANAGEMENT ACCESS</div><h2>Welcome back.</h2><p>Masuk untuk mengelola data dan konten KDI Resource Center.</p><label>Email<input type="email" placeholder="nama@email.com"/></label><label>Password<input type="password" placeholder="••••••••"/></label><button className="btn-primary full" onClick={()=>{setShowLogin(false);setShowDashboard(true)}}>Masuk ke Dashboard ↗</button><small className="muted">Prototype only — autentikasi belum terhubung.</small></div></div>}

      {showDashboard && <div className="dashboard-overlay"><div className="dashboard-shell"><aside><div className="dash-brand">KDI<span>RESOURCE CENTER</span></div><button className="dash-current">▦ Overview</button><button>▤ Database Kader</button><button>✳ Database PDPM</button><button>✓ Verifikasi</button><button>▧ Content Management</button><button>⚙ Pengaturan</button><button className="dash-exit" onClick={()=>setShowDashboard(false)}>← Kembali ke Website</button></aside><div className="dash-main"><div className="dash-head"><div><small>MANAGEMENT / OVERVIEW</small><h2>Dashboard Overview</h2></div><button onClick={()=>setShowDashboard(false)}>Tutup ×</button></div><div className="stats"><div><small>Total Kader</small><b>—</b><span>Menunggu koneksi database</span></div><div><small>Riwayat PDPM</small><b>—</b><span>Data terverifikasi</span></div><div><small>Menunggu Verifikasi</small><b>—</b><span>Perlu ditinjau</span></div></div><div className="dash-panel"><div className="panel-head"><div><small>FIRST OPERATIONAL MODULE</small><h3>Database PDPM</h3></div><span className="status-pill">Prototype</span></div><p>Input kolektif riwayat Pelatihan Da'i Pelajar Muhammadiyah. Data contoh ini belum disimpan ke server.</p><div className="rep-grid"><label>Nama perwakilan<input placeholder="Nama lengkap"/></label><label>Email perwakilan<input placeholder="email aktif"/></label><label>Jenjang organisasi<select><option>PR IPM</option><option>PC IPM</option><option>PD IPM</option></select></label><label>Nama organisasi<input placeholder="Nama organisasi"/></label></div><div className="table-title"><b>Data kader yang diajukan</b><button className="add-row" onClick={addCadre}>+ Tambah baris</button></div><div className="table-scroll"><table><thead><tr><th>Nama lengkap</th><th>Email</th><th>Asal organisasi</th><th>Riwayat PDPM</th><th></th></tr></thead><tbody>{cadres.map((c,i)=><tr key={i}><td><input value={c.name} onChange={e=>updateCadre(i,"name",e.target.value)} placeholder="Nama kader"/></td><td><input value={c.email} onChange={e=>updateCadre(i,"email",e.target.value)} placeholder="Email aktif"/></td><td><select value={c.origin} onChange={e=>updateCadre(i,"origin",e.target.value)}><option>PR IPM</option><option>PC IPM</option><option>PD IPM</option></select></td><td><div className="checks">{["1","2","3"].map(n=><label key={n}><input type="checkbox" checked={c.pdpm.includes(n)} onChange={e=>updateCadre(i,"pdpm",e.target.checked?[...c.pdpm,n]:c.pdpm.filter(x=>x!==n))}/> {n}</label>)}</div></td><td><button className="remove-row" onClick={()=>setCadres(cadres.filter((_,idx)=>idx!==i))}>×</button></td></tr>)}</tbody></table></div><div className="submit-row"><span>{validCount} baris terisi · wajib nama dan email</span><button className="btn-primary" onClick={()=>setSubmitted(true)}>Ajukan verifikasi ↗</button></div>{submitted&&<div className="notice">Simulasi berhasil: {validCount} baris siap diajukan. Koneksi database dan proses verifikasi belum aktif.</div>}</div></div></div></div>}
    </main>
  );
}
