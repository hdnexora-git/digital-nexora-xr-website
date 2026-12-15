import { useEffect, useRef, useState } from "react";

import { trackWhatsAppClick } from "../analytics/googleAnalytics";
import { services } from "../constants/content";
import { generalMessage, serviceMessage, whatsappUrl } from "../constants/whatsapp";

const WhatsAppIcon = ({ className }: { className: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const WhatsAppChat = () => {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleChat = (source: string) => {
    trackWhatsAppClick(source);
    setOpen(false);
  };

  return (
    <aside className="whatsapp-chat" aria-label="WhatsApp chat">
      {open && (
        <div id="whatsapp-panel" className="whatsapp-panel">
          <div className="whatsapp-panel-header">
            <WhatsAppIcon className="h-6 w-6 shrink-0" />
            <p>HD NEXORA WEBTEC</p>
          </div>
          <div className="whatsapp-panel-body">
            <p>Hello! Welcome to HD NEXORA WEBTEC. Which service can we help you with today?</p>
            <ul>
              {services.map((service) => (
                <li key={service.path}>
                  <a
                    href={whatsappUrl(serviceMessage(service.title))}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleChat(`chat_${service.title}`)}
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
            <a
              className="whatsapp-panel-general"
              href={whatsappUrl(generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleChat("chat_general")}
            >
              Ask About All Services
            </a>
          </div>
        </div>
      )}
      <button
        ref={toggleRef}
        type="button"
        className="whatsapp-toggle"
        aria-label={open ? "Close WhatsApp chat" : "Chat with us on WhatsApp"}
        aria-expanded={open}
        aria-controls={open ? "whatsapp-panel" : undefined}
        onClick={() => setOpen(!open)}
      >
        {open ? <span aria-hidden="true">✕</span> : <WhatsAppIcon className="h-8 w-8" />}
      </button>
    </aside>
  );
};

export default WhatsAppChat;
