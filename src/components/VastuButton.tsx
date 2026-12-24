import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { vastuWhatsappMessage, whatsappLink } from '../utils/whatsapp';

/** Floating "Vastu Consultation" shortcut (bottom-left). Opens WhatsApp with a pre-filled booking message. */
export function VastuButton() {
  return (
    <motion.a
      className="vastu-float"
      href={whatsappLink(vastuWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book a Vastu consultation with Sarvashiva on WhatsApp (opens in a new tab)"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.4, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
    >
      <span className="vastu-float-icon" aria-hidden="true">
        <Compass size={22} />
      </span>
      <span className="vastu-float-text">
        <span className="vastu-float-label">Vastu Consultation</span>
        <span className="vastu-float-sub">Chat on WhatsApp</span>
      </span>
    </motion.a>
  );
}
