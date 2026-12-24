import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Ban, Check, Sparkles } from 'lucide-react';
import { RevealText } from '../RevealText';
import { WhatsAppGlyph } from '../WhatsAppButton';
import { artworkById } from '../../data/artworks';
import { vastuArtTips, vastuDirections, type VastuDirectionId } from '../../data/vastu';
import { vastuPaintingMessage, whatsappLink } from '../../utils/whatsapp';
import { ease } from '../../utils/motion';

/**
 * "Paintings according to Vastu" guide. The picker is laid out like the
 * Vastu Purusha Mandala: a 3 × 3 grid with North on top and the open
 * Brahmasthan in the centre.
 */
export function VastuPaintings() {
  const [active, setActive] = useState<VastuDirectionId>('ne');
  const dir = vastuDirections.find((d) => d.id === active)!;
  const art = artworkById(dir.art);
  const cells = [...vastuDirections.slice(0, 4), null, ...vastuDirections.slice(4)];

  return (
    <section className="section section--cream vastu-art" id="vastu-paintings" aria-labelledby="vastu-art-title">
      <div className="container">
        <div className="section-head section-head--split">
          <div>
            <p className="eyebrow" data-reveal>Paintings as per Vastu Shastra</p>
            <RevealText lines={['The right painting', 'on *the right wall.*']} className="h2" id="vastu-art-title" />
          </div>
          <p className="lead" data-reveal>
            In Vastu, every direction carries its own element and energy. A painting that matches it can invite peace,
            prosperity and good relationships. Pick a direction to see what suits that wall.
          </p>
        </div>

        <div className="vastu-guide">
          <div className="vastu-mandala-wrap" data-reveal>
            <span className="vastu-north" aria-hidden="true">N ↑</span>
            <div className="vastu-mandala" role="tablist" aria-label="Choose a direction">
              {cells.map((d) =>
                d ? (
                  <button
                    key={d.id}
                    type="button"
                    role="tab"
                    id={`vastu-tab-${d.id}`}
                    aria-selected={d.id === active}
                    aria-controls="vastu-panel"
                    className={`vastu-cell${d.id === active ? ' is-active' : ''}`}
                    onClick={() => setActive(d.id)}
                  >
                    <span className="vastu-cell-short">{d.short}</span>
                    <span className="vastu-cell-name">{d.sanskrit}</span>
                    <span className="vastu-cell-el">{d.element}</span>
                  </button>
                ) : (
                  <div key="centre" className="vastu-cell vastu-cell--centre" aria-hidden="true">
                    <span className="vastu-cell-name">Brahmasthan</span>
                    <span className="vastu-cell-el">keep open &amp; light</span>
                  </div>
                ),
              )}
            </div>
          </div>

          <div className="vastu-panel" id="vastu-panel" role="tabpanel" aria-labelledby={`vastu-tab-${dir.id}`} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={dir.id}
                className="vastu-panel-inner"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: ease.out } }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              >
                <figure className="vastu-panel-art art-frame">
                  <img src={art.thumbnail ?? art.image} alt={art.alt ?? art.title} width={art.width} height={art.height} loading="lazy" />
                  <figcaption>
                    <strong>{art.title}</strong>
                    <span>{dir.artNote}</span>
                  </figcaption>
                </figure>

                <div className="vastu-panel-copy">
                  <p className="vastu-panel-meta">
                    <span>{dir.element}</span>
                    <span>{dir.ruler}</span>
                  </p>
                  <h3 className="h3">
                    {dir.name} <em>({dir.sanskrit})</em>
                  </h3>
                  <p className="vastu-best"><Sparkles size={16} aria-hidden /> {dir.bestFor}</p>

                  <h4 className="vastu-sub">Paintings that suit this wall</h4>
                  <ul className="vastu-list">
                    {dir.paint.map((p) => (
                      <li key={p}><Check size={16} aria-hidden /> {p}</li>
                    ))}
                  </ul>

                  <h4 className="vastu-sub">Lucky colours</h4>
                  <ul className="vastu-swatches">
                    {dir.colours.map((c) => (
                      <li key={c.name}><span style={{ background: c.hex }} aria-hidden="true" />{c.name}</li>
                    ))}
                  </ul>

                  <p className="vastu-avoid"><Ban size={16} aria-hidden /> <span><strong>Avoid:</strong> {dir.avoid}</span></p>

                  <div className="btn-row">
                    <a
                      className="btn btn--whatsapp btn--small"
                      href={whatsappLink(vastuPaintingMessage(dir.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppGlyph /> Ask for a {dir.name} painting
                    </a>
                    <Link to="/custom-sketches#enquiry" className="text-link">
                      Order custom Vastu art <ArrowUpRight size={16} aria-hidden />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="vastu-tips" data-reveal>
          <h3 className="vastu-tips-title">Quick Vastu tips for wall art</h3>
          <ul>
            {vastuArtTips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
