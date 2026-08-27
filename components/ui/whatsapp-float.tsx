import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/src/config/site";
import { buildWhatsAppUrl } from "@/src/lib/contact";

type WhatsAppFloatProps = {
  message: string;
  label: string;
};

export function WhatsAppFloat({ message, label }: WhatsAppFloatProps) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#64748B]/70 bg-[#FFFFFF] text-[#111827] shadow-lg shadow-black/20 transition hover:bg-[#334155] hover:text-white"
    >
      <MessageCircle aria-hidden />
      <span className="sr-only">
        {label} {siteConfig.brandName}
      </span>
    </a>
  );
}
