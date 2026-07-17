"use client";
import { useState } from "react";
import { VehicleImage } from "./ui/VehicleImage";
import { useAnalytics } from "@/lib/analytics/context";
import type { VehiclePhoto } from "@/lib/inventory/types";

export function VehicleGallery({ photos, stock }: { photos: VehiclePhoto[]; stock: string }) {
  const track = useAnalytics();
  const [i, setI] = useState(0);
  const list = photos.length ? photos : [{ alt: "Vehicle" }];

  const select = (idx: number) => {
    setI(idx);
    track("vdp_gallery_interaction", { stock, index: idx });
  };

  return (
    <div className="gallery">
      <div className="gallery-main">
        <VehicleImage photo={list[i]} priority sizes="(max-width: 920px) 100vw, 60vw" />
        <span className="gallery-count">{i + 1} / {list.length}</span>
      </div>
      {list.length > 1 && (
        <div className="gallery-thumbs" role="tablist" aria-label="Vehicle photos">
          {list.map((p, idx) => (
            <button key={idx} role="tab" aria-selected={idx === i} className={`gthumb ${idx === i ? "sel" : ""}`} onClick={() => select(idx)}>
              <VehicleImage photo={p} sizes="120px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
