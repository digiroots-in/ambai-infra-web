import Link from 'next/link';
import AnimatedText from '@/components/AnimatedText';
import Reveal from '@/components/Reveal';

export default function Services() {
  return (
    <>
      <section className="page-hero">
        <p className="eyebrow on-dark container">What we do</p>
        <div className="container">
          <AnimatedText text="Twenty work groups. One site team, start to finish." />
          <p className="lede">From the first cut of earth to the finished pavement &mdash; our major work groups and areas of operation, grouped by phase of work.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal style={{ marginBottom: '64px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', marginBottom: '22px' }}>
              <span style={{ fontFamily: 'var(--mono)', color: 'var(--clay)', fontWeight: 600 }}>01</span>
              <h2 style={{ fontSize: '26px' }}>Earthworks &amp; Grading</h2>
            </div>
            <div className="grid-5" style={{ gap: '14px' }}>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Excavation for Construction</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Earthmoving &amp; Site Grading</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Landfilling &amp; Earthwork</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Backfilling &amp; Leveling</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Soil Compaction &amp; Ground Improvement</p></div>
            </div>
          </Reveal>

          <Reveal delay={0.1} style={{ marginBottom: '64px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', marginBottom: '22px' }}>
              <span style={{ fontFamily: 'var(--mono)', color: 'var(--clay)', fontWeight: 600 }}>02</span>
              <h2 style={{ fontSize: '26px' }}>Roads, Pavement &amp; Foundations</h2>
            </div>
            <div className="grid-5" style={{ gap: '14px' }}>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Roads &amp; Highways Development</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Asphalt &amp; Pavement Works</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Piling Works (Bored &amp; Driven Piles)</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Well Foundations</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Bridge Foundations</p></div>
            </div>
          </Reveal>

          <Reveal delay={0.2} style={{ marginBottom: '64px' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', marginBottom: '22px' }}>
              <span style={{ fontFamily: 'var(--mono)', color: 'var(--clay)', fontWeight: 600 }}>03</span>
              <h2 style={{ fontSize: '26px' }}>Structures &amp; Civil Works</h2>
            </div>
            <div className="grid-5" style={{ gap: '14px' }}>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Concrete Structures &amp; RCC Works</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Industrial &amp; Commercial Foundations</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Retaining Wall Construction</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Prilling Towers Construction</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Demolition &amp; Site Clearing</p></div>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px', marginBottom: '22px' }}>
              <span style={{ fontFamily: 'var(--mono)', color: 'var(--clay)', fontWeight: 600 }}>04</span>
              <h2 style={{ fontSize: '26px' }}>Utilities, Site Development &amp; Fleet</h2>
            </div>
            <div className="grid-5" style={{ gap: '14px' }}>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Drainage &amp; Storm Water Systems</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Underground Utility Installation</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Trenching Works</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Site Development &amp; Infrastructure Works</p></div>
              <div className="bg-white-panel" style={{ padding: '22px 18px' }}><p style={{ fontSize: '14.5px', fontWeight: 600 }}>Heavy Equipment Contracting</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <Reveal className="container cut-frame" style={{ aspectRatio: '16/7' }}>
          <img src="/images/fleet-wide.jpg" alt="Well-managed fleet of trucks and machines lined up on an Ambaai Infrastructure jobsite" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Reveal>
      </section>

      <section style={{ background: 'var(--green-soft)' }}>
        <div className="container split-even" style={{ gap: '60px', alignItems: 'center' }}>
          <Reveal>
            <p className="eyebrow">Core focus</p>
            <h2 style={{ marginTop: '14px' }}>Our major work groups.</h2>
            <p className="lede" style={{ marginTop: '18px' }}>Beyond the full service list, four disciplines make up the bulk of what we execute season after season.</p>
          </Reveal>
          <Reveal delay={0.2} style={{ display: 'grid', gap: '14px' }}>
            <div className="bg-white-panel" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600 }}>Prilling Towers Construction</span><span className="tag">Structures</span>
            </div>
            <div className="bg-white-panel" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600 }}>Roads &amp; Highways Development</span><span className="tag">Roads</span>
            </div>
            <div className="bg-white-panel" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600 }}>Piling Works (Bored &amp; Driven Piles)</span><span className="tag">Foundations</span>
            </div>
            <div className="bg-white-panel" style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600 }}>Well Foundations</span><span className="tag">Foundations</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section style={{ background: 'var(--clay)', color: 'var(--white)', paddingBlock: '70px' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '30px', flexWrap: 'wrap' }}>
          <div>
            <p className="eyebrow" style={{ color: 'rgba(251,249,243,0.85)' }}>&mdash; Not sure which work group fits?</p>
            <h2 style={{ color: 'var(--white)', fontSize: 'clamp(26px,3vw,38px)', marginTop: '12px' }}>Tell us about the site. We'll scope it.</h2>
          </div>
          <Link href="/contact" className="btn" style={{ background: 'var(--white)', color: 'var(--clay)' }}>
            Contact Ambaai <span className="btn-arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>
    </>
  );
}
