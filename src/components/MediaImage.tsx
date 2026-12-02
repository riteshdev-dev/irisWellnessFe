import { useEffect, useState } from "react";
import { API_URL } from "../api/client.ts";

function mediaRequestPath(file: string): string {
  return file
    .split("?")[0]
    .replace(/^\/+/, "")
    .split("/")
    .map((part) => encodeURIComponent(part))
    .join("/");
}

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
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [file]);

  if (!file || failed) {
    return <span className={`media-fallback ${className ?? ""}`} aria-hidden="true" />;
  }

  const src = `${API_URL.replace(/\/$/, "")}/api/media/${mediaRequestPath(file)}`;
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      style={{ objectFit: fit }}
      onError={() => setFailed(true)}
    />
  );
}
