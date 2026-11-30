import { useEffect, useRef, useState } from "react";
import { useModalScrollLock, handleBackdropScroll } from "../lib/scrollLock.ts";

export function useObjectUrl(source: Blob | File | string | null | undefined): string {
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (!source) {
      setUrl("");
      return;
    }
    if (typeof source === "string") {
      setUrl(source);
      return;
    }
    const objectUrl = URL.createObjectURL(source);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [source]);

  return url;
}

export function useAuthenticatedBlob(
  enabled: boolean,
  loader: () => Promise<Blob>,
  revision: string,
): { url: string; error: string; loading: boolean } {
  const [blob, setBlob] = useState<Blob | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const url = useObjectUrl(blob);
  const loaderRef = useRef(loader);
  loaderRef.current = loader;

  useEffect(() => {
    if (!enabled) {
      setBlob(null);
      setError("");
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError("");
    void loaderRef.current()
      .then((next) => {
        if (!cancelled) setBlob(next);
      })
      .catch(() => {
        if (!cancelled) {
          setBlob(null);
          setError("Image could not be loaded.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [enabled, revision]);

  return { url, error, loading };
}

export function ImagePreviewDialog({
  title,
  src,
  onClose,
}: {
  title: string;
  src: string;
  onClose: () => void;
}) {
  useModalScrollLock(true);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="presentation"
      onMouseDown={onClose}
      onWheel={handleBackdropScroll}
      onTouchMove={handleBackdropScroll}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(14, 34, 27, 0.48)",
        zIndex: 10000,
        display: "grid",
        placeItems: "center",
        padding: 20,
        overflow: "hidden",
        overscrollBehavior: "contain",
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{
          width: "100%",
          maxWidth: 920,
          maxHeight: "calc(100vh - 40px)",
          background: "#fff",
          borderRadius: 16,
          border: "1px solid #dce5df",
          overflow: "hidden",
          overscrollBehavior: "contain",
          display: "flex",
          flexDirection: "column",
        }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 18px", flexShrink: 0 }}>
          <h3 style={{ margin: 0, fontSize: 17, color: "#16362b" }}>{title}</h3>
          <button type="button" aria-label="Close dialog" onClick={onClose} style={{ border: 0, background: "transparent", cursor: "pointer", fontSize: 18, color: "#8c9e96" }}>
            ✕
          </button>
        </div>
        <div style={{ padding: "0 18px 18px", overflow: "auto", overscrollBehavior: "contain", flex: "1 1 auto", background: "#f7f9f7" }}>
          <img
            src={src}
            alt={title}
            style={{ display: "block", width: "100%", height: "auto", maxHeight: "72vh", objectFit: "contain", margin: "0 auto" }}
          />
        </div>
      </div>
    </div>
  );
}
