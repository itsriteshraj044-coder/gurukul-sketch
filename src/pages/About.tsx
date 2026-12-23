import { useRef } from 'react';
import { Ear, PenTool, ScanSearch, MessageSquareHeart, ClipboardCheck, Eye, Images } from 'lucide-react';
import { Seo } from '../components/Seo';
import { PageHero } from '../components/PageHero';
import { RevealText } from '../components/RevealText';
import { CTASection } from '../components/CTASection';
import { usePageMotion } from '../hooks/usePageMotion';
import { useGsap } from '../hooks/useGsap';
import { gsap } from '../utils/gsap';
import { allowRichMotion } from '../utils/motion';
import { artworkById } from '../data/artworks';
import '../styles/pages.css';

const heroMain = artworkById('radha-krishna-canvas');
const heroSide = artworkById('buddha-lotus-canvas');
const storyArt = artworkById('street-vendor-painting');
const detailArt = artworkById('woman-contemporary-canvas');
const personalA = artworkById('interior-line-art');
const personalB = artworkById('lotus-pond-canvas');
const ctaArt = artworkById('calla-lily-sunset-canvas');

const approach = [
  { icon: Ear, title: 'We listen first', text: 'What you love, where the piece will hang, the colours of the room. Your space shapes the artwork.' },
  { icon: ScanSearch, title: 'We plan the piece', text: 'Size, composition, light and colour are worked out before the first confident stroke goes down.' },
  { icon: PenTool, title: 'We paint it by hand', text: 'Layer by layer, in watercolour, graphite or paint on canvas, refining until the piece feels finished.' },
];

const commitments = [
  { icon: MessageSquareHeart, text: 'We take the time to understand what the artwork means to you.' },
  { icon: ClipboardCheck, text: 'Size, medium and details are agreed with you before work begins.' },
  { icon: Eye, text: 'We pay attention to the small details that make a painting come alive.' },
  { icon: Images, text: 'Any photographs you share are treated with care and used only for your artwork.' },
];

const studioPieces = [
  { art: artworkById('himalayan-village-watercolour'), wide: true },
  { art: artworkById('oranges-still-life-watercolour'), wide: false },
  { art: artworkById('red-roof-cottage-watercolour'), wide: true },
  { art: artworkById('ganesha-veena-canvas'), wide: false },
  { art: artworkById('blue-leaves-canvas'), wide: true },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLElement>(null);
  const reelRef = useRef<HTMLElement>(null);
  usePageMotion(ref);

  // Attention to detail: the image slowly zooms in as you scroll, like leaning in.
  useGsap(detailRef, ({ reduced }) => {
    if (reduced) return;
    gsap.fromTo(
      '.detail-zoom',
      { scale: 1 },
      { scale: 1.35, ease: 'none', scrollTrigger: { trigger: '.detail-stage', start: 'top 80%', end: 'bottom 20%', scrub: 0.6 } },
    );
  });

  // Studio reel drifts sideways with scroll (no pinning; normal scrolling is never blocked).
  useGsap(reelRef, ({ reduced }) => {
    if (reduced) return;
    const amount = allowRichMotion() ? 18 : 8;
    gsap.fromTo(
      '.reel-track',
      { xPercent: amount / 2 },
      { xPercent: -amount, ease: 'none', scrollTrigger: { trigger: reelRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 } },
    );
  });

  return (
    <div ref={ref} data-motion-scope>
      <Seo
        title="About Us: Handmade Art for Your Walls"
        description="Sarvashiva creates original hand-painted art: spiritual and Indian contemporary paintings, landscapes, watercolours, florals and pencil portraits, from Gurgaon, Haryana."
      />
      <PageHero
        className="about-hero"
        eyebrow="About Sarvashiva"
        title={['Art That Brings', '*a Room to Life.*']}
        intro={
          <p>
            We create original, hand-painted art: spiritual and Indian contemporary canvases, landscapes,
            watercolours, florals and pencil portraits, each made for one home, one office or one person.
          </p>
        }
        media={
          <div className="ah-compose">
            <div className="ah-main media" data-clip>
              <div className="clip-inner">
                <img src={heroMain.image} alt={heroMain.alt} width={heroMain.width} height={heroMain.height} fetchPriority="high" />
              </div>
            </div>
            <div className="ah-side art-frame" data-speed="0.3">
              <img src={heroSide.thumbnail} alt={heroSide.alt} width={heroSide.width} height={heroSide.height} />
            </div>
            <span className="ah-stripe stripe-bar" aria-hidden />
          </div>
        }
      />

      {/* ---------- Our story ---------- */}
      <section className="section section--cream" aria-labelledby="story-title">
        <div className="container story-grid">
          <div className="story-media media" data-clip>
            <div className="clip-inner">
              <img src={storyArt.image} alt={storyArt.alt} width={storyArt.width} height={storyArt.height} loading="lazy" />
            </div>
          </div>
          <div className="story-copy">
            <p className="eyebrow" data-reveal>Our story</p>
            <RevealText lines={['More than', '*a print.*']} className="h2" id="story-title" />
            <div className="story-text" data-reveal>
              <p className="lead">
                Sarvashiva exists for a simple reason: the walls we live with deserve real, hand-made art, not a
                mass-produced print.
              </p>
              <p>
                A painting made by hand slows a moment down. It asks someone to look closely at a face, a street, the
                light on a mountain lake, and to put that on paper or canvas with care. That same care goes into every
                piece, whether it is a Buddha for a living room, a Radha Krishna canvas, a watercolour of a quiet
                cottage or a pencil portrait for an anniversary.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Creative approach ---------- */}
      <section className="section" aria-labelledby="approach-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow" data-reveal>Our creative approach</p>
              <RevealText lines={['Look closely.', '*Then paint.*']} className="h2" id="approach-title" />
            </div>
            <p className="lead" data-reveal>
              A good painting is rarely about copying a photo line for line. It is about noticing what makes a subject
              special, and keeping it.
            </p>
          </div>
          <ol className="approach-list" data-reveal-stagger>
            {approach.map((a, i) => (
              <li key={a.title}>
                <span className="approach-num">0{i + 1}</span>
                <a.icon size={24} aria-hidden className="approach-icon" />
                <h3 className="h3">{a.title}</h3>
                <p>{a.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Attention to detail ---------- */}
      <section className="section section--cream detail" ref={detailRef} aria-labelledby="detail-title">
        <div className="container detail-grid">
          <div className="detail-copy">
            <p className="eyebrow" data-reveal>Attention to detail</p>
            <RevealText lines={['The small things', '*are the whole thing.*']} className="h2" id="detail-title" />
            <p className="lead" data-reveal>
              The pattern on a golden jhumka, the fold of a dupatta, the shine of a bindi, the light on a lotus petal.
              These are the details people notice first when they stand in front of a painting.
            </p>
            <p className="hand detail-hand" data-reveal>keep scrolling, lean in ↓</p>
          </div>
          <div className="detail-stage media" data-reveal>
            <img
              className="detail-zoom"
              src={detailArt.image}
              alt={`Detail of ${detailArt.title}: ${detailArt.alt}`}
              width={detailArt.width}
              height={detailArt.height}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ---------- Personalized artwork ---------- */}
      <section className="section" aria-labelledby="personal-title">
        <div className="container personal-grid">
          <div className="personal-copy">
            <p className="eyebrow" data-reveal>Personalized artwork</p>
            <RevealText lines={['Made for one home,', '*one story.*']} className="h2" id="personal-title" />
            <p className="lead" data-reveal>
              Line art for a modern workspace. A lotus canvas for a quiet bedroom. A large landscape for the wall above
              the sofa. Each piece is planned around the people and the place it is made for.
            </p>
          </div>
          <div className="personal-media">
            <div className="personal-a media" data-clip>
              <div className="clip-inner">
                <img src={personalA.image} alt={personalA.alt} width={personalA.width} height={personalA.height} loading="lazy" />
              </div>
            </div>
            <div className="personal-b media" data-clip data-speed="0.2">
              <div className="clip-inner">
                <img src={personalB.thumbnail} alt={personalB.alt} width={personalB.width} height={personalB.height} loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Value of handmade ---------- */}
      <section className="section section--cream handmade" ref={reelRef} aria-labelledby="handmade-title">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <p className="eyebrow" data-reveal>The value of handmade art</p>
              <RevealText lines={['A print takes a second.', '*This takes care.*']} className="h2" id="handmade-title" />
            </div>
            <p className="lead" data-reveal>
              Every stroke in a hand-made piece is a decision an artist made while painting it. That is what gives it a
              warmth no print can copy, and why it becomes something to keep.
            </p>
          </div>
        </div>
        <div className="reel" aria-label="More from the studio">
          <div className="reel-track">
            {studioPieces.map(({ art, wide }) => (
              <figure key={art.id} className={`reel-item ${wide ? 'reel-item--wide' : ''}`}>
                <div className="video-frame">
                  <img src={art.thumbnail} alt={art.alt} width={art.width} height={art.height} loading="lazy" />
                </div>
              </figure>
            ))}
          </div>
        </div>
        <p className="container reel-caption hand">more from the studio</p>
      </section>

      {/* ---------- Commitment ---------- */}
      <section className="section commitment" aria-labelledby="commit-title">
        <div className="container commit-grid">
          <div>
            <p className="eyebrow" data-reveal>Our commitment</p>
            <RevealText lines={['To every customer,', '*every time.*']} className="h2" id="commit-title" />
          </div>
          <ul className="commit-list" data-reveal-stagger>
            {commitments.map((c, i) => (
              <li key={c.text} style={{ ['--accent' as string]: ['var(--c-royal)', 'var(--c-green-deep)', 'var(--c-orange)', 'var(--c-purple)'][i] }}>
                <c.icon size={22} aria-hidden />
                <p>{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        title={['Ready for a piece', 'that’s *made for you?*']}
        text="Browse the gallery for inspiration, or tell us about your idea and we will take it from there."
        secondary="gallery"
        image={{ src: ctaArt.thumbnail!, alt: ctaArt.alt!, width: ctaArt.width, height: ctaArt.height }}
      />
    </div>
  );
}
