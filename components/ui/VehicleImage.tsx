import Image from "next/image";
import type { VehiclePhoto } from "@/lib/inventory/types";

/**
 * Responsive vehicle image. Uses next/image for real photos (from the feed CDN)
 * and a branded line-art placeholder when no URL exists — so there are never
 * broken images in staging.
 */
export function VehicleImage({
  photo,
  priority = false,
  className = "",
  sizes = "(max-width: 768px) 100vw, 33vw",
}: {
  photo?: VehiclePhoto;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  if (photo?.url) {
    return (
      <div className={`veh-img ${className}`}>
        <Image src={photo.url} alt={photo.alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />
      </div>
    );
  }
  return (
    <div className={`veh-img veh-img--placeholder ${className}`} role="img" aria-label={photo?.alt ?? "Vehicle photo"}>
      <svg viewBox="0 0 560 240" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M70 168 L112 108 C120 96 132 90 146 90 L360 90 C372 90 384 94 393 103 L448 154 L520 166 C534 168 544 179 544 193" stroke="#1C1C1E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M46 168 L544 168" stroke="#1C1C1E" strokeWidth="2.4" />
        <path d="M150 96 L246 96 L246 150 L120 150 Z" stroke="#C7C7CC" strokeWidth="1.6" />
        <path d="M258 96 L350 96 C362 96 372 100 380 108 L420 150 L258 150 Z" stroke="#C7C7CC" strokeWidth="1.6" />
        <circle cx="168" cy="168" r="34" fill="#F6F6F7" stroke="#1C1C1E" strokeWidth="2.4" />
        <circle cx="168" cy="168" r="15" stroke="#8A8A8F" strokeWidth="2" />
        <circle cx="446" cy="168" r="34" fill="#F6F6F7" stroke="#1C1C1E" strokeWidth="2.4" />
        <circle cx="446" cy="168" r="15" stroke="#8A8A8F" strokeWidth="2" />
        <path d="M96 132 L120 132" stroke="#E0322D" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="veh-img__tag">Photo coming soon</span>
    </div>
  );
}
