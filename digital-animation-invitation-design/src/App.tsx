import { useState } from "react";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Y.D.K.+Mahal,+Adiyur,+Tirupathur,+Tamil+Nadu";

function Petals() {
  const petals = [
    { left: "5%", delay: "0s", duration: "12s", size: "1.2rem", char: "❀" },
    { left: "15%", delay: "3s", duration: "14s", size: "1rem", char: "✿" },
    { left: "28%", delay: "7s", duration: "11s", size: "1.4rem", char: "❁" },
    { left: "42%", delay: "1s", duration: "15s", size: "0.9rem", char: "❀" },
    { left: "55%", delay: "5s", duration: "13s", size: "1.1rem", char: "✿" },
    { left: "68%", delay: "9s", duration: "16s", size: "1.3rem", char: "❁" },
    { left: "80%", delay: "2s", duration: "12s", size: "1rem", char: "❀" },
    { left: "92%", delay: "6s", duration: "14s", size: "1.2rem", char: "✿" },
  ];
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            fontSize: p.size,
            color: i % 2 === 0 ? "#d4006e55" : "#c8a84e66",
          }}
        >
          {p.char}
        </span>
      ))}
    </div>
  );
}

function LampIcon() {
  return (
    <svg
      viewBox="0 0 64 100"
      className="mx-auto h-20 w-14 text-[#c8a84e]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M32 8c0 8-6 10-6 16h12c0-6-6-8-6-16z" fill="#f6d365" stroke="#c8a84e" />
      <path d="M26 24h12" />
      <path d="M28 24c0 6-8 8-14 10 6 4 12 2 18 6 6-4 12-2 18-6-6-2-14-4-14-10" fill="#fef3c7" />
      <path d="M32 40v28" />
      <path d="M22 54h20" />
      <path d="M18 68h28" />
      <path d="M14 68c2 10 8 14 18 14s16-4 18-14" fill="#fef3c7" />
      <path d="M24 82h16v6H24z" fill="#f6d365" />
      <path d="M18 88h28v4H18z" fill="#e6d28a" />
    </svg>
  );
}

function Divider() {
  return (
    <div className="ornament-divider my-4 text-sm sm:my-6 sm:text-base">
      <span>✦</span>
      <span className="text-[#7a1030]">❧</span>
      <span>✦</span>
    </div>
  );
}

function LocationPinIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
    >
      <path
        fillRule="evenodd"
        d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function App() {
  const [opened, setOpened] = useState(false);

  if (!opened) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-[#5c0b24] via-[#7a1030] to-[#3d0616] p-6 text-center font-[var(--font-body)]">
        <Petals />
        <div className="animate-scale-in relative z-10 max-w-md rounded-3xl border border-[#e6d28a]/40 bg-[#fff8ec]/10 p-8 shadow-2xl backdrop-blur-sm sm:p-12">
          <div className="mb-4 text-[#e6d28a] text-3xl animate-float">✦</div>
          <p className="mb-2 text-xs tracking-[0.25em] uppercase text-[#e6d28a]/90">
            With the Blessings of the Almighty
          </p>
          <h1 className="animate-shimmer mb-3 font-[var(--font-display)] text-3xl font-bold leading-snug sm:text-4xl">
            Wedding Reception Invitation
          </h1>
          <p className="mb-1 font-[var(--font-display)] text-2xl font-semibold text-[#fff8ec]">
            Dr. D. Suriyavarma
          </p>
          <p className="mb-1 text-[#e6d28a] text-lg">&amp;</p>
          <p className="mb-6 font-[var(--font-display)] text-2xl font-semibold text-[#fff8ec]">
            G. Abinaya
          </p>
          <p className="mb-8 text-sm text-[#f7ecd6]/90">Sunday, 13th December 2026</p>
          <button
            onClick={() => setOpened(true)}
            className="animate-pulse-glow rounded-full border border-[#e6d28a] bg-gradient-to-r from-[#c8a84e] to-[#e6d28a] px-8 py-3 text-sm font-semibold tracking-wide text-[#5c0b24] transition hover:scale-105 hover:from-[#e6d28a] hover:to-[#c8a84e]"
          >
            Open Invitation
          </button>
          <p className="mt-4 text-xs text-[#e6d28a]/70">Tap to view details</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-[#f7ecd6] via-[#fff8ec] to-[#f7ecd6] py-6 px-3 font-[var(--font-body)] sm:py-10 sm:px-6">
      <Petals />
      <main className="animate-fade-in relative z-10 mx-auto max-w-4xl">
        <div className="card-border rounded-2xl bg-[#fffdf7]/95 p-4 sm:rounded-3xl sm:p-8 md:p-10">
          {/* Top blessings */}
          <div
            className="animate-fade-in-up mb-2 flex items-start justify-between gap-2 text-[10px] font-medium tracking-wide text-[#7a1030] sm:text-xs"
            style={{ animationDelay: "0.1s" }}
          >
            <span>With the blessings of Sri Pachaiyamman</span>
            <span className="text-right">With the blessings of Sri Venkatesaperumal</span>
          </div>

          {/* Title */}
          <div className="animate-scale-in text-center" style={{ animationDelay: "0.2s" }}>
            <h1 className="animate-shimmer mt-2 font-[var(--font-display)] text-3xl font-bold leading-snug sm:text-5xl md:text-6xl">
              Wedding Reception Invitation
            </h1>
            <div className="mx-auto mt-4 max-w-2xl text-center font-[var(--font-display)] text-base italic text-[#5c0b24] sm:text-lg">
              <p>"If love and virtue are the household's pillars,</p>
              <p>
                its life becomes purposeful and noble."{" "}
                <span className="not-italic font-semibold text-sm sm:text-base">— Thirukkural</span>
              </p>
            </div>
          </div>

          <Divider />

          {/* Salutation & Intro */}
          <div className="animate-fade-in-up text-center" style={{ animationDelay: "0.4s" }}>
            <p className="mb-3 font-[var(--font-display)] text-xl font-semibold text-[#7a1030] sm:text-2xl">
              Dear Family &amp; Friends,
            </p>
            <p className="mx-auto max-w-3xl text-sm leading-relaxed text-[#2a1a10] sm:text-base">
              With great joy and the blessings of our elders, we cordially invite you to grace the
              auspicious occasion of the <span className="font-semibold text-[#7a1030]">Wedding Reception</span> of
            </p>
          </div>

          <Divider />

          {/* Bride & Groom */}
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {/* Groom */}
            <div
              className="animate-fade-in-up rounded-xl border border-[#e6d28a]/60 bg-gradient-to-b from-[#fffdf7] to-[#fff8ec] p-4 text-center shadow-sm sm:p-5"
              style={{ animationDelay: "0.55s" }}
            >
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#c8a84e]">Groom</p>
              <div className="mt-3 rounded-lg bg-[#7a1030]/5 py-3 px-2">
                <p className="font-[var(--font-display)] text-2xl font-bold text-[#d4006e] sm:text-3xl">
                  Dr. D. Suriyavarma
                </p>
                <p className="mt-1 text-sm font-semibold text-[#7a1030] sm:text-base">
                  B.Pharm., Pharm.D.
                </p>
              </div>
              <div className="mt-4 space-y-1 text-sm leading-relaxed sm:text-[15px]">
                <p>Eldest son of <span className="font-medium">Mr. K. Dasarathan &amp; Mrs. Sudha</span></p>
                <p className="text-[#5c0b24]">
                  Grandson of (Late) Mr. Kannu Gounder &amp; Mrs. Muniyammal,
                </p>
                <p className="text-[#5c0b24]">and Mr. Palani &amp; Mrs. Lakshmi</p>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#2a1a10]/80 sm:text-sm">
                Iravuthampatti, Elavampatti Adukka Kootturoadu,<br />
                Tirupattur District &amp; Taluk
              </p>
            </div>

            {/* Bride */}
            <div
              className="animate-fade-in-up rounded-xl border border-[#e6d28a]/60 bg-gradient-to-b from-[#fffdf7] to-[#fff8ec] p-4 text-center shadow-sm sm:p-5"
              style={{ animationDelay: "0.7s" }}
            >
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#c8a84e]">Bride</p>
              <div className="mt-3 rounded-lg bg-[#7a1030]/5 py-3 px-2">
                <p className="font-[var(--font-display)] text-2xl font-bold text-[#d4006e] sm:text-3xl">
                  G. Abinaya
                </p>
                <p className="mt-1 text-sm font-semibold text-[#7a1030] sm:text-base">
                  B.Sc., Micro-Biology
                </p>
              </div>
              <div className="mt-4 space-y-1 text-sm leading-relaxed sm:text-[15px]">
                <p>Eldest daughter of <span className="font-medium">Mr. V. Ganesan &amp; Mrs. Sumathi</span></p>
                <p className="text-[#5c0b24]">
                  Granddaughter of (Late) Mr. Venkatesan &amp; (Late) Mrs. Kannammal,
                </p>
                <p className="text-[#5c0b24]">and Mr. P. Selvam &amp; Mrs. Rani</p>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#2a1a10]/80 sm:text-sm">
                Nagalkuppatti Adukka, Jolarpettai,<br />
                Tirupattur District &amp; Taluk
              </p>
            </div>
          </div>

          <Divider />

          {/* Reception Details */}
          <div
            className="animate-fade-in-up space-y-5 text-center"
            style={{ animationDelay: "0.85s" }}
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c8a84e]">
                Reception Ceremony
              </p>
              <p className="mt-2 font-[var(--font-display)] text-2xl font-bold text-[#7a1030] sm:text-3xl">
                Sunday, 13th December 2026
              </p>
              <p className="mt-1 text-base font-medium text-[#2a1a10] sm:text-lg">
                11:30 AM – 3:00 PM
              </p>
            </div>

            <div className="animate-float-slow mx-auto max-w-2xl rounded-xl border border-[#c8a84e]/50 bg-[#fff8ec] p-5 shadow-sm">
              <p className="font-[var(--font-display)] text-xl font-bold text-[#d4006e] sm:text-2xl">
                Y.D.K. Mahal
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#5c0b24] sm:text-base">
                Opposite Pothigai College, Adiyur,<br />
                Tirupattur to Salem Main Road,<br />
                Tirupattur District, Tamil Nadu
              </p>
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="animate-pulse-glow mt-5 inline-flex items-center gap-2 rounded-full border border-[#e6d28a] bg-gradient-to-r from-[#7a1030] to-[#5c0b24] px-6 py-3 text-sm font-semibold text-[#fff8ec] transition hover:scale-105 hover:from-[#5c0b24] hover:to-[#7a1030]"
              >
                <LocationPinIcon />
                View Location on Map
              </a>
              <p className="mt-2 text-xs text-[#7a1030]/70">Opens in Google Maps</p>
            </div>

            <p className="mx-auto max-w-3xl text-sm leading-relaxed text-[#2a1a10] sm:text-base">
              We warmly invite you to join us with your family and friends, and bless the newlyweds
              as they begin this beautiful new chapter of their lives.
            </p>
          </div>

          <Divider />

          {/* Hosts */}
          <div className="animate-fade-in-up" style={{ animationDelay: "1s" }}>
            <p className="mb-4 text-center font-[var(--font-display)] text-xl font-semibold text-[#7a1030] sm:text-2xl">
              With Best Compliments From
            </p>
            <div className="grid gap-6 text-sm leading-relaxed sm:text-[15px] md:grid-cols-[1fr_auto_1fr] md:items-start">
              {/* Left hosts */}
              <div className="space-y-1 text-center md:text-left">
                <p className="font-semibold text-[#d4006e]">(Late) V. Sivaji &amp; Mrs. Radha</p>
                <p className="font-semibold text-[#d4006e]">Mr. V. Ganesan &amp; Mrs. Sumathi</p>
                <p className="font-semibold text-[#d4006e]">
                  G. Ajith, B.E. &amp; G. Archana, B.Sc. (C.S.)
                </p>
                <p className="text-[#2a1a10]">Sorkal Vattam, Vakkanampatti, Jolarpettai</p>
                <p className="font-medium">Phone: 90033716368</p>
                <p className="mt-2 font-semibold text-[#7a1030]">Maternal Uncles:</p>
                <p className="font-semibold text-[#d4006e]">S. Sakthivel &amp; Kavitha</p>
                <p className="font-semibold text-[#d4006e]">C. Mohan &amp; Reena, Sorkal Vattam</p>
              </div>

              {/* Center lamp */}
              <div className="flex flex-col items-center justify-center py-2">
                <LampIcon />
                <p className="mt-2 text-center text-sm font-semibold text-[#7a1030]">
                  With love from both families
                </p>
              </div>

              {/* Right hosts */}
              <div className="space-y-1 text-center md:text-right">
                <p className="font-semibold text-[#d4006e]">K. Vajiravel &amp; Chinnapappa</p>
                <p className="font-semibold text-[#d4006e]">C. Palani &amp; Lakshmi</p>
                <p className="font-semibold text-[#d4006e]">
                  (Late) C.M. Maharajan &amp; Mrs. Mathammal
                </p>
                <p className="font-semibold text-[#d4006e]">S. Arumugam &amp; Pachaiyammal</p>
                <p className="font-semibold text-[#d4006e]">
                  K. Dasarathan &amp; Sudha
                  <br />
                  <span className="text-[#7a1030] font-medium">Anandham Maligai &amp; DS Builders</span>
                </p>
                <p className="font-semibold text-[#d4006e]">D. Harishvarma, B.E., B.A., M.S.W.</p>
                <p className="text-[#2a1a10]">
                  Iravuthampatti, Elavampatti Koottoroad
                  <br />
                  Phone: 9786454740
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="animate-float text-2xl text-[#c8a84e]">❦</p>
            <p className="mt-2 text-sm font-[var(--font-display)] text-[#7a1030]/80">
              Your presence will be our greatest gift
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
