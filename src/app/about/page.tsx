import Link from 'next/link';
import AnimatedText from '@/components/AnimatedText';
import Reveal from '@/components/Reveal';

export default function About() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow on-dark container">About the company</p>
        <div className="container">
          <AnimatedText 
            text="Built on trust, focused on quality."
          />
          <p className="lede">For 16 years, Ambaai Infrastructure Pvt. Ltd. has executed canal, dam, excavation, earthmoving and road work across South Maharashtra &mdash; with trained crews and high-tech assets on every site.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="split-even" style={{ gap: '60px', alignItems: 'start' }}>
            <Reveal>
              <p className="eyebrow">Company overview</p>
              <h2 style={{ marginTop: '14px' }}>Sixteen years in the same field.</h2>
              <p className="lede" style={{ marginTop: '20px' }}>Ambaai Infrastructure Pvt. Ltd. has been working in the same field for the last 16 years. We have well-trained workers, supervisors and technicians in our company, high-tech excavation equipment, and other assigned assets. We provide best-quality work.</p>
              <p className="lede" style={{ marginTop: '16px' }}>We mainly work in canal work, dam work, excavation work, earthmoving, road work, and all civil work. Till now we have completed almost 9 works successfully and are a well-known company in the Kolhapur location.</p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="eyebrow">Who we are</p>
              <h2 style={{ marginTop: '14px' }}>Leading execution contractors in South Maharashtra.</h2>
              <p className="lede" style={{ marginTop: '20px' }}>We are pleased to introduce ourselves as one of the leading execution contractors in South Maharashtra, associated with leading technicians and high-tech assets. Our clients are large, medium and small.</p>
              <p className="lede" style={{ marginTop: '16px' }}>We deliver value-added canal work, dam work, excavation work, earthmoving, road work and all civil work projects. Ambaai Infrastructure Pvt. Ltd. has earned a well-deserved reputation for its track record in implementing and completing top-quality projects on time and to satisfaction.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <Reveal className="container cut-frame" style={{ aspectRatio: '16/7' }}>
          <img src="/images/quarry-excavation.jpg" alt="Hard rock excavation in progress at a quarry site with excavators and dump trucks" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Reveal>
      </section>

      <section style={{ background: 'var(--green-soft)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Capability</p>
              <h2>The infrastructure to think in large volumes.</h2>
            </div>
          </div>
          <div className="grid-3" style={{ gap: '24px' }}>
            <Reveal delay={0.1} className="bg-white-panel" style={{ padding: '30px' }}>
              <span className="tag">01</span>
              <h3 style={{ fontSize: '19px', marginTop: '16px' }}>Trained site teams</h3>
              <p style={{ color: 'var(--ink-soft)', marginTop: '10px', fontSize: '14.5px' }}>Workers, supervisors and technicians trained for canal, dam, excavation and road work.</p>
            </Reveal>
            <Reveal delay={0.2} className="bg-white-panel" style={{ padding: '30px' }}>
              <span className="tag">02</span>
              <h3 style={{ fontSize: '19px', marginTop: '16px' }}>High-tech assets</h3>
              <p style={{ color: 'var(--ink-soft)', marginTop: '10px', fontSize: '14.5px' }}>A well-managed fleet of excavation equipment, dump trucks and compaction machinery.</p>
            </Reveal>
            <Reveal delay={0.3} className="bg-white-panel" style={{ padding: '30px' }}>
              <span className="tag">03</span>
              <h3 style={{ fontSize: '19px', marginTop: '16px' }}>Engineer-led delivery</h3>
              <p style={{ color: 'var(--ink-soft)', marginTop: '10px', fontSize: '14.5px' }}>Projects managed by experienced engineers, supervisors and civil experts, start to finish.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ FOUNDERS ============ */}
      <section>
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Leadership</p>
              <h2>Our founders.</h2>
            </div>
          </div>
          <div className="grid-2" style={{ gap: '24px' }}>
            <Reveal delay={0.1} className="bg-white-panel" style={{ padding: '34px', display: 'flex', gap: '22px', alignItems: 'center' }}>
              <div style={{ flex: 'none', width: '74px', height: '74px', borderRadius: '50%', background: 'var(--green-deep)', color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--display)', fontWeight: 900, fontSize: '24px' }}>SN</div>
              <div>
                <h3 style={{ fontSize: '19px' }}>Sagar Subhash Nalavde</h3>
                <p className="eyebrow" style={{ marginTop: '6px' }}>Managing Director</p>
                <p style={{ marginTop: '8px', fontFamily: 'var(--mono)', fontSize: '13.5px', color: 'var(--ink-soft)' }}>Mob. 7470119999</p>
              </div>
            </Reveal>
            <Reveal delay={0.2} className="bg-white-panel" style={{ padding: '34px', display: 'flex', gap: '22px', alignItems: 'center' }}>
              <div style={{ flex: 'none', width: '74px', height: '74px', borderRadius: '50%', background: 'var(--green-deep)', color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--display)', fontWeight: 900, fontSize: '24px' }}>AP</div>
              <div>
                <h3 style={{ fontSize: '19px' }}>Akshraj Pungavakar</h3>
                <p className="eyebrow" style={{ marginTop: '6px' }}>Managing Director</p>
                <p style={{ marginTop: '8px', fontFamily: 'var(--mono)', fontSize: '13.5px', color: 'var(--ink-soft)' }}>Mob. 9657201155</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ TEAM ============ */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">On every site</p>
              <h2>Our team.</h2>
            </div>
          </div>
          <Reveal className="grid-4" style={{ gap: '1px', background: 'var(--line)', border: '1px solid var(--line)' }}>
            <div style={{ background: 'var(--paper)', padding: '28px 22px' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: 'var(--clay-soft)', color: 'var(--clay)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontWeight: 600, fontSize: '13px' }}>LS</div>
              <h3 style={{ fontSize: '16.5px', marginTop: '16px' }}>Laxman Surve</h3>
              <p style={{ color: 'var(--ink-soft)', fontSize: '13.5px', marginTop: '4px' }}>BE Civil</p>
              <p className="eyebrow" style={{ marginTop: '10px' }}>35 yrs experience</p>
            </div>
            <div style={{ background: 'var(--paper)', padding: '28px 22px' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: 'var(--clay-soft)', color: 'var(--clay)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontWeight: 600, fontSize: '13px' }}>SP</div>
              <h3 style={{ fontSize: '16.5px', marginTop: '16px' }}>Sunil V. Patil</h3>
              <p style={{ color: 'var(--ink-soft)', fontSize: '13.5px', marginTop: '4px' }}>Sr. Engineer, Civil Diploma</p>
              <p className="eyebrow" style={{ marginTop: '10px' }}>30 yrs experience</p>
            </div>
            <div style={{ background: 'var(--paper)', padding: '28px 22px' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: 'var(--clay-soft)', color: 'var(--clay)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontWeight: 600, fontSize: '13px' }}>SH</div>
              <h3 style={{ fontSize: '16.5px', marginTop: '16px' }}>Swapnil S. Hajare</h3>
              <p style={{ color: 'var(--ink-soft)', fontSize: '13.5px', marginTop: '4px' }}>Site Supervisor</p>
              <p className="eyebrow" style={{ marginTop: '10px' }}>12 yrs experience</p>
            </div>
            <div style={{ background: 'var(--paper)', padding: '28px 22px' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '50%', background: 'var(--clay-soft)', color: 'var(--clay)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontWeight: 600, fontSize: '13px' }}>JP</div>
              <h3 style={{ fontSize: '16.5px', marginTop: '16px' }}>Jagdish V. Patil</h3>
              <p style={{ color: 'var(--ink-soft)', fontSize: '13.5px', marginTop: '4px' }}>Site Supervisor</p>
              <p className="eyebrow" style={{ marginTop: '10px' }}>15 yrs experience</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section style={{ background: 'var(--clay)', color: 'var(--white)', paddingBlock: '70px' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '30px', flexWrap: 'wrap' }}>
          <div>
            <p className="eyebrow" style={{ color: 'rgba(251,249,243,0.85)' }}>&mdash; See it in the ground</p>
            <h2 style={{ color: 'var(--white)', fontSize: 'clamp(26px,3vw,38px)', marginTop: '12px' }}>Look through our completed projects.</h2>
          </div>
          <Link href="/projects" className="btn" style={{ background: 'var(--white)', color: 'var(--clay)' }}>
            View Projects <span className="btn-arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>
    </>
  );
}
