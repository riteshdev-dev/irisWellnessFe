import { useMemo } from "react";
import logo from "../assets/logo.png";
import { API_URL } from "../api/client.ts";
import { formatCertificateTitle } from "../lib/formatTitle.ts";

interface CertificateTemplateProps {
  certificateCode: string;
  recipientName: string;
  courseTitle: string;
  issuedAt?: unknown;
  version?: string | number;
}

function formatCertificateDate(value: unknown): string {
  if (!value) return "—";
  const parsed = new Date(String(value));
  if (Number.isNaN(parsed.getTime())) return "—";
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function getStarPolygonPoints(cx: number, cy: number, outerR: number, innerR: number): string {
  const pts: string[] = [];
  const step = Math.PI / 5;
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = i * step - Math.PI / 2;
    pts.push(`${(cx + Math.cos(angle) * r).toFixed(2)},${(cy + Math.sin(angle) * r).toFixed(2)}`);
  }
  return pts.join(" ");
}

const templateCss = `
.irish-cert-scroll {
  width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  -webkit-overflow-scrolling: touch;
  padding: 2px 0;
}

.irish-cert-sheet {
  position: relative;
  width: 100%;
  min-width: 640px;
  aspect-ratio: 842 / 595;
  background: #ffffff;
  padding: 1.66%;
  box-sizing: border-box;
  container-type: inline-size;
  box-shadow: 0 10px 30px rgba(15, 42, 34, 0.08);
  border-radius: 4px;
}

.irish-cert-artboard {
  position: relative;
  width: 100%;
  height: 100%;
  background: #ffffff;
  border: 1px solid #dce2df;
  overflow: hidden;
  box-sizing: border-box;
}

.irish-cert-bg-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
  user-select: none;
}

.irish-cert-content {
  position: absolute;
  left: 33.91%;
  right: 5.64%;
  top: 4.5%;
  bottom: 4.4%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  text-align: center;
  z-index: 1;
}

.irish-cert-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.irish-cert-logo {
  max-width: 14.3cqw;
  max-height: 7.4cqw;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
  margin-bottom: 1.45cqw;
}

.irish-cert-sheet .irish-cert-heading {
  font-family: "Cormorant Garamond", Georgia, "Times New Roman", serif !important;
  font-size: 3.3cqw;
  font-weight: 600;
  letter-spacing: 0.6cqw;
  line-height: 1.08;
  color: #124b39;
  margin: 0;
  text-transform: uppercase;
  padding-left: 0.6cqw;
}

.irish-cert-sheet .irish-cert-subheading {
  font-family: "Manrope", ui-sans-serif, system-ui, sans-serif !important;
  font-size: 1.45cqw;
  font-weight: 500;
  letter-spacing: 0.52cqw;
  line-height: 1.25;
  color: #1a5240;
  margin: 0.55cqw 0 0;
  text-transform: uppercase;
  padding-left: 0.52cqw;
}

.irish-cert-recipient-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 0 1.4cqw;
}

.irish-cert-sheet .irish-cert-label {
  font-family: "Manrope", ui-sans-serif, system-ui, sans-serif !important;
  font-size: 1.37cqw;
  font-weight: 500;
  color: #52625b;
  line-height: 1.35;
  margin: 0;
}

.irish-cert-sheet .irish-cert-recipient {
  font-family: "Cormorant Garamond", Georgia, "Times New Roman", serif !important;
  font-style: italic !important;
  font-weight: 700;
  color: #b48732;
  line-height: 1.15;
  margin: 0.9cqw 0 1.15cqw;
  max-width: 100%;
  overflow-wrap: break-word;
  word-break: break-word;
}

.irish-cert-sheet .irish-cert-course {
  font-family: "Cormorant Garamond", Georgia, "Times New Roman", serif !important;
  font-style: normal !important;
  font-weight: 700;
  color: #104635;
  line-height: 1.22;
  margin: 0.85cqw 0 0;
  max-width: 100%;
  overflow-wrap: break-word;
  word-break: break-word;
}

.irish-cert-credentials {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: end;
  width: 100%;
  gap: 2cqw;
  margin-top: 0.4cqw;
}

.irish-cert-qr-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
}

.irish-cert-qr-frame {
  width: 10.7cqw;
  height: 10.7cqw;
  padding: 0.48cqw;
  background: #ffffff;
  border: 1px solid #dce2df;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.irish-cert-qr-img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
}

.irish-cert-sheet .irish-cert-qr-caption {
  font-family: "Manrope", ui-sans-serif, system-ui, sans-serif !important;
  font-size: 1.08cqw;
  font-weight: 500;
  color: #2f4f44;
  margin-top: 0.85cqw;
  white-space: nowrap;
}

.irish-cert-sign-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
}

.irish-cert-sign-img {
  max-width: 16.6cqw;
  max-height: 5.2cqw;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
  margin: 0 auto 0.45cqw;
  mix-blend-mode: multiply;
}

.irish-cert-sign-line {
  width: 21cqw;
  height: 1.5px;
  background: #b78b36;
  margin-bottom: 0.8cqw;
}

.irish-cert-sheet .irish-cert-sign-name {
  font-family: "Manrope", ui-sans-serif, system-ui, sans-serif !important;
  font-size: 1.32cqw;
  font-weight: 700;
  color: #124b39;
  line-height: 1.25;
}

.irish-cert-sheet .irish-cert-sign-title,
.irish-cert-sheet .irish-cert-sign-org {
  font-family: "Manrope", ui-sans-serif, system-ui, sans-serif !important;
  font-size: 1.1cqw;
  font-weight: 500;
  color: #4f5f58;
  line-height: 1.35;
}

.irish-cert-sheet .irish-cert-footer,
.irish-cert-sheet .irish-cert-footer span {
  font-family: "Manrope", ui-sans-serif, system-ui, sans-serif !important;
}

.irish-cert-footer {
  width: 100%;
  border-top: 1px solid #d4dbd7;
  padding-top: 1.25cqw;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2cqw;
  font-size: 1.12cqw;
  font-weight: 500;
  color: #4d5d56;
}
`;

export function CertificateTemplate({
  certificateCode,
  recipientName,
  courseTitle,
  issuedAt,
  version = "1",
}: CertificateTemplateProps) {
  const formattedName = formatCertificateTitle(recipientName) || "Certificate Holder";
  const formattedCourse = formatCertificateTitle(courseTitle) || "Training Course";
  const formattedDate = formatCertificateDate(issuedAt);

  const nameFontSize = useMemo(() => {
    const len = formattedName.length;
    if (len > 34) return "2.7cqw";
    if (len > 26) return "3.2cqw";
    if (len > 20) return "3.65cqw";
    return "4.15cqw";
  }, [formattedName]);

  const courseFontSize = useMemo(() => {
    const len = formattedCourse.length;
    if (len > 55) return "1.8cqw";
    if (len > 40) return "2.05cqw";
    return "2.45cqw";
  }, [formattedCourse]);

  const aw = 814;
  const ah = 567;
  const badgeCx = 0.172 * aw;
  const badgeCy = 0.3 * ah;
  const badgeR = 0.064 * aw;
  const starPoints = useMemo(
    () => getStarPolygonPoints(badgeCx, badgeCy, badgeR * 0.42, badgeR * 0.175),
    [badgeCx, badgeCy, badgeR],
  );

  return (
    <div className="irish-cert-scroll">
      <style>{templateCss}</style>
      <div className="irish-cert-sheet">
        <div className="irish-cert-artboard">
          <svg
            className="irish-cert-bg-svg"
            viewBox={`0 0 ${aw} ${ah}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Light ivory geometric wedge */}
            <polygon
              points={`${0.24 * aw},0 ${0.415 * aw},0 ${0.22 * aw},${0.56 * ah} ${0.1 * aw},${0.4 * ah}`}
              fill="#ecebe4"
            />
            {/* Top-left emerald green shape */}
            <polygon
              points={`0,0 ${0.255 * aw},0 ${0.135 * aw},${0.42 * ah} 0,${0.22 * ah}`}
              fill="#0d5c43"
            />
            {/* Middle dark pine green band */}
            <polygon
              points={`0,${0.215 * ah} ${0.312 * aw},${0.695 * ah} ${0.2 * aw},${0.96 * ah} 0,${0.54 * ah}`}
              fill="#114f3c"
            />
            {/* Bottom deep forest green corner */}
            <polygon
              points={`0,${0.535 * ah} ${0.282 * aw},${ah} 0,${ah}`}
              fill="#0d4031"
            />

            {/* Golden achievement badge */}
            <circle cx={badgeCx} cy={badgeCy} r={badgeR} fill="#b5872f" />
            <circle cx={badgeCx} cy={badgeCy} r={badgeR * 0.855} fill="#e4c16d" />
            <circle
              cx={badgeCx}
              cy={badgeCy}
              r={badgeR * 0.7}
              fill="none"
              stroke="#fdf8ea"
              strokeWidth="1.8"
              strokeDasharray="2.2 3.4"
            />
            <polygon points={starPoints} fill="#fcf7ea" />
          </svg>

          <div className="irish-cert-content">
            <div className="irish-cert-header">
              <img src={logo} alt="IRISH Wellness" className="irish-cert-logo" />
              <div className="irish-cert-heading">CERTIFICATE</div>
              <div className="irish-cert-subheading">OF COMPLETION</div>
            </div>

            <div className="irish-cert-recipient-block">
              <p className="irish-cert-label">This Certifies That</p>
              <div className="irish-cert-recipient" style={{ fontSize: nameFontSize }}>
                {formattedName}
              </div>
              <p className="irish-cert-label">Has Successfully Completed The Training Course</p>
              <div className="irish-cert-course" style={{ fontSize: courseFontSize }}>
                {formattedCourse}
              </div>
            </div>

            <div className="irish-cert-credentials">
              <div className="irish-cert-qr-col">
                <div className="irish-cert-qr-frame">
                  <img
                    className="irish-cert-qr-img"
                    src={`${API_URL}/api/certificates/qr/${encodeURIComponent(certificateCode)}`}
                    alt="Scan To Verify This Certificate"
                  />
                </div>
                <span className="irish-cert-qr-caption">Scan To Verify This Certificate</span>
              </div>

              <div className="irish-cert-sign-col">
                <img
                  className="irish-cert-sign-img"
                  src={`${API_URL}/api/certificates/signature?v=${encodeURIComponent(String(version))}&c=${encodeURIComponent(certificateCode)}`}
                  alt="Authorized Signature"
                  onError={(e) => {
                    const img = e.currentTarget as HTMLImageElement;
                    if (!img.dataset.fallback) {
                      img.dataset.fallback = "true";
                      img.src = `/sign.png?v=${encodeURIComponent(String(version))}`;
                    } else {
                      img.style.display = "none";
                    }
                  }}
                />
                <div className="irish-cert-sign-line" />
                <strong className="irish-cert-sign-name">Dr. Vishnukant Sharma</strong>
                <span className="irish-cert-sign-title">Authorized Signatory</span>
                <span className="irish-cert-sign-org">IRISH Wellness</span>
              </div>
            </div>

            <div className="irish-cert-footer">
              <span>ID: {certificateCode || "—"}</span>
              <span>Issued: {formattedDate}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
