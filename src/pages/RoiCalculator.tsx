import React, { useState, useMemo, useEffect, useRef, ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  RotateCcw,
  Maximize2,
  Minimize2,
  TrendingUp,
  DollarSign,
  Target,
  Users,
  Calendar,
  Percent,
  ChevronRight,
} from "lucide-react";
import logoImg from "@/assets/logo.png";

/* ---------- Helpers ---------- */

function formatUSD(n: number, opts?: { compact?: boolean }) {
  if (!isFinite(n)) return "$0";
  if (opts?.compact && Math.abs(n) >= 1000) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(n);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(n));
}

function formatNumber(n: number, decimals = 0) {
  if (!isFinite(n)) return "0";
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  }).format(n);
}

/* Smooth animated count-up */
function useCountUp(target: number, duration = 700) {
  const [value, setValue] = useState(target);
  const fromRef = useRef(target);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    fromRef.current = value;
    startRef.current = null;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const step = (ts: number) => {
      if (startRef.current === null) startRef.current = ts;
      const elapsed = ts - startRef.current;
      const t = Math.min(1, elapsed / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      const next = fromRef.current + (target - fromRef.current) * eased;
      setValue(next);
      if (t < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration]);

  return value;
}

/* ---------- Types ---------- */

type PaymentType = "retainer" | "one-time" | "hybrid";
type RetainerFreq = "monthly" | "quarterly" | "half-yearly" | "yearly";

const FREQ_PER_YEAR: Record<RetainerFreq, number> = {
  monthly: 12,
  quarterly: 4,
  "half-yearly": 2,
  yearly: 1,
};

const FREQ_LABEL: Record<RetainerFreq, string> = {
  monthly: "Monthly",
  quarterly: "Quarterly",
  "half-yearly": "Half-Yearly",
  yearly: "Yearly",
};

/* ---------- Page ---------- */

const RoiCalculator = () => {
  const ctaLink = "https://cal.com/develop-and-transform/30min?overlayCalendar=true";

  // Inputs
  const [offeredFee, setOfferedFee] = useState<number>(10000);
  const [paymentType, setPaymentType] = useState<PaymentType>("retainer");
  const [retainerFreq, setRetainerFreq] = useState<RetainerFreq>("monthly");

  // Hybrid (Infrastructure Fee + Per Introduction Cost)
  const [infraFee, setInfraFee] = useState<number>(1000);
  const [infraFreq, setInfraFreq] = useState<RetainerFreq>("monthly");
  const [perIntroCost, setPerIntroCost] = useState<number>(250);

  const [introductions, setIntroductions] = useState<number>(20);
  const [timelineMonths, setTimelineMonths] = useState<number>(3);

  const [avgDealSize, setAvgDealSize] = useState<number>(15000);
  const [avgLTV, setAvgLTV] = useState<number>(45000);
  const [conversionRate, setConversionRate] = useState<number>(15); // %
  const [successFee, setSuccessFee] = useState<number>(12); // %

  const [presentationMode, setPresentationMode] = useState(false);

  /* ---------- Derived calculations (real-time) ---------- */

  const offeredFeeCost = useMemo(() => {
    if (paymentType === "one-time") return offeredFee;
    if (paymentType === "hybrid") {
      const months = Math.max(0, timelineMonths);
      const infraPayments = (FREQ_PER_YEAR[infraFreq] / 12) * months;
      return infraFee * infraPayments + perIntroCost * introductions;
    }
    // Retainer charged across the timeline window
    const months = Math.max(0, timelineMonths);
    const perYear = FREQ_PER_YEAR[retainerFreq];
    const payments = (perYear / 12) * months;
    return offeredFee * payments;
  }, [paymentType, offeredFee, retainerFreq, timelineMonths, infraFee, infraFreq, perIntroCost, introductions]);

  const expectedDeals = useMemo(
    () => introductions * (conversionRate / 100),
    [introductions, conversionRate]
  );

  // Revenue from initial closed deals (used for success fee basis)
  const closedDealRevenue = useMemo(
    () => expectedDeals * avgDealSize,
    [expectedDeals, avgDealSize]
  );

  // Expected revenue uses LTV (full client lifetime value)
  const expectedRevenue = useMemo(
    () => expectedDeals * avgLTV,
    [expectedDeals, avgLTV]
  );

  // Success fee is charged on closed-deal value, not on LTV
  const successFeeCost = useMemo(
    () => closedDealRevenue * (successFee / 100),
    [closedDealRevenue, successFee]
  );

  const totalClientCost = useMemo(
    () => offeredFeeCost + successFeeCost,
    [offeredFeeCost, successFeeCost]
  );

  const roiMultiple = useMemo(
    () => (totalClientCost > 0 ? expectedRevenue / totalClientCost : 0),
    [totalClientCost, expectedRevenue]
  );

  const roiPercent = useMemo(
    () => (totalClientCost > 0 ? ((expectedRevenue - totalClientCost) / totalClientCost) * 100 : 0),
    [totalClientCost, expectedRevenue]
  );

  // Break-even uses LTV (revenue recovery per closed deal over its lifetime).
  const breakEvenDeals = useMemo(() => {
    if (avgLTV <= 0) return Infinity;
    return totalClientCost / avgLTV;
  }, [totalClientCost, avgLTV]);

  const breakEvenConversion = useMemo(
    () => (introductions > 0 ? (breakEvenDeals / introductions) * 100 : 0),
    [breakEvenDeals, introductions]
  );

  /* ---------- Animated outputs ---------- */
  const aRoiMultiple = useCountUp(isFinite(roiMultiple) ? roiMultiple : 0);
  const aRoiPercent = useCountUp(isFinite(roiPercent) ? roiPercent : 0);
  const aRevenue = useCountUp(isFinite(expectedRevenue) ? expectedRevenue : 0);
  const aOfferedFeeCost = useCountUp(isFinite(offeredFeeCost) ? offeredFeeCost : 0);
  const aSuccessFeeCost = useCountUp(isFinite(successFeeCost) ? successFeeCost : 0);
  const aTotalClientCost = useCountUp(isFinite(totalClientCost) ? totalClientCost : 0);
  const aDeals = useCountUp(isFinite(expectedDeals) ? expectedDeals : 0);
  const aBeDeals = useCountUp(isFinite(breakEvenDeals) ? breakEvenDeals : 0);
  const aBeConv = useCountUp(isFinite(breakEvenConversion) ? breakEvenConversion : 0);

  const reset = () => {
    setOfferedFee(10000);
    setPaymentType("retainer");
    setRetainerFreq("monthly");
    setInfraFee(1000);
    setInfraFreq("monthly");
    setPerIntroCost(250);
    setIntroductions(20);
    setTimelineMonths(3);
    setAvgDealSize(15000);
    setAvgLTV(45000);
    setConversionRate(15);
    setSuccessFee(12);
  };

  /* ---------- Case Studies (proof) ---------- */
  const caseStudies = [
    { slug: "vention", company: "Vention", market: "Manufacturing Automation", outcome: "~$85,000 attributed revenue in one quarter." },
    { slug: "fabulingua", company: "FabuLingua", market: "Education Technology", outcome: "5 new clients secured within 48 days." },
    { slug: "hippocratic-ai", company: "Hippocratic AI", market: "Healthcare Technology", outcome: "2 new partnerships, ~$35K in 60 days." },
    { slug: "helpcare-ai", company: "HelpCare AI", market: "Healthcare AI", outcome: "3–4 key healthcare clients secured." },
    { slug: "elate-staffing", company: "Elate Staffing", market: "UK Recruitment", outcome: "22 placements in 55 days." },
    { slug: "forplayers", company: "ForPlayers", market: "Esports", outcome: "70,000 EUR attributed within three months." },
    { slug: "crawford-thomas", company: "Crawford Thomas", market: "Manufacturing Recruitment", outcome: "39 placements within one quarter." },
    { slug: "connect-group", company: "Connect Group", market: "AI Talent Recruitment", outcome: "~$105K attributed in one quarter." },
  ];

  /* ---------- UI ---------- */

  const labelCls = "text-xs uppercase tracking-wider text-gray-400 font-medium";
  const cardCls =
    "bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/10 rounded-2xl backdrop-blur-sm";

  return (
    <div className="min-h-screen bg-black text-white font-sans antialiased overflow-x-hidden">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-white font-bold text-base md:text-lg shrink-0">
            <img src={logoImg} alt="Develop and Transform" className="w-8 h-8" width={32} height={32} />
            <span className="hidden sm:inline">Develop and Transform</span>
          </Link>
          <div className="flex-1" />
          <Link
            to="/"
            className="hidden sm:inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <a
            href={ctaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs md:text-sm bg-white text-black px-3 md:px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors shrink-0"
          >
            Request Access
          </a>
        </div>
      </header>

      {/* Background ambience */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 via-black to-black pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

        <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">
          {/* Title */}
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs mb-5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>ROI Calculator</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
              Project Your Return Before You Commit.
            </h1>
            <p className="text-gray-400 text-sm md:text-base">
              Adjust the inputs below. See investment, revenue, ROI multiple, and break-even update instantly.
            </p>
          </div>

          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-end gap-2 mb-5">
            <button
              onClick={() => setPresentationMode((v) => !v)}
              className="inline-flex items-center gap-2 text-xs md:text-sm px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-gray-200 hover:bg-white/10 hover:text-white transition-colors"
              aria-label="Toggle presentation mode"
            >
              {presentationMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              {presentationMode ? "Exit Presentation Mode" : "Presentation Mode"}
            </button>
            <button
              onClick={reset}
              className="inline-flex items-center gap-2 text-xs md:text-sm px-3 py-2 rounded-lg border border-white/10 bg-white/5 text-gray-200 hover:bg-white/10 hover:text-white transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>

          {/* Grid: Inputs + Results */}
          <div
            className={`grid gap-6 md:gap-8 ${
              presentationMode ? "lg:grid-cols-1" : "lg:grid-cols-5"
            }`}
          >
            {/* INPUTS */}
            {!presentationMode && (
              <section className={`${cardCls} p-5 md:p-7 lg:col-span-2`}>
                <h2 className="text-lg md:text-xl font-semibold mb-5 flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" /> Expected ROI
                </h2>

                {/* Pricing Model */}
                <div className="mb-7">
                  <label className={`${labelCls} block mb-2`}>Pricing Model</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <ToggleChip
                      active={paymentType === "retainer"}
                      onClick={() => setPaymentType("retainer")}
                    >
                      Retainer
                    </ToggleChip>
                    <ToggleChip
                      active={paymentType === "one-time"}
                      onClick={() => setPaymentType("one-time")}
                    >
                      One-time
                    </ToggleChip>
                    <ToggleChip
                      active={paymentType === "hybrid"}
                      onClick={() => setPaymentType("hybrid")}
                    >
                      Infra + Per Intro
                    </ToggleChip>
                  </div>
                </div>

                {/* Offered Fee (Retainer / One-time) */}
                {paymentType !== "hybrid" && (
                  <div className="mb-7">
                    <div className="flex items-center justify-between mb-2 gap-2 flex-wrap">
                      <label className={labelCls}>
                        <DollarSign className="inline w-3.5 h-3.5 -mt-0.5 mr-1 text-cyan-400" />
                        Offered Fee
                      </label>
                      <NumberInput
                        value={offeredFee}
                        min={0}
                        max={1_000_000}
                        step={500}
                        onChange={setOfferedFee}
                        prefix="$"
                      />
                    </div>
                    <RangeSlider
                      value={offeredFee}
                      min={0}
                      max={100000}
                      step={500}
                      onChange={setOfferedFee}
                    />

                    {paymentType === "retainer" && (
                      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {(Object.keys(FREQ_PER_YEAR) as RetainerFreq[]).map((f) => (
                          <ToggleChip
                            key={f}
                            small
                            active={retainerFreq === f}
                            onClick={() => setRetainerFreq(f)}
                          >
                            {FREQ_LABEL[f]}
                          </ToggleChip>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Hybrid: Infrastructure Fee + Per Introduction Cost */}
                {paymentType === "hybrid" && (
                  <div className="mb-7 space-y-6">
                    {/* Infrastructure Fee */}
                    <div>
                      <div className="flex items-center justify-between mb-2 gap-2 flex-wrap">
                        <label className={labelCls}>
                          <DollarSign className="inline w-3.5 h-3.5 -mt-0.5 mr-1 text-cyan-400" />
                          Infrastructure Fee
                        </label>
                        <NumberInput
                          value={infraFee}
                          min={0}
                          max={1_000_000}
                          step={100}
                          onChange={setInfraFee}
                          prefix="$"
                        />
                      </div>
                      <RangeSlider
                        value={infraFee}
                        min={0}
                        max={50000}
                        step={100}
                        onChange={setInfraFee}
                      />
                      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {(Object.keys(FREQ_PER_YEAR) as RetainerFreq[]).map((f) => (
                          <ToggleChip
                            key={f}
                            small
                            active={infraFreq === f}
                            onClick={() => setInfraFreq(f)}
                          >
                            {FREQ_LABEL[f]}
                          </ToggleChip>
                        ))}
                      </div>
                      <p className="text-[11px] text-gray-500 mt-2">
                        Fixed recurring cost billed {FREQ_LABEL[infraFreq].toLowerCase()}.
                      </p>
                    </div>

                    {/* Per Introduction Cost */}
                    <div>
                      <div className="flex items-center justify-between mb-2 gap-2 flex-wrap">
                        <label className={labelCls}>
                          <DollarSign className="inline w-3.5 h-3.5 -mt-0.5 mr-1 text-cyan-400" />
                          Per Introduction Cost
                        </label>
                        <NumberInput
                          value={perIntroCost}
                          min={0}
                          max={100_000}
                          step={10}
                          onChange={setPerIntroCost}
                          prefix="$"
                        />
                      </div>
                      <RangeSlider
                        value={perIntroCost}
                        min={0}
                        max={5000}
                        step={10}
                        onChange={setPerIntroCost}
                      />
                      <p className="text-[11px] text-gray-500 mt-2">
                        Variable cost charged for each introduction delivered.
                      </p>
                    </div>
                  </div>
                )}

                {/* Introductions */}
                <div className="mb-7">
                  <div className="flex items-center justify-between mb-2">
                    <label className={labelCls}>
                      <Users className="inline w-3.5 h-3.5 -mt-0.5 mr-1 text-cyan-400" />
                      Number of Introductions
                    </label>
                    <NumberInput
                      value={introductions}
                      min={0}
                      max={10000}
                      step={1}
                      onChange={setIntroductions}
                    />
                  </div>
                  <RangeSlider
                    value={introductions}
                    min={0}
                    max={200}
                    step={1}
                    onChange={setIntroductions}
                  />

                  {/* Timeline */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-2">
                      <label className={labelCls}>
                        <Calendar className="inline w-3.5 h-3.5 -mt-0.5 mr-1 text-cyan-400" />
                        Timeline
                      </label>
                      <span className="text-sm text-white">
                        {timelineMonths} {timelineMonths === 1 ? "month" : "months"}
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 mb-2">
                      {[1, 2, 3, 6].map((m) => (
                        <ToggleChip
                          key={m}
                          small
                          active={timelineMonths === m}
                          onClick={() => setTimelineMonths(m)}
                        >
                          {m} mo
                        </ToggleChip>
                      ))}
                    </div>
                    <RangeSlider
                      value={timelineMonths}
                      min={1}
                      max={24}
                      step={1}
                      onChange={setTimelineMonths}
                    />
                  </div>
                </div>

                {/* Avg Deal Size */}
                <div className="mb-7">
                  <div className="flex items-center justify-between mb-2">
                    <label className={labelCls}>
                      <DollarSign className="inline w-3.5 h-3.5 -mt-0.5 mr-1 text-cyan-400" />
                      Average Deal Size
                    </label>
                    <NumberInput
                      value={avgDealSize}
                      min={0}
                      max={10_000_000}
                      step={500}
                      onChange={setAvgDealSize}
                      prefix="$"
                    />
                  </div>
                  <RangeSlider
                    value={avgDealSize}
                    min={0}
                    max={200000}
                    step={500}
                    onChange={setAvgDealSize}
                  />
                  <p className="text-[11px] text-gray-500 mt-2">
                    Initial contract value. Used to calculate the success fee.
                  </p>
                </div>

                {/* Average LTV */}
                <div className="mb-7">
                  <div className="flex items-center justify-between mb-2">
                    <label className={labelCls}>
                      <DollarSign className="inline w-3.5 h-3.5 -mt-0.5 mr-1 text-cyan-400" />
                      Average LTV
                    </label>
                    <NumberInput
                      value={avgLTV}
                      min={0}
                      max={10_000_000}
                      step={500}
                      onChange={setAvgLTV}
                      prefix="$"
                    />
                  </div>
                  <RangeSlider
                    value={avgLTV}
                    min={0}
                    max={500000}
                    step={500}
                    onChange={setAvgLTV}
                  />
                  <p className="text-[11px] text-gray-500 mt-2">
                    Total lifetime value per client. ROI and break-even are based on LTV.
                  </p>
                </div>

                {/* Conversion */}
                <div className="mb-7">
                  <div className="flex items-center justify-between mb-2">
                    <label className={labelCls}>
                      <Percent className="inline w-3.5 h-3.5 -mt-0.5 mr-1 text-cyan-400" />
                      Conversion Rate
                    </label>
                    <span className="text-sm font-semibold text-cyan-300 tabular-nums">
                      {conversionRate}%
                    </span>
                  </div>
                  <RangeSlider
                    value={conversionRate}
                    min={0}
                    max={100}
                    step={1}
                    onChange={setConversionRate}
                  />
                </div>

                {/* Success Fee */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className={labelCls}>
                      <Percent className="inline w-3.5 h-3.5 -mt-0.5 mr-1 text-cyan-400" />
                      Success Fee (% of Closed Deal)
                    </label>
                    <NumberInput
                      value={successFee}
                      min={0}
                      max={100}
                      step={1}
                      onChange={(n) => setSuccessFee(Math.min(100, Math.max(0, n)))}
                    />
                  </div>
                  <RangeSlider
                    value={successFee}
                    min={0}
                    max={100}
                    step={1}
                    onChange={setSuccessFee}
                  />
                  <p className="text-[11px] text-gray-500 mt-2">
                    Percentage charged on each successfully closed deal.
                  </p>
                </div>
              </section>
            )}

            {/* RESULTS */}
            <section
              className={`${cardCls} p-5 md:p-8 ${
                presentationMode ? "" : "lg:col-span-3"
              } relative overflow-hidden`}
            >
              {/* glow */}
              <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />

              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg md:text-xl font-semibold flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-cyan-400" /> Projected Outcome
                  </h2>
                  <span className="text-xs text-gray-500 hidden sm:block">
                    Updates in real time
                  </span>
                </div>

                {/* HERO METRIC - ROI Multiple */}
                <div className="text-center py-6 md:py-10 border-b border-white/10">
                  <div className="text-xs uppercase tracking-[0.2em] text-cyan-300/80 mb-2">
                    ROI Multiple
                  </div>
                  <div
                    className={`font-bold tracking-tight bg-gradient-to-b from-white via-white to-cyan-300 bg-clip-text text-transparent tabular-nums ${
                      presentationMode
                        ? "text-6xl sm:text-7xl md:text-9xl"
                        : "text-5xl sm:text-6xl md:text-8xl"
                    }`}
                  >
                    {formatNumber(aRoiMultiple, 2)}x
                  </div>
                  <div className="mt-2 text-sm md:text-base text-gray-400 tabular-nums">
                    {formatNumber(aRoiPercent, 1)}% return on investment
                  </div>
                </div>

                {/* Secondary metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  <Metric
                    label="Expected Revenue (LTV)"
                    value={formatUSD(aRevenue)}
                    accent
                    big
                  />
                  <Metric
                    label="Total Client Cost"
                    value={formatUSD(aTotalClientCost)}
                  />
                  <Metric
                    label="Expected Deals Closed"
                    value={formatNumber(aDeals, aDeals < 10 ? 1 : 0)}
                  />
                  <Metric
                    label="Per Deal Cost"
                    value={
                      aDeals > 0 ? formatUSD(aTotalClientCost / aDeals) : "—"
                    }
                    subtle
                  />
                </div>

                {/* Cost breakdown — shows success fee as part of client cost */}
                <div className="mt-4 p-4 md:p-5 rounded-xl border border-white/10 bg-white/[0.02]">
                  <div className="text-[11px] uppercase tracking-wider text-gray-400 mb-3">
                    Cost Breakdown
                  </div>
                  <div className="space-y-2 text-sm">
                    {paymentType === "hybrid" ? (
                      <>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-gray-400">
                            Infrastructure Fee <span className="text-gray-500">({FREQ_LABEL[infraFreq]} × {timelineMonths}mo)</span>
                          </span>
                          <span className="text-white tabular-nums">
                            {formatUSD(infraFee * (FREQ_PER_YEAR[infraFreq] / 12) * Math.max(0, timelineMonths))}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-gray-400">
                            Per Introduction <span className="text-gray-500">({formatUSD(perIntroCost)} × {introductions})</span>
                          </span>
                          <span className="text-white tabular-nums">
                            {formatUSD(perIntroCost * introductions)}
                          </span>
                        </div>
                      </>
                    ) : (
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-gray-400">Offered Fee</span>
                        <span className="text-white tabular-nums">{formatUSD(aOfferedFeeCost)}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-gray-400">
                        Success Fee Cost <span className="text-gray-500">({successFee}% of closed-deal value)</span>
                      </span>
                      <span className="text-white tabular-nums">{formatUSD(aSuccessFeeCost)}</span>
                    </div>
                    <div className="h-px bg-white/10 my-2" />
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-cyan-300 font-medium">Total Client Cost</span>
                      <span className="text-cyan-200 font-semibold tabular-nums">
                        {formatUSD(aTotalClientCost)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Break-even */}
                <div className="mt-4 p-4 md:p-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5">
                  <div className="text-xs uppercase tracking-wider text-cyan-300 mb-3 flex items-center gap-2">
                    <Target className="w-3.5 h-3.5" /> Break-Even Analysis
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-2xl md:text-3xl font-semibold tabular-nums">
                        {isFinite(aBeDeals) ? formatNumber(aBeDeals, aBeDeals < 10 ? 2 : 0) : "—"}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        Deals needed to recover total cost
                      </div>
                    </div>
                    <div>
                      <div className="text-2xl md:text-3xl font-semibold tabular-nums">
                        {isFinite(aBeConv) ? formatNumber(aBeConv, aBeConv < 10 ? 2 : 1) : "—"}%
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        Break-even conversion rate
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-500 mt-6 text-center">
                  Expected ROI based on current inputs.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={ctaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-white text-black px-5 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                  >
                    Request Access <ChevronRight className="w-4 h-4" />
                  </a>
                  <Link
                    to="/case-studies"
                    className="inline-flex items-center justify-center gap-2 text-sm border border-white/15 px-5 py-3 rounded-lg text-gray-200 hover:bg-white/5 transition-colors"
                  >
                    See full case studies
                  </Link>
                </div>
              </div>
            </section>
          </div>

          {/* CASE STUDIES — Real Outcomes */}
          <section className="mt-20 md:mt-28">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs mb-4">
                Real Outcomes
              </div>
              <h2 className="text-2xl md:text-4xl font-bold mb-3">
                The numbers above, proven in the field.
              </h2>
              <p className="text-gray-400 text-sm md:text-base">
                Eight markets. Documented results from our signal-timed access model.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
              {caseStudies.map((cs) => (
                <Link
                  key={cs.slug}
                  to={`/case-study/${cs.slug}`}
                  className="group block p-5 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-cyan-500/30 transition-all"
                >
                  <div className="text-xs uppercase tracking-wider text-cyan-400 mb-2">
                    {cs.market}
                  </div>
                  <div className="text-lg font-semibold text-white mb-2">
                    {cs.company}
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed mb-4">
                    {cs.outcome}
                  </p>
                  <span className="inline-flex items-center gap-1 text-xs text-cyan-300 group-hover:gap-2 transition-all">
                    View case study <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                to="/case-studies"
                className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                View all case studies <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </main>
      </div>

      {/* Minimal footer */}
      <footer className="border-t border-white/10 mt-16 py-8 px-4 md:px-6">
        <div className="max-w-7xl mx-auto text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Develop and Transform. Projected outcomes are estimates, not guarantees.
        </div>
      </footer>
    </div>
  );
};

/* ---------- Subcomponents ---------- */

function Metric({
  label,
  value,
  accent,
  big,
  subtle,
}: {
  label: string;
  value: ReactNode;
  accent?: boolean;
  big?: boolean;
  subtle?: boolean;
}) {
  return (
    <div
      className={`p-4 rounded-xl border ${
        accent
          ? "border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-transparent"
          : "border-white/10 bg-white/[0.02]"
      }`}
    >
      <div className="text-[11px] uppercase tracking-wider text-gray-400 mb-1">
        {label}
      </div>
      <div
        className={`font-semibold tabular-nums ${
          big ? "text-2xl md:text-3xl text-white" : "text-xl md:text-2xl text-white"
        } ${subtle ? "text-gray-300" : ""}`}
      >
        {value}
      </div>
    </div>
  );
}

function ToggleChip({
  active,
  onClick,
  children,
  small,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  small?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${
        small ? "text-xs py-1.5 px-2" : "text-sm py-2 px-3"
      } rounded-lg border transition-all font-medium ${
        active
          ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200 shadow-[0_0_0_1px_rgba(34,211,238,0.2)]"
          : "border-white/10 bg-white/[0.02] text-gray-400 hover:text-white hover:border-white/20"
      }`}
    >
      {children}
    </button>
  );
}

function NumberInput({
  value,
  onChange,
  min,
  max,
  step,
  prefix,
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
}) {
  const [draft, setDraft] = useState<string>(value.toString());

  useEffect(() => {
    setDraft(value.toString());
  }, [value]);

  return (
    <div className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-white/10 bg-black/40 focus-within:border-cyan-400/60 transition-colors">
      {prefix && <span className="text-gray-500 text-sm">{prefix}</span>}
      <input
        type="text"
        inputMode="decimal"
        value={draft}
        onChange={(e) => {
          const raw = e.target.value.replace(/[^0-9.]/g, "");
          setDraft(raw);
          const n = parseFloat(raw);
          if (!isNaN(n)) {
            let clamped = n;
            if (min !== undefined) clamped = Math.max(min, clamped);
            if (max !== undefined) clamped = Math.min(max, clamped);
            onChange(clamped);
          } else if (raw === "") {
            onChange(0);
          }
        }}
        onBlur={() => setDraft(value.toString())}
        className="w-20 sm:w-28 bg-transparent outline-none text-right text-sm text-white tabular-nums min-w-0"
        min={min}
        max={max}
        step={step}
      />
    </div>
  );
}

function RangeSlider({
  value,
  onChange,
  min,
  max,
  step,
}: {
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step: number;
}) {
  const pct = ((Math.min(Math.max(value, min), max) - min) / (max - min)) * 100;
  return (
    <div className="relative">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={Math.min(Math.max(value, min), max)}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="roi-slider w-full"
        style={
          {
            // CSS var consumed below
            ["--pct" as string]: `${pct}%`,
          } as React.CSSProperties
        }
      />
      <style>{`
        .roi-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 6px;
          border-radius: 9999px;
          background: linear-gradient(
            to right,
            hsl(189 94% 55%) 0%,
            hsl(199 89% 48%) var(--pct, 0%),
            rgba(255,255,255,0.08) var(--pct, 0%),
            rgba(255,255,255,0.08) 100%
          );
          outline: none;
          cursor: pointer;
        }
        .roi-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 9999px;
          background: #fff;
          border: 2px solid hsl(189 94% 55%);
          box-shadow: 0 0 0 4px rgba(34, 211, 238, 0.15), 0 4px 12px rgba(0,0,0,0.4);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .roi-slider::-webkit-slider-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 0 0 6px rgba(34, 211, 238, 0.2), 0 4px 16px rgba(0,0,0,0.5);
        }
        .roi-slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 9999px;
          background: #fff;
          border: 2px solid hsl(189 94% 55%);
          box-shadow: 0 0 0 4px rgba(34, 211, 238, 0.15);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}

export default RoiCalculator;
