"use client";

import { useEffect, useState } from "react";
import { siteUrl } from "@/lib/seo";

export function QrCodeCard() {
  const [qr, setQr] = useState<string | null>(null);
  const [target, setTarget] = useState(`${siteUrl}/#menu`);

  useEffect(() => {
    let cancelled = false;
    const url = `${window.location.origin}/#menu`;

    import("qrcode")
      .then((QRCode) =>
        QRCode.toDataURL(url, {
          errorCorrectionLevel: "M",
          margin: 1,
          width: 360,
          color: { dark: "#202326", light: "#f1ede5" },
        })
      )
      .then((dataUrl) => {
        if (cancelled) return;
        setTarget(url);
        setQr(dataUrl);
      })
      .catch(() => {
        if (!cancelled) setQr(null);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="flex items-center gap-5 border border-concrete/30 bg-charcoal/60 p-4">
      <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden bg-ivory p-1.5 sm:h-32 sm:w-32">
        {qr ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={qr}
            alt={`QR code that opens the digital menu at ${target}`}
            className="h-full w-full object-contain"
          />
        ) : (
          <span className="text-center font-heading text-[0.55rem] font-bold uppercase tracking-[0.16em] text-charcoal/50">
            QR code loading…
          </span>
        )}
      </div>
      <div className="min-w-0">
        <p className="font-heading text-[0.58rem] font-bold uppercase tracking-[0.22em] text-burnt-light">
          Scan for the menu
        </p>
        <p className="mt-1.5 font-display text-2xl uppercase leading-none text-ivory sm:text-3xl">
          Digital menu
        </p>
        <p className="mt-2 break-all text-[0.68rem] leading-snug text-ivory/45">
          {target}
        </p>
        <p className="mt-2 text-[0.68rem] leading-snug text-ivory/45">
          Opens this site&apos;s menu. Regenerate after you set the final
          domain.
        </p>
      </div>
    </div>
  );
}
