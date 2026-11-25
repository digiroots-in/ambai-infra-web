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
                <p className="eyebrow">Email</p>
                <p style={{ marginTop: '10px', fontSize: '15.5px' }}><a href="mailto:info@ambaaiinfra.com" style={{ color: 'var(--clay)' }}>info@ambaaiinfra.com</a></p>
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
            <form action="mailto:info@ambaaiinfra.com" method="post" encType="text/plain">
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
