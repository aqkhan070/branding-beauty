import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_URL = "https://wa.me/923454550929";

export function WhatsAppFab() {
  return (
    <div className="fixed right-4 bottom-6 z-40 flex flex-col gap-3 md:right-6 md:bottom-6">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp chat with Eazisols"
        className="floating-action-btn floating-action-btn--whatsapp grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_rgba(37,211,102,0.35)] md:h-14 md:w-14"
      >
        <FaWhatsapp className="relative z-10 h-5 w-5 md:h-6 md:w-6" />
      </a>
    </div>
  );
}
