import Link from 'next/link';
import AnimatedText from '@/components/AnimatedText';
import Reveal from '@/components/Reveal';

const projects = [
  {
    idx: "01",
    client: "Synergy Infra Pune",
    year: "2014–2015",
    desc: "Tide Madhyam Prakalpa (M.I. Tank) Dam, Ratnagiri.",
    qty: "7,40,000 m³ embankment",
    progress: "92.5%"
  },
  {
    idx: "02",
    client: "Ravindra Engineering",
    year: "2015–2016",
    desc: "Canal pipeline excavation and back-filling, 88 km.",
    qty: "88 km · 88,000 RM",
    progress: ""
  },
  {
    idx: "03",
    client: "Sahyadri Constructions",
    year: "2016–2017",
    desc: "Warana canal bank, Shahuwadi — excavation and back-filling, 36 km.",
    qty: "36 km · 36,000 RM",
    progress: ""
  },
  {
    idx: "04",
    client: "Jagdamba Infra Satara",
    year: "2016–2017",
    desc: "Kas reservoir approach road — hard rock cutting, crushing and transporting.",
    qty: "24,000 m/ton",
    progress: ""
  },
  {
    idx: "05",
    client: "Kiran Construction",
    year: "2017–2018",
    desc: "Dam gorge filling.",
    qty: "3,20,000 m³ embankment",
    progress: "40%"
  },
  {
    idx: "06",
    client: "SBIPL Infra Pune",
    year: "2018–2019",
    desc: "Ashtavinayak road embankment, 212 km.",
    qty: "212 km · 25 lac km",
    progress: ""
  },
  {
    idx: "07",
    client: "Sopan Patil Construction",
    year: "2018–2019",
    desc: "Tembu pipeline, Atpadi, Sangli — excavation and back-filling.",
    qty: "100 km · 1,00,000 RM",
    progress: ""
  },
  {
    idx: "08",
    client: "Mahalaxmi Infra Kolhapur",
    year: "2019–2020",
    desc: "Pune–Bengaluru NH-48 service road, Kagal–Kapshi, embankment, 12 km.",
    qty: "1,40,000 m³ embankment",
    progress: "100%"
  },
  {
    idx: "09",
    client: "Krishna Valley Infra Sangli",
    year: "2019–2020",
    desc: "Warna lift-irrigation pipeline, Shirala — excavation and back-filling.",
    qty: "40 km · 40,000 RM",
    progress: ""
  },
  {
    idx: "10",
    client: "Deccan Infra Pune",
    year: "2020–2021",
    desc: "Chandoli dam gorge and spillway earthwork, Warna valley.",
    qty: "1,20,000 m³ embankment",
    progress: "60%"
  },
  {
    idx: "11",
    client: "Konkan Civil Works Ratnagiri",
    year: "2020–2021",
    desc: "Amba Ghat road widening — hard rock cutting, crushing and transporting.",
    qty: "32,000 m/ton",
    progress: ""
  },
  {
    idx: "12",
    client: "DP Jain Infra Nagpur",
    year: "2021–2022",
    desc: "Karad–Satara, National Highway NH-10, 6-lane road work, 10 km.",
    qty: "1,20,000 m³ embankment",
    progress: "15%"
  },
  {
    idx: "13",
    client: "Ravi Infra Rajasthan",
    year: "2022",
    desc: "Kolhapur–Ratnagiri, Samruddhi Mahamarg, 16 km.",
    qty: "1,60,000 m³",
    progress: "20%"
  },
  {
    idx: "14",
    client: "RB Velhal",
    year: "2022",
    desc: "Devrukh road work — hard rock cutting, crushing and transporting.",
    qty: "40,000 m/ton",
    progress: ""
  },
  {
    idx: "15",
    client: "SB Velhal",
    year: "2023",
    desc: "Hubli–Solapur Ring Road, embankment.",
    qty: "2,40,000 m³ embankment",
    progress: "30%"
  },
  {
    idx: "16",
    client: "Vighnahar Infra Nashik",
    year: "2023–2024",
    desc: "Sangli–Miraj bypass road embankment, 14 km.",
    qty: "1,80,000 m³ embankment",
    progress: "70%"
  },
  {
    idx: "17",
    client: "Omkar Earthworks Belagavi",
    year: "2023–2024",
    desc: "Chandgad MIDC plot levelling — cutting, filling and compaction.",
    qty: "2,60,000 m³",
    progress: "100%"
  },
  {
    idx: "18",
    client: "Gangotri Infra Nagpur",
    year: "2024–2025",
    desc: "Shaktipeeth Expressway, Kolhapur stretch — embankment, 18 km.",
    qty: "3,20,000 m³ embankment",
    progress: "45%"
  },
  {
    idx: "19",
    client: "Siddhivinayak Builders Pune",
    year: "2024–2025",
    desc: "Lonavala industrial park — large-volume site grading and earthwork.",
    qty: "4,50,000 m³ · ₹7 Cr.",
    progress: "85%"
  },
  {
    idx: "20",
    client: "JSW Steel",
    year: "2025–2026",
    desc: "Khopoli, Raigad — large-volume earthwork package.",
    qty: "8,00,000 m³ · ₹12 Cr.",
    progress: "100%"
  }
];

export default function Projects() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .proj-row{ display:grid; grid-template-columns:90px 1.3fr 1.7fr 1fr; gap:28px; padding-block:28px; border-top:1px solid var(--line); align-items:center; }
        .proj-row:last-child{ border-bottom:1px solid var(--line); }
        .proj-idx{ font-family:var(--mono); font-size:13px; color:var(--clay); font-weight:600; }
        .proj-client h3{ font-size:18px; }
        .proj-client .tag{ margin-top:8px; }
        .proj-desc{ font-size:14.5px; color:var(--ink-soft); }
        .proj-qty{ font-family:var(--mono); font-size:13.5px; }
        .proj-bar{ height:9px; background:var(--line); border-radius:1px; margin-top:9px; overflow:hidden; }
        .proj-bar span{ display:block; height:100%; background:var(--clay); border-radius:1px; }
        @media (max-width:900px){
          .proj-row{ grid-template-columns:1fr; gap:8px; padding-block:22px; }
          .proj-idx{ display:none; }
          .proj-header{ display:none; }
        }
      ` }} />
      <section className="page-hero">
        <p className="eyebrow on-dark container">Track record</p>
        <div className="container">
          <AnimatedText text="Twenty projects. Twelve years. One growing record." />
          <p className="lede">From a 7,40,000 m&sup3; dam embankment near Ratnagiri in 2014 to an 8,00,000 m&sup3; package for JSW Steel in 2025&ndash;26 &mdash; the full project ledger, in order.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal className="proj-row proj-header" style={{ borderTop: 'none', paddingBlock: '0 14px' }}>
            <span className="eyebrow" style={{ gridColumn: 2 }}>Project</span>
            <span className="eyebrow">Description</span>
            <span className="eyebrow">Quantity</span>
          </Reveal>

          {projects.map((proj, i) => (
            <Reveal key={proj.idx} className="proj-row">
              <span className="proj-idx">{proj.idx}</span>
              <div className="proj-client">
                <h3>{proj.client}</h3>
                <span className="tag">{proj.year}</span>
              </div>
              <p className="proj-desc">{proj.desc}</p>
              <div>
                <span className="proj-qty">{proj.qty}</span>
                {proj.progress && (
                  <div className="proj-bar"><span style={{ width: proj.progress }}></span></div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">From the field</p>
              <h2>Excavation, filling, dumping.</h2>
            </div>
          </div>
          <div className="grid-3" style={{ gap: '20px' }}>
            <Reveal delay={0.1} className="cut-frame" style={{ aspectRatio: '4/5' }}>
              <img src="/images/quarry-excavation.jpg" alt="Hard rock excavation at a quarry with excavators cutting into a rock face" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Reveal>
            <Reveal delay={0.2} className="cut-frame" style={{ aspectRatio: '4/5' }}>
              <img src="/images/gal-012.jpg" alt="Excavator filling a dump truck with earth at a construction site" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Reveal>
            <Reveal delay={0.3} className="cut-frame" style={{ aspectRatio: '4/5' }}>
              <img src="/images/gal-013.jpg" alt="Dump truck unloading material onto a road embankment" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Reveal>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--clay)', color: 'var(--white)', paddingBlock: '70px' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '30px', flexWrap: 'wrap' }}>
          <div>
            <p className="eyebrow" style={{ color: 'rgba(251,249,243,0.85)' }}>&mdash; Planning a project?</p>
            <h2 style={{ color: 'var(--white)', fontSize: 'clamp(26px,3vw,38px)', marginTop: '12px' }}>Bring us the site plan. We'll bring the fleet.</h2>
          </div>
          <Link href="/contact" className="btn" style={{ background: 'var(--white)', color: 'var(--clay)' }}>
            Contact Ambaai <span className="btn-arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>
    </>
  );
}
