import Link from "next/link";
import type { ReactNode } from "react";
import { DISCLAIMERS, type DisclaimerId } from "@/lib/disclaimers";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`container ${className}`}>{children}</div>;
}

export function Readout({ children }: { children: ReactNode }) {
  return (
    <span className="readout">
      <span className="tick" aria-hidden />
      {children}
    </span>
  );
}

type BtnProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost";
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  ariaLabel?: string;
};
export function Button({ children, href, onClick, variant = "primary", className = "", external, type = "button", ariaLabel }: BtnProps) {
  const cls = `btn btn-${variant} ${className}`;
  if (href) {
    if (external) {
      return (
        <a className={cls} href={href} onClick={onClick} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>
          {children}
        </a>
      );
    }
    return (
      <Link className={cls} href={href} onClick={onClick} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} onClick={onClick} type={type} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Disclaimer({ id, className = "" }: { id: DisclaimerId; className?: string }) {
  return <p className={`disclaimer ${className}`}>{DISCLAIMERS[id]}</p>;
}
