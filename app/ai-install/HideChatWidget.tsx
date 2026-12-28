"use client";

import { useEffect } from "react";

function hideChatWidgets() {
  document
    .querySelectorAll<HTMLElement>(
      "chat-widget, #lc_text-widget, .lc_text-widget, [data-widget-id='6b259ad0cef989618155ae28']"
    )
    .forEach((el) => {
      el.style.setProperty("display", "none", "important");
    });

  document.querySelectorAll("iframe").forEach((iframe) => {
    const src = iframe.getAttribute("src") ?? "";
    if (
      src.includes("chat-widget") ||
      src.includes("widgets.leadconnectorhq.com")
    ) {
      iframe.style.setProperty("display", "none", "important");
      const parent = iframe.parentElement;
      if (parent && parent !== document.body) {
        parent.style.setProperty("display", "none", "important");
      }
    }
  });
}

export function HideChatWidget() {
  useEffect(() => {
    hideChatWidgets();
    const observer = new MutationObserver(hideChatWidgets);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
}
