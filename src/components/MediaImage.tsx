import { useEffect, useState } from "react";
import { API_URL } from "../api/client.ts";

export function MediaImage({
  file,
  alt,
  className,
  fit = "cover",
}: {
  file: string | null | undefined;
  alt: string;
  className?: string;
  fit?: "cover" | "contain";
}) {
  const [src, setSrc] = useState("");

  useEffect(() => {
    if (!file) {
      setSrc("");
      return;
    }
    let active = true;
    let objectUrl = "";
    const path = file.split("?")[0].replace(/^\/+/, "");
    fetch(`${API_URL}/api/media/${path}`, { credentials: "include", cache: "no-store" })
      .then((response) => (response.ok ? response.blob() : Promise.reject(new Error("missing"))))
      .then((blob) => {
        objectUrl = URL.createObjectURL(blob);
        if (active) setSrc(objectUrl);
        else URL.revokeObjectURL(objectUrl);
      })
      .catch(() => {
        if (active) setSrc("");
      });
    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  if (!file || !src) {
    return <span className={`media-fallback ${className ?? ""}`} aria-hidden="true" />;
  }
  return <img className={className} src={src} alt={alt} style={{ objectFit: fit }} />;
}
