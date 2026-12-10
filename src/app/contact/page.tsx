import Link from 'next/link';
import AnimatedText from '@/components/AnimatedText';
import Reveal from '@/components/Reveal';

const MAP_LINK = 'https://maps.app.goo.gl/ZKPZY8fRbrKNKxnUA?g_st=iw';
// Preview is searched by address; swap in "lat,lng" for an exact pin.
const MAP_QUERY = '5th Lane, Rajarampuri, Kolhapur, Maharashtra 416008';
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=17&output=embed`;

export default function Contact() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .field{ margin-bottom:20px; }
        .field label{ display:block; font-family:var(--mono); font-size:12px; letter-spacing:0.06em; text-transform:uppercase; color:var(--ink-soft); margin-bottom:8px; }
        .field input, .field textarea, .field select{
          width:100%; border:1.5px solid var(--line); background:var(--white); padding:13px 14px;
          font-family:var(--body); font-size:15px; color:var(--ink); border-radius:2px;
          transition:border-color .2s ease;
        }
        .field input:focus, .field textarea:focus, .field select:focus{ border-color:var(--clay); outline:none; }
        .field textarea{ resize:vertical; min-height:120px; }
        .map-card{ display:block; padding:24px; transition:box-shadow .2s ease, transform .2s ease; }
        .map-card:hover{ transform:translateY(-2px); box-shadow:0 8px 24px rgba(0,0,0,0.10); }
        .map-frame{ margin-top:14px; height:300px; border:1px solid var(--line); overflow:hidden; }
        .map-frame iframe{ width:100%; height:100%; border:0; display:block; pointer-events:none; }
        .map-cta{ display:inline-block; margin-top:14px; font-family:var(--mono); font-size:13px; font-weight:600; letter-spacing:0.06em; text-transform:uppercase; color:var(--clay); }
      ` }} />
      <section className="page-hero">
        <p className="eyebrow on-dark container">Get in touch</p>
        <div className="container">
          <AnimatedText text="Let's talk about your site." />
          <p className="lede">Canal work, dam work, excavation, earthmoving or road work &mdash; tell us about the project and we'll get back with a scope and timeline.</p>
        </div>
      </section>

      <section>
        <div className="container split-contact" style={{ gap: '64px', alignItems: 'start' }}>

          <Reveal>
            <p className="eyebrow">Reach us directly</p>
            <div style={{ marginTop: '24px', display: 'grid', gap: '22px' }}>

              <div className="bg-white-panel" style={{ padding: '24px' }}>
                <p className="eyebrow">Registered office</p>
                <p style={{ marginTop: '10px', fontSize: '15.5px', lineHeight: 1.6 }}>
                  Ambaai Infrastructure Pvt. Ltd.<br/>
                  101, Swarajya Bhakti, 1959 E Ward,<br/>
                  5th Lane, Rajarampuri,<br/>
                  Kolhapur &ndash; 416008
                </p>
              </div>

              <div className="bg-white-panel" style={{ padding: '24px' }}>
                <p className="eyebrow">Phone</p>
                <p style={{ marginTop: '10px', fontSize: '15.5px', lineHeight: 1.8 }}>
                  Contact &ndash; <a href="tel:+919657201155" style={{ color: 'var(--clay)' }}>9657201155</a><br/>
                  Office &ndash; <a href="tel:+919096333057" style={{ color: 'var(--clay)' }}>9096333057</a>
                </p>
                <a href="https://walink.me/skdwva" target="_blank" rel="noopener noreferrer" style={{ marginTop: '16px', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 18px', borderRadius: '999px', background: '#25D366', color: '#fff', fontWeight: 600, fontSize: '14.5px', textDecoration: 'none' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.11-1.48-1.11-2.83s.71-2.01.96-2.28c.25-.28.55-.35.73-.35l.53.01c.17.01.4-.06.62.48.24.57.8 1.95.87 2.09.07.14.12.31.02.49-.09.18-.14.3-.28.46-.14.16-.29.36-.42.48-.14.14-.28.29-.12.57.16.28.72 1.19 1.55 1.93 1.06.95 1.96 1.24 2.24 1.38.28.14.44.12.6-.07.16-.19.69-.8.88-1.08.18-.28.37-.23.62-.14.25.09 1.6.75 1.88.89.28.14.46.21.53.32.07.12.07.66-.17 1.34Z"/></svg>
                  Chat on WhatsApp
                </a>
              </div>

              <div className="bg-white-panel" style={{ padding: '24px' }}>
                <p className="eyebrow">Email</p>
                <p style={{ marginTop: '10px', fontSize: '15.5px', wordBreak: 'break-all' }}><a href="mailto:ambaaiinfrastructurepvtLtd@gmail.com" style={{ color: 'var(--clay)' }}>ambaaiinfrastructurepvtLtd@gmail.com</a></p>
              </div>

              <a className="bg-white-panel map-card" href={MAP_LINK} target="_blank" rel="noopener noreferrer" aria-label="Open our location in Google Maps">
                <p className="eyebrow">Location</p>
                <div className="map-frame">
                  <iframe src={MAP_EMBED} title="Map showing Ambaai Infrastructure's location" loading="lazy" tabIndex={-1} />
                </div>
                <span className="map-cta">Open in Google Maps <span className="btn-arrow" aria-hidden="true">&rarr;</span></span>
              </a>

            </div>
          </Reveal>

          <Reveal delay={0.2} className="bg-white-panel" style={{ padding: '36px' }}>
            <p className="eyebrow">Project enquiry</p>
            <h2 style={{ fontSize: '24px', marginTop: '12px', marginBottom: '26px' }}>Send us the details.</h2>
            <form action="mailto:ambaaiinfrastructurepvtLtd@gmail.com" method="post" encType="text/plain">
              <div className="grid-2" style={{ gap: '20px' }}>
                <div className="field">
                  <label htmlFor="name">Full name</label>
                  <input type="text" id="name" name="Name" required />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input type="tel" id="phone" name="Phone" required />
                </div>
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="Email" required />
              </div>
              <div className="field">
                <label htmlFor="worktype">Type of work</label>
                <select id="worktype" name="Type of work">
                  <option>Canal work</option>
                  <option>Dam work</option>
                  <option>Excavation work</option>
                  <option>Earthmoving</option>
                  <option>Road work</option>
                  <option>Other civil work</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="message">Project details</label>
                <textarea id="message" name="Project details" placeholder="Location, scope and expected timeline"></textarea>
              </div>
              <button type="submit" className="btn btn-clay" style={{ width: '100%', justifyContent: 'center', border: 'none' }}>
                Send Enquiry <span className="btn-arrow" aria-hidden="true">&rarr;</span>
              </button>
            </form>
          </Reveal>

        </div>
      </section>


    </>
  );
}
