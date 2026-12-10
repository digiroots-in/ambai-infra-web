import Link from 'next/link';
import Carousel from '@/components/Carousel';
import HeroSection from '@/components/HeroSection';
import Reveal from '@/components/Reveal';
import AnimatedCounter from '@/components/AnimatedCounter';

export default function Home() {
  return (
    <>
      <Carousel />
      <HeroSection />

      {/* ============ STAT STRIP ============ */}
      <section id="stat-strip" style={{ paddingBlock: '56px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div className="grid-4" style={{ gap: '24px' }}>
            <Reveal delay={0.1}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 'clamp(30px,3.4vw,44px)', fontWeight: 900 }}>
                <AnimatedCounter target={20} />
              </div>
              <p className="eyebrow" style={{ marginTop: '8px' }}>Major Projects</p>
            </Reveal>
            <Reveal delay={0.2}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 'clamp(30px,3.4vw,44px)', fontWeight: 900 }}>
                <AnimatedCounter target={152} suffix="KM+" />
              </div>
              <p className="eyebrow" style={{ marginTop: '8px' }}>Road Development</p>
            </Reveal>
            <Reveal delay={0.3}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 'clamp(30px,3.4vw,44px)', fontWeight: 900 }}>
                <AnimatedCounter target={3850000} suffix="+" />
              </div>
              <p className="eyebrow" style={{ marginTop: '8px' }}>M&sup3; Earth Moved</p>
            </Reveal>
            <Reveal delay={0.4}>
              <div style={{ fontFamily: 'var(--display)', fontSize: 'clamp(30px,3.4vw,44px)', fontWeight: 900 }}>
                <AnimatedCounter target={20} />
              </div>
              <p className="eyebrow" style={{ marginTop: '8px' }}>Service Lines</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ ABOUT SNAPSHOT ============ */}
      <section>
        <div className="container">
          <div className="split-about" style={{ gap: '64px', alignItems: 'center' }}>
            <Reveal className="cut-frame" style={{ aspectRatio: '4/5' }}>
              <img src="/images/about-excavator.jpg" alt="Ambaai Infrastructure excavator staged at a commercial construction site" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Reveal>
            <Reveal delay={0.2}>
              <p className="eyebrow">Company overview</p>
              <h2 style={{ marginTop: '14px' }}>A well-known name in Kolhapur, built one project at a time.</h2>
              <p className="lede" style={{ marginTop: '20px', maxWidth: '62ch' }}>
                We work in canal work, dam work, excavation, earthmoving, road work and all classes of civil work, delivering large-volume projects for large, medium and small clients across South Maharashtra. Every project is managed by experienced engineers and site supervisors, using the finest materials and superior workmanship.
              </p>
              <ul style={{ marginTop: '28px', display: 'grid', gap: '14px' }}>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <span className="tag" style={{ flex: 'none' }}>01</span>
                  <span>Well-trained workers, supervisors and technicians on every site.</span>
                </li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <span className="tag" style={{ flex: 'none' }}>02</span>
                  <span>High-tech excavation equipment and a well-managed truck &amp; machine fleet.</span>
                </li>
                <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <span className="tag" style={{ flex: 'none' }}>03</span>
                  <span>Track record of delivering top-quality projects on time.</span>
                </li>
              </ul>
              <Link href="/about" className="btn btn-outline" style={{ marginTop: '32px' }}>
                More About Us <span className="btn-arrow" aria-hidden="true">&rarr;</span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section style={{ background: 'var(--green-deep)', color: 'var(--paper)' }}>
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow on-dark">What we execute</p>
              <h2 style={{ color: 'var(--paper)' }}>Twenty work groups, one site team.</h2>
            </div>
            <Link href="/services" className="btn btn-outline on-dark">
              All Services <span className="btn-arrow" aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <Reveal className="grid-4" style={{ gap: '1px', background: 'var(--line-dark)', border: '1px solid var(--line-dark)' }}>
            <div style={{ background: 'var(--green-deep)', padding: '26px 22px' }}>
              <p className="eyebrow on-dark">Earthworks</p>
              <p style={{ marginTop: '10px', fontFamily: 'var(--display)', fontWeight: 800, fontSize: '19px' }}>Excavation &amp; Site Grading</p>
            </div>
            <div style={{ background: 'var(--green-deep)', padding: '26px 22px' }}>
              <p className="eyebrow on-dark">Roads</p>
              <p style={{ marginTop: '10px', fontFamily: 'var(--display)', fontWeight: 800, fontSize: '19px' }}>Highways &amp; Pavement Works</p>
            </div>
            <div style={{ background: 'var(--green-deep)', padding: '26px 22px' }}>
              <p className="eyebrow on-dark">Structures</p>
              <p style={{ marginTop: '10px', fontFamily: 'var(--display)', fontWeight: 800, fontSize: '19px' }}>RCC &amp; Foundation Works</p>
            </div>
            <div style={{ background: 'var(--green-deep)', padding: '26px 22px' }}>
              <p className="eyebrow on-dark">Utilities</p>
              <p style={{ marginTop: '10px', fontFamily: 'var(--display)', fontWeight: 800, fontSize: '19px' }}>Drainage &amp; Site Development</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ FEATURED PROJECTS ============ */}
      <section>
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2>Projects that moved the ground.</h2>
            </div>
            <Link href="/projects" className="btn btn-outline">
              Full Project List <span className="btn-arrow" aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="grid-3" style={{ gap: '24px' }}>
            <Reveal delay={0.1} className="bg-white-panel" style={{ padding: '26px' }}>
              <div className="lift-diagram" style={{ marginBottom: '18px' }}>
                <div className="bar" style={{ width: '100%' }}></div><div className="bar" style={{ width: '44%' }}></div><div className="bar" style={{ width: '0' }}></div><div className="bar" style={{ width: '0' }}></div><div className="bar" style={{ width: '0' }}></div>
              </div>
              <span className="tag">JSW Steel &middot; 2025&ndash;26</span>
              <h3 style={{ fontSize: '20px', marginTop: '14px' }}>Khopoli, Raigad</h3>
              <p style={{ color: 'var(--ink-soft)', marginTop: '8px', fontSize: '14.5px' }}>Large-scale earthwork package &mdash; 8,00,000 m&sup3; of material handled.</p>
            </Reveal>

            <Reveal delay={0.2} className="bg-white-panel" style={{ padding: '26px' }}>
              <div className="lift-diagram" style={{ marginBottom: '18px' }}>
                <div className="bar" style={{ width: '100%' }}></div><div className="bar" style={{ width: '0' }}></div><div className="bar" style={{ width: '0' }}></div><div className="bar" style={{ width: '0' }}></div><div className="bar" style={{ width: '0' }}></div>
              </div>
              <span className="tag">Synergy Infra Pune &middot; 2014&ndash;15</span>
              <h3 style={{ fontSize: '20px', marginTop: '14px' }}>Tide Madhyam Prakalpa Dam, Ratnagiri</h3>
              <p style={{ color: 'var(--ink-soft)', marginTop: '8px', fontSize: '14.5px' }}>7,40,000 m&sup3; embankment &mdash; our founding dam project.</p>
            </Reveal>

            <Reveal delay={0.3} className="bg-white-panel" style={{ padding: '26px' }}>
              <div className="lift-diagram" style={{ marginBottom: '18px' }}>
                <div className="bar" style={{ width: '32%' }}></div><div className="bar" style={{ width: '0' }}></div><div className="bar" style={{ width: '0' }}></div><div className="bar" style={{ width: '0' }}></div><div className="bar" style={{ width: '0' }}></div>
              </div>
              <span className="tag">DP Jain Infra &middot; 2021&ndash;22</span>
              <h3 style={{ fontSize: '20px', marginTop: '14px' }}>NH-10, Karad &ndash; Satara</h3>
              <p style={{ color: 'var(--ink-soft)', marginTop: '8px', fontSize: '14.5px' }}>10 km of 6-lane national highway &mdash; 1,20,000 m&sup3; embankment.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============ GALLERY ============ */}
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">On site</p>
              <h2>Equipment &amp; fleet at work.</h2>
            </div>
          </div>
          <Reveal className="gallery-mosaic" style={{ gap: '14px' }}>
            <div className="cut-frame" style={{ gridRow: '1/3' }}><img src="/images/quarry-lake.jpg" alt="Excavator" style={{ width: '100%', height: '100%', objectFit: 'cover' }}/></div>
            <div className="cut-frame"><img src="/images/gal-016.jpg" alt="Road roller" style={{ width: '100%', height: '100%', objectFit: 'cover' }}/></div>
            <div className="cut-frame"><img src="/images/gal-021.jpg" alt="Asphalt paver" style={{ width: '100%', height: '100%', objectFit: 'cover' }}/></div>
            <div className="cut-frame"><img src="/images/fleet-parked.jpg" alt="Fleet" style={{ width: '100%', height: '100%', objectFit: 'cover' }}/></div>
            <div className="cut-frame"><img src="/images/gal-030.jpg" alt="Hydraulic excavator" style={{ width: '100%', height: '100%', objectFit: 'cover' }}/></div>
          </Reveal>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section style={{ background: 'var(--clay)', color: 'var(--white)', paddingBlock: '70px' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '30px', flexWrap: 'wrap' }}>
          <div>
            <p className="eyebrow" style={{ color: 'rgba(251,249,243,0.85)' }}>&mdash; Have ground to move?</p>
            <h2 style={{ color: 'var(--white)', fontSize: 'clamp(26px,3vw,38px)', marginTop: '12px' }}>Let's talk about your next project.</h2>
          </div>
          <Link href="/contact" className="btn" style={{ background: 'var(--white)', color: 'var(--clay)' }}>
            Contact Ambaai <span className="btn-arrow" aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>
    </>
  );
}
