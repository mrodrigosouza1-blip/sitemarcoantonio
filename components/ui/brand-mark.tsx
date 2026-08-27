import Image from "next/image";
import { siteConfig } from "@/src/config/site";

type BrandMarkProps = {
  compact?: boolean;
};

export function BrandMark({ compact = false }: BrandMarkProps) {
  if (siteConfig.hasBrandLogo) {
    return (
      <Image
        src="/images/brand/marcantonio-logo-v4.png"
        alt={`${siteConfig.brandName} ${siteConfig.tagline}`}
        width={compact ? 140 : 220}
        height={compact ? 44 : 70}
        className="h-auto w-auto object-contain"
        priority={compact}
      />
    );
  }

  return (
    <div className="inline-flex items-center gap-3">
      <div className="grid h-11 w-11 place-content-center rounded-full border border-[#64748B]/60 bg-[#FFFFFF] text-xl font-semibold text-[#1F2937]">
        M
      </div>
      <div className="leading-tight">
        <p className="text-sm tracking-[0.28em] text-[#111827]">MARCANTONIO</p>
        <p className="text-[10px] tracking-[0.2em] text-[#64748B]">L&apos;HAIR SYSTEM DESIGN</p>
      </div>
    </div>
  );
}
