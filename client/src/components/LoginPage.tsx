import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { clientNameToEmail } from "@/config/clientConfig";
import { isSupabaseConfigured } from "@/lib/supabase";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Loader2,
  AlertCircle,
  ShieldCheck,
  Sparkles,
  HelpCircle,
  KeyRound,
} from "lucide-react";

// Master brand palette — cream / navy / gold (matches Home + Shell + Account)
const C = {
  canvas:       "#f7f5f0",
  surface:      "#ffffff",
  surfaceSoft:  "#faf8f3",
  ink:          "#0a1929",
  inkMuted:     "#475569",
  inkSubtle:    "#94a3b8",
  border:       "#d6dbe1",
  borderSubtle: "#e6e9ee",
  gold:         "#c9a84c",
  goldDeep:     "#a98a3a",
  goldSoft:     "#f6efd4",
} as const;

/**
 * A small geometric Z monogram — replaces the imported TwentySix logo.
 * Two diagonal strokes forming a stylised Z, drawn in brand gold.
 */
function ZigbertMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      style={{ display: "block" }}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="9"
        fill={C.ink}
      />
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="9"
        stroke={C.gold}
        strokeOpacity="0.45"
      />
      {/* Stylised Z */}
      <path
        d="M9 11h14M9 21h14M22 11 10 21"
        stroke={C.gold}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Brand lockup used on both the left panel and the mobile header. */
function ZigbertLockup({ size = 28 }: { size?: number }) {
  return (
    <div className="inline-flex items-center gap-3">
      <ZigbertMark size={size} />
      <div className="flex flex-col leading-none gap-1">
        <span
          className="text-[10px] font-bold uppercase"
          style={{ letterSpacing: "0.28em", color: C.gold }}
        >
          Zigbert
        </span>
        <span
          className="text-[12.5px] font-semibold"
          style={{ color: C.ink, letterSpacing: "-0.005em" }}
        >
          Pay &amp; Benefits Intelligence
        </span>
      </div>
    </div>
  );
}

export function LoginPage() {
  const { signIn, tempSignIn } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!username || !password) {
      setError("Please enter your username and password.");
      return;
    }
    setLoading(true);
    setError(null);

    if (!isSupabaseConfigured) {
      const result = tempSignIn(username, password);
      if (result.error) {
        setError("Those credentials didn't work. Please try again.");
        setLoading(false);
      }
      return;
    }

    const email = clientNameToEmail(username);
    const result = await signIn(email, password);
    if (result.error) {
      setError("Those credentials didn't work. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 flex items-stretch"
      style={{
        background: C.canvas,
        fontFamily:
          "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
        color: C.ink,
      }}
    >
      {/* ── Left panel — editorial cream with brand gold accents ── */}
      <div
        className="hidden lg:flex flex-col justify-between w-1/2 xl:w-[55%] relative overflow-hidden p-12 xl:p-16"
        style={{
          background: C.surfaceSoft,
          borderRight: `1px solid ${C.border}`,
        }}
      >
        {/* Soft brand gold radials — same as Home canvas */}
        <div
          className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at center, hsl(42 53% 55% / 0.10) 0%, transparent 65%)",
          }}
          aria-hidden
        />
        <div
          className="absolute -bottom-28 -left-28 w-[22rem] h-[22rem] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at center, hsl(214 64% 30% / 0.06) 0%, transparent 65%)",
          }}
          aria-hidden
        />
        {/* Subtle horizontal rules — magazine-y rhythm */}
        <div
          className="absolute inset-0 opacity-[0.55] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(10,25,41,0.025) 1px, transparent 1px)",
            backgroundSize: "100% 64px",
          }}
          aria-hidden
        />

        {/* Top — brand lockup */}
        <div className="relative">
          <ZigbertLockup />
        </div>

        {/* Middle — editorial hero */}
        <div className="relative max-w-md">
          <div
            className="text-[10.5px] font-bold uppercase mb-4"
            style={{ letterSpacing: "0.26em", color: C.gold }}
          >
            Pay &amp; Benefits Intelligence
          </div>
          <h2
            className="text-4xl xl:text-[3.4rem] font-bold tracking-tight leading-[1.04] mb-5 ts-display"
            style={{ color: C.ink, letterSpacing: "-0.035em" }}
          >
            The market, decoded — role by role, benefit by benefit.
          </h2>
          <p
            className="text-[15px] xl:text-[16px] leading-relaxed"
            style={{ color: C.inkMuted }}
          >
            Quartile benchmarks across your roles, comparison data on every
            benefit you offer, and the insights to back the calls you make
            on pay and reward.
          </p>
        </div>

        {/* Bottom — secure indicator */}
        <div className="relative flex items-center gap-2">
          <ShieldCheck
            className="w-3.5 h-3.5"
            style={{ color: C.gold }}
            strokeWidth={2.2}
          />
          <span
            className="text-[11px] font-medium tracking-wide"
            style={{ color: C.inkMuted }}
          >
            Encrypted client access · Enterprise-grade security
          </span>
        </div>
      </div>

      {/* ── Right panel — form ── */}
      <div
        className="flex-1 flex flex-col items-stretch px-6 py-10 relative"
        style={{ background: C.surface }}
      >
        {/* Mobile-only brand strip */}
        <div className="lg:hidden mb-10 flex items-center">
          <ZigbertLockup size={26} />
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-sm">
            {/* Live indicator chip */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full px-2.5 py-1"
              style={{
                background: "rgba(21,128,61,0.08)",
                border: "1px solid rgba(21,128,61,0.2)",
              }}
            >
              <span className="relative inline-flex w-1.5 h-1.5" aria-hidden>
                <span
                  className="absolute inline-flex w-full h-full rounded-full animate-ping"
                  style={{ background: "#15803d", opacity: 0.55 }}
                />
                <span
                  className="relative inline-flex w-1.5 h-1.5 rounded-full"
                  style={{ background: "#15803d" }}
                />
              </span>
              <span
                className="text-[9.5px] font-bold uppercase"
                style={{ color: "#15803d", letterSpacing: "0.22em" }}
              >
                Q2 2026 · Live
              </span>
            </div>

            <h1
              className="text-[32px] font-bold tracking-tight leading-tight mb-2"
              style={{ color: C.ink, letterSpacing: "-0.03em" }}
            >
              Welcome back.
            </h1>
            <p
              className="text-[14px] leading-relaxed mb-9"
              style={{ color: C.inkMuted }}
            >
              Sign in with the username and password we sent you to view your
              live Pay &amp; Benefits intelligence.
            </p>

            {error && (
              <div
                className="mb-6 px-3.5 py-2.5 rounded-lg flex items-center gap-2 text-[13px]"
                style={{
                  background: "rgba(168,117,117,0.08)",
                  border: "1px solid rgba(168,117,117,0.25)",
                  color: "#8a4d4d",
                }}
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label
                  htmlFor="login-username"
                  className="text-[11px] font-bold uppercase mb-2 block"
                  style={{ color: C.inkMuted, letterSpacing: "0.18em" }}
                >
                  Username
                </Label>
                <Input
                  id="login-username"
                  type="text"
                  autoComplete="username"
                  autoCapitalize="none"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="demo"
                  className="h-11 text-[14px]"
                  style={{
                    background: C.surface,
                    border: `1px solid ${C.border}`,
                    color: C.ink,
                  }}
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label
                    htmlFor="login-password"
                    className="text-[11px] font-bold uppercase block"
                    style={{ color: C.inkMuted, letterSpacing: "0.18em" }}
                  >
                    Password
                  </Label>
                  <a
                    href="mailto:hello@twentysixconsulting.co.uk?subject=Forgotten%20password"
                    className="text-[11px] font-medium hover:underline"
                    style={{ color: C.gold, letterSpacing: "0.01em" }}
                  >
                    Forgotten?
                  </a>
                </div>
                <Input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
                  className="h-11 text-[14px]"
                  style={{
                    background: C.surface,
                    border: `1px solid ${C.border}`,
                    color: C.ink,
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-xl text-[14px] font-semibold transition-opacity disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
                style={{
                  background: C.ink,
                  color: C.canvas,
                }}
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                Sign in
                <Sparkles className="w-3.5 h-3.5" style={{ opacity: 0.8 }} />
              </button>
            </form>

            <div
              className="h-px w-full my-7"
              style={{ background: C.borderSubtle }}
            />

            {/* Trust + help row */}
            <div className="grid grid-cols-2 gap-3">
              <div
                className="flex items-start gap-2 rounded-lg px-3 py-2.5"
                style={{
                  background: C.surfaceSoft,
                  border: `1px solid ${C.borderSubtle}`,
                }}
              >
                <KeyRound
                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                  style={{ color: C.gold }}
                  strokeWidth={2}
                />
                <div className="leading-tight">
                  <div
                    className="text-[10px] font-bold uppercase mb-0.5"
                    style={{ color: C.ink, letterSpacing: "0.16em" }}
                  >
                    Secure
                  </div>
                  <div className="text-[11px]" style={{ color: C.inkMuted }}>
                    Encrypted &amp; private
                  </div>
                </div>
              </div>
              <div
                className="flex items-start gap-2 rounded-lg px-3 py-2.5"
                style={{
                  background: C.surfaceSoft,
                  border: `1px solid ${C.borderSubtle}`,
                }}
              >
                <HelpCircle
                  className="w-3.5 h-3.5 shrink-0 mt-0.5"
                  style={{ color: C.gold }}
                  strokeWidth={2}
                />
                <div className="leading-tight">
                  <div
                    className="text-[10px] font-bold uppercase mb-0.5"
                    style={{ color: C.ink, letterSpacing: "0.16em" }}
                  >
                    Need help?
                  </div>
                  <a
                    href="mailto:hello@twentysixconsulting.co.uk"
                    className="text-[11px] hover:underline"
                    style={{ color: C.inkMuted }}
                  >
                    Email your consultant
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tiny footer credit */}
        <div
          className="text-center text-[10.5px] tracking-wide mt-8"
          style={{ color: C.inkSubtle, letterSpacing: "0.12em" }}
        >
          © {new Date().getFullYear()} Zigbert · Pay &amp; Benefits Intelligence
        </div>
      </div>
    </div>
  );
}
