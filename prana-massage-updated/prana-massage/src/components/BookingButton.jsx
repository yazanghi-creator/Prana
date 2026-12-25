"use client";

import Link from "next/link";

// Termin buchen link that also reports the "Termin Buchen Prana"
// Google Ads conversion, same as the buttons in Hero and ServicesSection.
export default function BookingButton({ className = "", children = "Termin buchen" }) {
  return (
    <Link
      href="/booking"
      className={className}
      onClick={() => {
        if (typeof window !== "undefined" && window.gtag_report_conversion) {
          window.gtag_report_conversion();
        }
      }}
    >
      {children}
    </Link>
  );
}
