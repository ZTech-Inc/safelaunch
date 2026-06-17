// Inline SVG process diagrams for /how-it-works.
// Abstract explanatory illustrations (not screenshots), one per phase.
// All colors are pulled from the SafeLaunch design tokens via CSS custom
// properties so the warm palette stays consistent and a future theme toggle
// resolves correctly. Each diagram is responsive (width 100%, fixed viewBox),
// carries a <title> + <desc> for screen readers, and is purely static (no
// click/hover). No raster imagery on this page by design.

import { cn } from "@/lib/utils";

const svgBase = "block h-auto w-full max-w-full";

// Shared visual constants, mapped to design tokens.
const ink = "var(--color-text)";
const inkMuted = "var(--color-text-muted)";
const border = "var(--color-border)";
const panel = "var(--color-panel)";
const panelSunken = "var(--color-panel-sunken)";
const green = "var(--color-accent-teal)";
const greenDeep = "var(--color-accent-teal-deep)";
const successSubtle = "var(--color-success-subtle)";
const successBorder = "var(--color-success-border)";
const honeyDeep = "var(--color-honey-deep)";
const warningSubtle = "var(--color-warning-subtle)";
const warningBorder = "var(--color-warning-border)";
const coralDeep = "var(--color-coral-deep)";
const dangerSubtle = "var(--color-danger-subtle)";

/* ============================================================
   Phase 1: Contract Architecture (hub and spoke)
   Center "SafeLaunch Template" node; present protections in green
   with a check; absent dangerous functions crossed out in muted ink.
   ============================================================ */
export function ContractArchitectureDiagram({ className }: { className?: string }) {
  const present = [
    { x: 96, y: 70, label: "OpenZeppelin", sub: "ERC-20 base" },
    { x: 96, y: 232, label: "onlyOwner", sub: "on admin funcs" },
    { x: 504, y: 70, label: "renounce", sub: "ownership option" },
  ];
  const absent = [
    { x: 504, y: 232, label: "mint()", sub: "never written" },
    { x: 300, y: 300, label: "setMaxTx(0)", sub: "no honeypot" },
  ];
  const cx = 300;
  const cy = 160;

  return (
    <svg
      viewBox="0 0 600 360"
      role="img"
      aria-labelledby="diag1-title diag1-desc"
      className={cn(svgBase, className)}
    >
      <title id="diag1-title">SafeLaunch contract template structure</title>
      <desc id="diag1-desc">
        A central SafeLaunch template node connects to the protections that are
        present: the OpenZeppelin ERC-20 base, the onlyOwner modifier on
        administrative functions, and the renounce-ownership option. Two
        dangerous functions are shown crossed out because they were never
        written: a mint function and a setMaxTx-to-zero honeypot switch.
      </desc>

      {/* spokes to present nodes */}
      {present.map((n, i) => (
        <line
          key={`pl-${i}`}
          x1={cx}
          y1={cy}
          x2={n.x + (n.x < cx ? 84 : 0)}
          y2={n.y + 27}
          stroke={greenDeep}
          strokeWidth={2}
          strokeLinecap="round"
        />
      ))}
      {/* spokes to absent nodes (dashed, muted) */}
      {absent.map((n, i) => (
        <line
          key={`al-${i}`}
          x1={cx}
          y1={cy}
          x2={n.x + (n.x < cx ? 84 : n.x > cx ? 0 : 42)}
          y2={n.y + (n.y > cy + 60 ? 0 : 27)}
          stroke={inkMuted}
          strokeWidth={1.5}
          strokeDasharray="2 5"
          strokeLinecap="round"
          opacity={0.7}
        />
      ))}

      {/* central hub */}
      <rect
        x={cx - 92}
        y={cy - 34}
        width={184}
        height={68}
        rx={16}
        fill={panel}
        stroke={greenDeep}
        strokeWidth={2}
      />
      <text
        x={cx}
        y={cy - 6}
        textAnchor="middle"
        fill={ink}
        fontFamily="var(--font-heading)"
        fontSize={17}
        fontWeight={600}
      >
        SafeLaunch
      </text>
      <text
        x={cx}
        y={cy + 16}
        textAnchor="middle"
        fill={inkMuted}
        fontFamily="var(--font-sans)"
        fontSize={12.5}
      >
        hardened template
      </text>

      {/* present nodes */}
      {present.map((n, i) => (
        <g key={`pn-${i}`}>
          <rect
            x={n.x}
            y={n.y}
            width={168}
            height={54}
            rx={16}
            fill={successSubtle}
            stroke={successBorder}
            strokeWidth={1.5}
          />
          <circle cx={n.x + 22} cy={n.y + 27} r={9} fill={green} />
          <path
            d={`M ${n.x + 17} ${n.y + 27} l 4 4 l 7 -8`}
            stroke={panel}
            strokeWidth={2}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x={n.x + 40}
            y={n.y + 23}
            fill={ink}
            fontFamily="var(--font-mono)"
            fontSize={13}
            fontWeight={500}
          >
            {n.label}
          </text>
          <text
            x={n.x + 40}
            y={n.y + 40}
            fill={inkMuted}
            fontFamily="var(--font-sans)"
            fontSize={11.5}
          >
            {n.sub}
          </text>
        </g>
      ))}

      {/* absent nodes (crossed out) */}
      {absent.map((n, i) => (
        <g key={`an-${i}`}>
          <rect
            x={n.x}
            y={n.y}
            width={168}
            height={54}
            rx={16}
            fill={panelSunken}
            stroke={border}
            strokeWidth={1.5}
            strokeDasharray="4 4"
          />
          <text
            x={n.x + 18}
            y={n.y + 23}
            fill={inkMuted}
            fontFamily="var(--font-mono)"
            fontSize={13}
            fontWeight={500}
            textDecoration="line-through"
          >
            {n.label}
          </text>
          <text
            x={n.x + 18}
            y={n.y + 40}
            fill={inkMuted}
            fontFamily="var(--font-sans)"
            fontSize={11.5}
          >
            {n.sub}
          </text>
          {/* a small "not present" mark */}
          <g transform={`translate(${n.x + 146}, ${n.y + 14})`}>
            <circle cx={0} cy={0} r={9} fill="none" stroke={coralDeep} strokeWidth={1.5} />
            <line x1={-4} y1={-4} x2={4} y2={4} stroke={coralDeep} strokeWidth={1.5} strokeLinecap="round" />
            <line x1={4} y1={-4} x2={-4} y2={4} stroke={coralDeep} strokeWidth={1.5} strokeLinecap="round" />
          </g>
        </g>
      ))}
    </svg>
  );
}

/* ============================================================
   Phase 2: Anti-Bot Logic (decaying sniper-tax curve)
   X = block 0..20+, Y = tax 0..90%. Step curve: 85% blocks 0-4,
   50% blocks 5-10, 20% blocks 11-19, 0% block 20+.
   Coral "sniper zone" above; green "normal trading" below.
   ============================================================ */
export function AntiBotCurveDiagram({ className }: { className?: string }) {
  // Plot area
  const left = 56;
  const right = 560;
  const top = 28;
  const bottom = 230;
  const maxRate = 100;

  // Step schedule: [block, rate] key points for the canonical steep-decay schedule
  // 85% at blocks 0-4, 50% at blocks 5-10, 20% at blocks 11-19, 0% at block 20+
  const steps: { b: number; r: number }[] = [
    { b: 0, r: 85 },
    { b: 4, r: 85 },
    { b: 5, r: 50 },
    { b: 10, r: 50 },
    { b: 11, r: 20 },
    { b: 19, r: 20 },
    { b: 20, r: 0 },
  ];

  const xFor = (b: number) => left + (b / 20) * (right - left);
  const yFor = (r: number) => bottom - (r / maxRate) * (bottom - top);

  const linePath = steps.map((s, i) => `${i === 0 ? "M" : "L"} ${xFor(s.b).toFixed(1)} ${yFor(s.r).toFixed(1)}`).join(" ");

  // sniper zone polygon (above the curve)
  const sniperZone =
    `M ${left} ${top} L ${right} ${top} L ${right} ${yFor(0).toFixed(1)} ` +
    steps.slice().reverse().map((s) => `L ${xFor(s.b).toFixed(1)} ${yFor(s.r).toFixed(1)}`).join(" ") +
    " Z";

  // normal zone polygon (below the curve)
  const normalZone =
    `M ${left} ${bottom} L ${left} ${yFor(85).toFixed(1)} ` +
    steps.map((s) => `L ${xFor(s.b).toFixed(1)} ${yFor(s.r).toFixed(1)}`).join(" ") +
    ` L ${right} ${bottom} Z`;

  const yTicks = [0, 20, 50, 85];
  // Key block labels
  const xTicks = [0, 5, 11, 20];

  return (
    <svg
      viewBox="0 0 600 290"
      role="img"
      aria-labelledby="diag2-title diag2-desc"
      className={cn(svgBase, className)}
    >
      <title id="diag2-title">Decaying sniper-tax step curve over the first twenty blocks</title>
      <desc id="diag2-desc">
        A step chart. The horizontal axis is the block number from zero to twenty
        after launch; the vertical axis is the effective buy tax from zero to
        eighty-five percent. The tax is eighty-five percent at blocks zero through
        four, steps down to fifty percent at blocks five through ten, then twenty
        percent at blocks eleven through nineteen, and reaches zero at block twenty.
        The shaded region above the curve is the sniper zone, economically
        unviable for bots; the region below is the normal trading range.
      </desc>

      {/* zone fills */}
      <path d={sniperZone} fill={dangerSubtle} opacity={0.85} />
      <path d={normalZone} fill={successSubtle} opacity={0.85} />

      {/* y gridlines + labels */}
      {yTicks.map((t) => (
        <g key={`y-${t}`}>
          <line x1={left} y1={yFor(t)} x2={right} y2={yFor(t)} stroke={border} strokeWidth={1} opacity={0.6} />
          <text x={left - 10} y={yFor(t) + 4} textAnchor="end" fill={inkMuted} fontFamily="var(--font-mono)" fontSize={11}>
            {t}%
          </text>
        </g>
      ))}

      {/* zone labels */}
      <text x={left + 18} y={top + 22} fill={coralDeep} fontFamily="var(--font-sans)" fontSize={12.5} fontWeight={600}>
        Sniper zone: economically unviable
      </text>
      <text x={right - 12} y={bottom - 14} textAnchor="end" fill={greenDeep} fontFamily="var(--font-sans)" fontSize={12.5} fontWeight={600}>
        Normal trading range
      </text>

      {/* the step curve */}
      <path d={linePath} fill="none" stroke={greenDeep} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />

      {/* x-axis block labels at key transitions */}
      {xTicks.map((b) => (
        <text key={`x-${b}`} x={xFor(b)} y={bottom + 20} textAnchor="middle" fill={inkMuted} fontFamily="var(--font-mono)" fontSize={11}>
          {b}
        </text>
      ))}

      {/* Rate labels at each step level */}
      <text x={xFor(2)} y={yFor(85) - 10} textAnchor="middle" fill={ink} fontFamily="var(--font-mono)" fontSize={11.5} fontWeight={500}>85%</text>
      <text x={xFor(7.5)} y={yFor(50) - 10} textAnchor="middle" fill={ink} fontFamily="var(--font-mono)" fontSize={11.5} fontWeight={500}>50%</text>
      <text x={xFor(15)} y={yFor(20) - 10} textAnchor="middle" fill={ink} fontFamily="var(--font-mono)" fontSize={11.5} fontWeight={500}>20%</text>
      <text x={xFor(20)} y={yFor(0) - 10} textAnchor="middle" fill={greenDeep} fontFamily="var(--font-mono)" fontSize={11.5} fontWeight={500}>0%</text>

      {/* axes */}
      <line x1={left} y1={bottom} x2={right} y2={bottom} stroke={inkMuted} strokeWidth={1.5} />
      <line x1={left} y1={top} x2={left} y2={bottom} stroke={inkMuted} strokeWidth={1.5} />
      <text x={(left + right) / 2} y={bottom + 42} textAnchor="middle" fill={inkMuted} fontFamily="var(--font-sans)" fontSize={12} fontWeight={600}>
        Block number after launch
      </text>
    </svg>
  );
}

// Compact legend that sits beneath the curve, three rows.
export function AntiBotLegend({ className }: { className?: string }) {
  const rows = [
    { name: "maxTransactionAmount", desc: "caps how much one wallet buys per block" },
    { name: "cooldownSeconds", desc: "enforces a wait between a wallet's buys" },
    { name: "decaying tax", desc: "85% blocks 0-4, 50% blocks 5-10, 20% blocks 11-19, 0% block 20+" },
  ];
  return (
    <ul className={cn("flex flex-col gap-[var(--space-2xs)]", className)}>
      {rows.map((r) => (
        <li key={r.name} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="rounded-[var(--radius-floor)] bg-[var(--color-panel-sunken)] px-2 py-0.5 font-mono text-[0.8125rem] font-medium text-[var(--color-text)]">
            {r.name}
          </span>
          <span className="text-sm text-[var(--color-text-muted)]">{r.desc}</span>
        </li>
      ))}
    </ul>
  );
}

/* ============================================================
   Phase 3: LP Lock (timeline / flow)
   seed pool -> locker contract (green) -> unlock date (calendar/clock)
   ============================================================ */
export function LpLockDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 320"
      role="img"
      aria-labelledby="diag3-title diag3-desc"
      className={cn(svgBase, className)}
    >
      <title id="diag3-title">Liquidity lock flow</title>
      <desc id="diag3-desc">
        A left-to-right flow. The founder seeds the liquidity pool, then the LP
        tokens are sent to a third-party locker contract from UNCX or Team
        Finance, which holds them until a public unlock date with a live
        countdown. The locker contract address is public and the minimum lock
        duration is six months on STANDARD and twelve months on PREMIUM.
      </desc>

      {/* connector arrows */}
      <defs>
        <marker id="arrowMuted" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto">
          <path d="M0 0 L8 4.5 L0 9 z" fill={inkMuted} />
        </marker>
      </defs>
      <line x1={172} y1={96} x2={222} y2={96} stroke={inkMuted} strokeWidth={2} markerEnd="url(#arrowMuted)" />
      <line x1={394} y1={96} x2={444} y2={96} stroke={inkMuted} strokeWidth={2} markerEnd="url(#arrowMuted)" />

      {/* node 1: seed pool */}
      <g>
        <rect x={20} y={62} width={152} height={68} rx={16} fill={panel} stroke={border} strokeWidth={1.5} />
        {/* pool icon */}
        <g transform="translate(40, 84)" stroke={greenDeep} strokeWidth={1.8} fill="none" strokeLinecap="round">
          <path d="M0 14 q5 -6 10 0 q5 6 10 0 q5 -6 10 0" />
          <path d="M0 6 q5 -6 10 0 q5 6 10 0 q5 -6 10 0" opacity={0.5} />
        </g>
        <text x={96} y={92} textAnchor="middle" fill={ink} fontFamily="var(--font-sans)" fontSize={12.5} fontWeight={600}>
          Founder seeds
        </text>
        <text x={96} y={110} textAnchor="middle" fill={inkMuted} fontFamily="var(--font-sans)" fontSize={12}>
          the LP pool
        </text>
      </g>

      {/* node 2: locker (green, the security step) */}
      <g>
        <rect x={222} y={56} width={172} height={80} rx={16} fill={successSubtle} stroke={green} strokeWidth={2} />
        {/* lock icon */}
        <g transform="translate(242, 80)" stroke={greenDeep} strokeWidth={1.8} fill="none">
          <rect x={0} y={8} width={18} height={14} rx={3} fill={green} stroke="none" />
          <path d="M3 8 V5 a6 6 0 0 1 12 0 V8" strokeLinecap="round" />
        </g>
        <text x={316} y={84} textAnchor="middle" fill={ink} fontFamily="var(--font-sans)" fontSize={12.5} fontWeight={600}>
          LP tokens locked
        </text>
        <text x={316} y={101} textAnchor="middle" fill={ink} fontFamily="var(--font-mono)" fontSize={11.5} fontWeight={500}>
          UNCX / Team Finance
        </text>
        <text x={316} y={118} textAnchor="middle" fill={inkMuted} fontFamily="var(--font-sans)" fontSize={11.5}>
          locker contract
        </text>
      </g>

      {/* node 3: unlock date */}
      <g>
        <rect x={444} y={62} width={136} height={68} rx={16} fill={warningSubtle} stroke={warningBorder} strokeWidth={1.5} />
        {/* calendar/clock icon */}
        <g transform="translate(462, 82)" stroke={honeyDeep} strokeWidth={1.8} fill="none" strokeLinecap="round">
          <circle cx={9} cy={11} r={9} />
          <path d="M9 6 V11 L13 13" />
        </g>
        <text x={512} y={92} textAnchor="middle" fill={ink} fontFamily="var(--font-sans)" fontSize={12.5} fontWeight={600}>
          Unlock date
        </text>
        <text x={512} y={110} textAnchor="middle" fill={inkMuted} fontFamily="var(--font-sans)" fontSize={12}>
          public countdown
        </text>
      </g>

      {/* annotation callouts below */}
      <line x1={316} y1={136} x2={316} y2={180} stroke={border} strokeWidth={1} strokeDasharray="3 4" />
      <rect x={120} y={180} width={392} height={40} rx={12} fill={panelSunken} stroke={border} strokeWidth={1} />
      <text x={316} y={205} textAnchor="middle" fill={inkMuted} fontFamily="var(--font-sans)" fontSize={12}>
        Locker address is public; anyone can verify it on the block explorer.
      </text>

      <line x1={512} y1={130} x2={512} y2={244} stroke={border} strokeWidth={1} strokeDasharray="3 4" />
      <rect x={120} y={244} width={392} height={56} rx={12} fill={panel} stroke={border} strokeWidth={1} />
      <text x={316} y={268} textAnchor="middle" fill={ink} fontFamily="var(--font-sans)" fontSize={12.5} fontWeight={600}>
        Minimum lock duration
      </text>
      <text x={316} y={286} textAnchor="middle" fill={inkMuted} fontFamily="var(--font-sans)" fontSize={12}>
        6 months STANDARD, 12 months PREMIUM
      </text>
    </svg>
  );
}

/* ============================================================
   Phase 4: Source Verification (deploy -> submit -> verified)
   plus a community member who can read the source.
   ============================================================ */
export function SourceVerificationDiagram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 300"
      role="img"
      aria-labelledby="diag4-title diag4-desc"
      className={cn(svgBase, className)}
    >
      <title id="diag4-title">Source verification flow</title>
      <desc id="diag4-desc">
        Three steps. A contract is deployed at a checksummed address; its source
        is submitted to the block explorer; the explorer confirms the source
        matches the deployed bytecode and marks it verified with a green check.
        A community member can then read the source directly on the explorer.
      </desc>

      <defs>
        <marker id="arrowMuted2" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto">
          <path d="M0 0 L8 4.5 L0 9 z" fill={inkMuted} />
        </marker>
        <marker id="arrowGreen" markerWidth="9" markerHeight="9" refX="6" refY="4.5" orient="auto">
          <path d="M0 0 L8 4.5 L0 9 z" fill={greenDeep} />
        </marker>
      </defs>

      {/* step 1: deployed */}
      <g>
        <rect x={24} y={40} width={168} height={72} rx={16} fill={panel} stroke={border} strokeWidth={1.5} />
        <text x={108} y={66} textAnchor="middle" fill={ink} fontFamily="var(--font-sans)" fontSize={12.5} fontWeight={600}>
          Contract deployed
        </text>
        {/* address pill */}
        <rect x={40} y={78} width={136} height={22} rx={10} fill={panelSunken} />
        <text x={108} y={93} textAnchor="middle" fill={ink} fontFamily="var(--font-mono)" fontSize={11}>
          0x7a3f…9C42
        </text>
      </g>

      {/* arrow 1 */}
      <line x1={192} y1={76} x2={246} y2={76} stroke={inkMuted} strokeWidth={2} markerEnd="url(#arrowMuted2)" />
      <text x={219} y={66} textAnchor="middle" fill={inkMuted} fontFamily="var(--font-sans)" fontSize={10.5}>
        submit
      </text>

      {/* step 2: explorer */}
      <g>
        <rect x={246} y={40} width={120} height={72} rx={16} fill={panel} stroke={border} strokeWidth={1.5} />
        <text x={306} y={72} textAnchor="middle" fill={ink} fontFamily="var(--font-sans)" fontSize={12.5} fontWeight={600}>
          Block
        </text>
        <text x={306} y={89} textAnchor="middle" fill={ink} fontFamily="var(--font-sans)" fontSize={12.5} fontWeight={600}>
          explorer
        </text>
      </g>

      {/* arrow 2 */}
      <line x1={366} y1={76} x2={420} y2={76} stroke={greenDeep} strokeWidth={2} markerEnd="url(#arrowGreen)" />
      <text x={393} y={66} textAnchor="middle" fill={greenDeep} fontFamily="var(--font-sans)" fontSize={10.5}>
        compile
      </text>

      {/* step 3: verified */}
      <g>
        <rect x={420} y={40} width={156} height={72} rx={16} fill={successSubtle} stroke={green} strokeWidth={2} />
        <circle cx={448} cy={76} r={11} fill={green} />
        <path d="M443 76 l4 4 l8 -9" stroke={panel} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x={470} y={71} fill={ink} fontFamily="var(--font-sans)" fontSize={12.5} fontWeight={600}>
          Verified
        </text>
        <text x={470} y={88} fill={inkMuted} fontFamily="var(--font-sans)" fontSize={11}>
          matches
        </text>
        <text x={470} y={102} fill={inkMuted} fontFamily="var(--font-sans)" fontSize={11}>
          bytecode
        </text>
      </g>

      {/* secondary path: community member reads source */}
      <line x1={498} y1={112} x2={498} y2={170} stroke={greenDeep} strokeWidth={1.5} strokeDasharray="3 4" />
      <line x1={498} y1={196} x2={300} y2={196} stroke={inkMuted} strokeWidth={2} markerEnd="url(#arrowMuted2)" opacity={0.85} />

      {/* community member node */}
      <g>
        <rect x={420} y={170} width={156} height={52} rx={16} fill={panel} stroke={border} strokeWidth={1.5} />
        {/* person glyph */}
        <g transform="translate(440, 184)" stroke={greenDeep} strokeWidth={1.8} fill="none">
          <circle cx={9} cy={6} r={5} />
          <path d="M1 22 a8 8 0 0 1 16 0" strokeLinecap="round" />
        </g>
        <text x={470} y={192} fill={ink} fontFamily="var(--font-sans)" fontSize={12} fontWeight={600}>
          Community
        </text>
        <text x={470} y={208} fill={inkMuted} fontFamily="var(--font-sans)" fontSize={11.5}>
          member
        </text>
      </g>

      {/* readable source panel */}
      <g>
        <rect x={24} y={170} width={264} height={52} rx={16} fill={panelSunken} stroke={border} strokeWidth={1} />
        {/* small code lines */}
        <g stroke={greenDeep} strokeWidth={2} strokeLinecap="round" opacity={0.55}>
          <line x1={44} y1={186} x2={74} y2={186} />
          <line x1={44} y1={196} x2={96} y2={196} />
          <line x1={44} y1={206} x2={66} y2={206} />
        </g>
        <text x={170} y={192} fill={ink} fontFamily="var(--font-sans)" fontSize={12.5} fontWeight={600}>
          Anyone can read
        </text>
        <text x={170} y={208} fill={inkMuted} fontFamily="var(--font-sans)" fontSize={11.5}>
          the full source
        </text>
      </g>

      {/* baseline caption */}
      <text x={300} y={262} textAnchor="middle" fill={inkMuted} fontFamily="var(--font-sans)" fontSize={12}>
        An unverified contract is a black box. A verified one is an open book.
      </text>
    </svg>
  );
}
