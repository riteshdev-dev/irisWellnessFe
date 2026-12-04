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
  const [retryNonce, setRetryNonce] = useState<number>(0);

  useEffect(() => {
    setFailed(false);
    setRetryNonce(0);
  }, [file]);

  if (!file || failed) {
    return <span className={`media-fallback ${className ?? ""}`} aria-hidden="true" />;
  }

  const baseSrc = `${API_URL.replace(/\/$/, "")}/api/media/${mediaRequestPath(file)}`;
  const src = retryNonce > 0 ? `${baseSrc}?r=${retryNonce}` : baseSrc;
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      style={{ objectFit: fit }}
      onError={() => {
        if (retryNonce === 0) {
          setRetryNonce(Date.now());
        } else {
          setFailed(true);
        }
      }}
    />
  );
}
