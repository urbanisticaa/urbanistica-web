"use client";

import { useEffect } from "react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "behold-widget": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        "feed-id": string;
      };
    }
  }
}

export default function BeholdFeed() {
  useEffect(() => {
    if (document.getElementById("behold-widget-script")) return;

    const script = document.createElement("script");
    script.id = "behold-widget-script";
    script.type = "module";
    script.src = "https://w.behold.so/widget.js";

    document.head.appendChild(script);
  }, []);

  return (
    <div className="behold-wrapper">
      <behold-widget feed-id="jsLAy9AL2e6gFzVLKYm6" />
    </div>
  );
}