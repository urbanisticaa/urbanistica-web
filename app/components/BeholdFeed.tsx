"use client";

import { useEffect, useRef } from "react";

export default function BeholdFeed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!document.getElementById("behold-widget-script")) {
      const script = document.createElement("script");
      script.id = "behold-widget-script";
      script.type = "module";
      script.src = "https://w.behold.so/widget.js";
      document.head.appendChild(script);
    }

    if (containerRef.current) {
      containerRef.current.innerHTML = "";

      const widget = document.createElement("behold-widget");
      widget.setAttribute("feed-id", "jsLAy9AL2e6gFzVLKYm6");

      containerRef.current.appendChild(widget);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="behold-wrapper"
    />
  );
}