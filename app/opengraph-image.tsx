import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

/* Imaginea de previzualizare la share (WhatsApp, LinkedIn, Slack).
   Generată din cod, nu cu un model de imagini: textul iese perfect crisp și
   rămâne editabil. Fonturile acoperă și `latin-ext` (ăâîșț), unite într-un
   singur fișier per familie — vezi mai jos de ce. */

export const alt =
  "CourtSight — urmărirea dosarelor și termenelor din instanțele României";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const font = (name: string) => readFile(join(process.cwd(), "assets", name));

export default async function Image() {
  /* Câte UN fișier per familie, cu `latin` și `latin-ext` unite (fontTools
     merge, 03.11.2026). Cu două fișiere separate, un cuvânt care amesteca
     litere din ambele („Află”, „mișcat”) făcea generatorul să ceară un font
     de rezervă de pe internet, iar build-ul pica cu „Unsupported OpenType
     signature”. */
  const [serif, mono] = await Promise.all([
    font("Newsreader-SemiBold-ro.ttf"),
    font("GeistMono-Regular-ro.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#033825",
          padding: 72,
          fontFamily: "Newsreader",
        }}
      >
        {/* marca + wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* Logoul real, aceeași geometrie ca `components/site/logo.tsx`, cu hex în clar:
              generatorul de OG rulează pe Edge și nu vede variabilele CSS. */}
          <svg width="52" height="52" viewBox="162 162 700 700" fill="none">
            <rect x="194.5" y="193.5" width="635" height="635" rx="168" stroke="#f4f6f3" strokeWidth="65" />
            <path
              d="M303 432 C319 415 338 404 360 398 L360 597 C425 590 478 616 512 658 L512 733 C476 670 396 636 303 668 Z"
              fill="#f4f6f3"
            />
            <path
              d="M721 432 C705 415 686 404 664 398 L664 597 C599 590 546 616 512 658 L512 733 C548 670 628 636 721 668 Z"
              fill="#f4f6f3"
            />
            <circle cx="512" cy="404" r="91.5" stroke="#d8f2aa" strokeWidth="43" />
            <rect x="489" y="505" width="46" height="93" rx="23" fill="#d8f2aa" />
          </svg>
          <span style={{ fontSize: 34, color: "#f4f6f3", letterSpacing: "-0.02em" }}>
            CourtSight
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              lineHeight: 1.08,
              color: "#f4f6f3",
              letterSpacing: "-0.025em",
              maxWidth: 940,
            }}
          >
            Știi în fiecare dimineață ce s-a mișcat în dosarele tale.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 30,
              fontSize: 27,
              color: "#b4bcb4",
              fontFamily: "GeistMono",
              letterSpacing: "-0.01em",
            }}
          >
            Urmărirea dosarelor și termenelor din instanțele României
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontFamily: "GeistMono",
            fontSize: 20,
            color: "#9aa39a",
            borderTop: "1px solid #0d4a31",
            paddingTop: 26,
          }}
        >
          <span style={{ color: "#d8f2aa" }}>1234/117/2024</span>
          <span>·</span>
          <span>Tribunalul Cluj</span>
          <span>·</span>
          <span>date oficiale ECRIS</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: serif, weight: 600, style: "normal" },
        { name: "GeistMono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
