import { ArrowDown, Building2, Compass, House, Map, Palette } from 'lucide-react';
import { RevealText } from '../RevealText';
import { WhatsAppGlyph } from '../WhatsAppButton';
import { vastuServices, type VastuService } from '../../data/vastu';
import { vastuWhatsappMessage, whatsappLink } from '../../utils/whatsapp';

const icons: Record<VastuService['icon'], typeof House> = {
  house: House,
  building: Building2,
  map: Map,
  palette: Palette,
};

/** Vastu consultation band, shown right below the homepage hero. */
export function VastuConsultation() {
  return (
    <section className="vastu-consult" id="vastu-consultation" aria-labelledby="vastu-consult-title">
      <Compass className="vastu-consult-bg" aria-hidden />
      <div className="container vastu-consult-grid">
        <div className="vastu-consult-copy">
          <p className="eyebrow vastu-consult-eyebrow" data-reveal>Vastu consultation</p>
          <RevealText lines={['Balance your space,', '*the Vastu way.*']} className="h2" id="vastu-consult-title" />
          <p className="lead" data-reveal>
            Along with paintings, we offer Vastu Shastra consultation for homes, offices, shops and new plots. Practical
            guidance on directions, colours and placement, so your space supports health, harmony and growth.
          </p>
          <div className="btn-row" data-reveal>
            <a
              className="btn btn--whatsapp"
              href={whatsappLink(vastuWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppGlyph /> Book Vastu Consultation
            </a>
            <a href="#vastu-paintings" className="btn btn--light">
              Vastu painting guide <ArrowDown size={16} className="btn-icon" aria-hidden />
            </a>
          </div>
        </div>
        <ul className="vastu-services" data-reveal-stagger>
          {vastuServices.map((s) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.title}>
                <span className="vastu-service-icon"><Icon size={20} aria-hidden /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
