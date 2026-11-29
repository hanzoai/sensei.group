import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Lock,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";
import {
  type AllCurriculumLevel,
  type BountyLifecycleStage,
  type CertifiedSenseiLevel,
  ECOSYSTEM_PRACTITIONERS,
  HANZO_NETWORK_CAIP2,
  HANZO_NETWORK_CHAIN_ID,
  HANZO_SH_TO_UNIVERSITY_FLOW,
  HIRE_SENSEI_MCP_TOOL,
  LEARNER_PROGRESS_PROFILES,
  LEVEL_METADATA,
  OPEN_SENSEI_BOUNTIES,
  SENSEI_MIN_LEVEL,
  type SenseiDomain,
  evaluateBountyEligibility,
  filterVerifiedSenseis,
  validateHireSenseiRequest,
} from "../services/senseiProtocol";

const DOMAIN_FILTERS: Array<{ id: SenseiDomain | "all"; label: string }> = [
  { id: "all", label: "All Domains" },
  { id: "ai-ml", label: "AI / ML & Zen" },
  { id: "distributed-systems", label: "Distributed & ZAP" },
  { id: "confidential-compute", label: "Sovereign & TEE" },
  { id: "architecture", label: "Swarm & Architecture" },
  { id: "engineering", label: "Full-Stack" },
  { id: "security", label: "Security" },
];

const CERTIFIED_LEVELS: CertifiedSenseiLevel[] = [3, 4, 5, 6, 7, 8, 9];
const ALL_LEVELS: AllCurriculumLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const BOUNTY_STAGES: Array<{
  id: BountyLifecycleStage;
  step: string;
  escrowState: string;
  summary: string;
  nextAction: string;
}> = [
  {
    id: "discover",
    step: "1. Discover",
    escrowState: "status: open",
    summary: "Browse open enterprise bounties and autonomous hire_sensei escalations filtered by L3–L9 badge and domain.",
    nextAction: "Select a bounty card below to run deterministic L3+ & principal eligibility preflight.",
  },
  {
    id: "eligibility",
    step: "2. Eligibility",
    escrowState: "gate: minLevel >= 3 · principal",
    summary: "Verifies Chain 36963 Sensei VC >= bounty minLevel, org KYC + W-9/W-8 tax clearance, and Hanzo L1 payout wallet.",
    nextAction: "If eligible, proceed to Claim; otherwise follow direct handoff to hanzo.university or hanzo.market/sell.",
  },
  {
    id: "apply",
    step: "3. Apply / Claim",
    escrowState: "status: quoted -> accepted",
    summary: "Lock assignment with a 32-byte idempotent attempt nonce while buyer/agent USDC or AI funds lock in escrow.",
    nextAction: "Pull reproducible contextUri repository/workspace and execute implementation.",
  },
  {
    id: "submit",
    step: "4. Submit",
    escrowState: "status: delivered",
    summary: "Push signed PR/commit and reproducible verification log satisfying every falsifiable acceptance check.",
    nextAction: "Automated CI + Kai rubric verifier (or buyer principal) audits the deliverable.",
  },
  {
    id: "outcome",
    step: "5. Track Outcome",
    escrowState: "status: released",
    summary: "Escrow settles directly to your did:hanzo: wallet on Chain 36963 and increments your verified Sensei record.",
    nextAction: "Inspect payout ledger & 1099 receipts at hanzo.market/sell/earnings.",
  },
];

const monoTabClass = (active: boolean) => (active ? "tab-button mono-tab-active hz-mono" : "tab-button hz-mono");
const sansTabClass = (active: boolean) => (active ? "tab-button mono-tab-active" : "tab-button");

/**
 * Preserves the full HIP-1349 L3–L9 Certified Human Sensei Network,
 * Agent-Hires-Human `hire_sensei` MCP/HTTP protocol inspector, and
 * hanzo.university L1–L9 certification & bounty escrow journeys.
 */
const SenseiNetworkSection: React.FC = () => {
  const [activeView, setActiveView] = useState<"roster" | "protocol" | "certification">("roster");
  const [minLevel, setMinLevel] = useState<CertifiedSenseiLevel>(SENSEI_MIN_LEVEL);
  const [selectedDomain, setSelectedDomain] = useState<SenseiDomain | "all">("all");
  const [protocolTab, setProtocolTab] = useState<"mcp" | "http" | "schema">("mcp");
  const [selectedLearnerId, setSelectedLearnerId] = useState<string>("learner-l3");
  const [selectedBountyId, setSelectedBountyId] = useState<string>("bnty-301");
  const [activeBountyStage, setActiveBountyStage] = useState<BountyLifecycleStage>("eligibility");
  const [sellerCleared, setSellerCleared] = useState<boolean>(true);

  const verifiedSenseis = useMemo(
    () => filterVerifiedSenseis(ECOSYSTEM_PRACTITIONERS, { minLevel, domain: selectedDomain }),
    [minLevel, selectedDomain]
  );

  const gatedOutCount = useMemo(
    () => ECOSYSTEM_PRACTITIONERS.filter((c) => c.level < SENSEI_MIN_LEVEL).length,
    []
  );

  const activeLearner = useMemo(
    () => LEARNER_PROGRESS_PROFILES.find((p) => p.id === selectedLearnerId) ?? LEARNER_PROGRESS_PROFILES[1],
    [selectedLearnerId]
  );

  const highestLearnerLevel = useMemo(
    () => Math.max(...activeLearner.completedLevels) as AllCurriculumLevel,
    [activeLearner]
  );

  const selectedBounty = useMemo(
    () => OPEN_SENSEI_BOUNTIES.find((b) => b.id === selectedBountyId) ?? OPEN_SENSEI_BOUNTIES[0],
    [selectedBountyId]
  );

  const eligibility = useMemo(
    () => evaluateBountyEligibility(highestLearnerLevel, selectedBounty, sellerCleared),
    [highestLearnerLevel, selectedBounty, sellerCleared]
  );

  const activeStageDetail = useMemo(
    () => BOUNTY_STAGES.find((s) => s.id === activeBountyStage) ?? BOUNTY_STAGES[1],
    [activeBountyStage]
  );

  const sampleHirePayload = useMemo(() => {
    return validateHireSenseiRequest({
      attempt: "0x4f91a2c80e7b3d1652a09c44e8b71f3390d2c5a1847e6b2039f1c8d4e5a6b701",
      minLevel,
      domain: selectedDomain === "all" ? "confidential-compute" : selectedDomain,
      title: `Escalate production architecture & verification review (L${minLevel}+ required)`,
      contextUri: "https://git.hanzo.ai/acme/sovereign-stack/pulls/108",
      acceptanceCriteria: [
        "Pass deterministic verification suite with zero regressions",
        "Sign principal attestation receipt on Hanzo Network (eip155:36963)",
      ],
      maxBudgetUsdc: String(minLevel * 120) + ".00",
      deadlineSeconds: 86400,
      escalationReason: {
        kaiConfidence: 0.62,
        threshold: 0.9,
        trigger: "security_boundary_signoff",
      },
    });
  }, [minLevel, selectedDomain]);

  const codeBlockText = useMemo(() => {
    if (protocolTab === "mcp") {
      return JSON.stringify(
        {
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: {
            name: "hire_sensei",
            arguments: {
              minLevel: sampleHirePayload.minLevel,
              domain: sampleHirePayload.domain,
              title: sampleHirePayload.title,
              contextUri: sampleHirePayload.contextUri,
              acceptanceCriteria: sampleHirePayload.acceptanceCriteria,
              maxBudgetUsdc: sampleHirePayload.maxBudgetUsdc,
              escalationReason: sampleHirePayload.escalationReason,
            },
          },
        },
        null,
        2
      );
    }
    if (protocolTab === "http") {
      return [
        "curl -X POST https://api.hanzo.ai/v1/sensei/hire \\",
        '  -H "Authorization: Bearer $HANZO_API_KEY" \\',
        '  -H "Content-Type: application/json" \\',
        `  -d '${JSON.stringify(sampleHirePayload, null, 2)}'`,
      ].join("\n");
    }
    return JSON.stringify(HIRE_SENSEI_MCP_TOOL, null, 2);
  }, [protocolTab, sampleHirePayload]);

  return (
    <section id="verified-roster" className="hz-section hz-border-b">
      <div className="hz-container hz-mx-auto">
        <div className="hz-col-row hz-jc-between hz-ai-end hz-gap-4 hz-mb-6">
          <div className="hz-mw-xl">
            <div className="hz-row hz-gap-2 hz-mb-3 hz-wrap">
              <span className="hz-pill">
                <ShieldCheck className="hz-sq-2" />
                L3–L9 Certified Human Lens on hanzo.market
              </span>
              <span className="hz-pill hz-mono">
                <Lock className="hz-sq-2" />
                {HANZO_NETWORK_CAIP2} · HIP-1349
              </span>
            </div>
            <h2 className="hz-t-4xl hz-w-bold hz-mb-2 hz-tracking-tight">
              Certified L3–L9 Human Senseis &amp; Agent Escalation.
            </h2>
            <p className="hz-fg-muted hz-t-base hz-leading-relaxed">
              Every Sensei practitioner holds an unrevoked on-chain{" "}
              <span className="hz-mono hz-fg">did:hanzo:</span> credential (Chain ID{" "}
              <span className="hz-mono">{HANZO_NETWORK_CHAIN_ID}</span>) — available to embedded client teams and
              callable directly by autonomous AI swarms via <span className="hz-mono hz-fg">hire_sensei</span>.
            </p>
          </div>

          <a href="https://hanzo.market" target="_blank" rel="noreferrer" className="hz-btn">
            Open hanzo.market
            <ExternalLink className="hz-sq-2" />
          </a>
        </div>

        {/* Clean Surface Switcher */}
        <div className="hz-row hz-gap-2 hz-mb-6 hz-wrap" role="tablist" aria-label="Sensei Network views">
          <button
            type="button"
            role="tab"
            aria-selected={activeView === "roster"}
            onClick={() => setActiveView("roster")}
            className={sansTabClass(activeView === "roster")}
          >
            <Users className="hz-sq-2" />
            Verified L3–L9 Roster ({verifiedSenseis.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeView === "protocol"}
            onClick={() => setActiveView("protocol")}
            className={sansTabClass(activeView === "protocol")}
          >
            <Bot className="hz-sq-2" />
            Agent Escalation (hire_sensei MCP)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeView === "certification"}
            onClick={() => setActiveView("certification")}
            className={sansTabClass(activeView === "certification")}
          >
            <Award className="hz-sq-2" />
            L1–L9 Certification &amp; Bounties
          </button>
        </div>

        {/* VIEW 1: Verified Roster */}
        {activeView === "roster" && (
          <div>
            <div className="hz-card hz-card-tight hz-mb-5">
              <div className="hz-col-row hz-jc-between hz-ai-start hz-gap-4">
                <div>
                  <div className="hz-t-xs hz-fg-muted hz-mb-2 hz-mono">
                    CREDENTIAL GATE (minLevel: {minLevel} · {gatedOutCount} L1–L2 ACCOUNTS FILTERED)
                  </div>
                  <div className="hz-row hz-gap-2 hz-wrap">
                    {CERTIFIED_LEVELS.map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setMinLevel(lvl)}
                        className={monoTabClass(minLevel === lvl)}
                      >
                        L{lvl}+
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="hz-t-xs hz-fg-muted hz-mb-2 hz-mono">SPECIALIZATION DOMAIN</div>
                  <div className="hz-row hz-gap-2 hz-wrap">
                    {DOMAIN_FILTERS.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setSelectedDomain(d.id)}
                        className={sansTabClass(selectedDomain === d.id)}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="hz-grid hz-grid-3 hz-gap-4">
              {verifiedSenseis.map((sensei) => (
                <div key={sensei.id} className="hz-card hz-card-interactive hz-col hz-jc-between">
                  <div>
                    <div className="hz-row hz-jc-between hz-ai-center hz-mb-3">
                      <span className="hz-badge hz-bg-inverse hz-mono">
                        <Award className="hz-sq-1" />
                        {sensei.badge} · {sensei.designation}
                      </span>
                      <span className="hz-t-sm hz-mono hz-fg-soft">${sensei.hourlyUsdc}/hr</span>
                    </div>

                    <h3 className="hz-t-xl hz-w-bold hz-mb-1">{sensei.name}</h3>
                    <div className="hz-t-sm hz-fg-muted hz-mb-3">{sensei.role}</div>

                    <div className="hz-row hz-gap-2 hz-wrap hz-mb-4">
                      {sensei.specialties.map((spec) => (
                        <span key={spec} className="hz-pill">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="hz-border-t hz-pt-4 hz-mt-2">
                    <div className="hz-row hz-jc-between hz-ai-center hz-t-xs hz-fg-muted hz-mono hz-mb-2">
                      <span className="hz-truncate">{sensei.attestation.did}</span>
                      <span>{sensei.completedBounties} jobs</span>
                    </div>
                    <div className="hz-row hz-jc-between hz-ai-center hz-t-xs hz-fg-faint hz-mono">
                      <span>
                        <CheckCircle2 className="hz-sq-1" /> {sensei.attestation.chain}
                      </span>
                      <span>tx {sensei.attestation.txDigest.slice(0, 10)}…</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW 2: Agent-Hires-Human Protocol */}
        {activeView === "protocol" && (
          <div id="agent-protocol" className="hz-grid hz-grid-2 hz-gap-6 hz-ai-start">
            <div>
              <h3 className="hz-t-2xl hz-w-bold hz-mb-3">
                When Autonomous Agents Hit Uncertainty, They Hire a Sensei.
              </h3>
              <p className="hz-fg-muted hz-leading-relaxed hz-mb-5">
                Autonomous loops (<span className="hz-mono">hanzo dev</span>,{" "}
                <span className="hz-mono">hanzo team</span>, and custom MCP agents) monitor calibrated{" "}
                <strong className="hz-fg">Kai</strong> decision scores and security boundaries. Whenever confidence
                drops below threshold or a production boundary requires certified human sign-off, the agent invokes{" "}
                <span className="hz-mono">hire_sensei</span> directly.
              </p>

              <div className="hz-stack-3 hz-mb-5">
                <div className="hz-card hz-card-tight">
                  <div className="hz-row hz-ai-center hz-gap-3 hz-mb-1">
                    <Terminal className="hz-sq-3 hz-fg-muted" />
                    <span className="hz-w-semibold">1. Typed Escalation &amp; Gate Check</span>
                  </div>
                  <p className="hz-t-sm hz-fg-muted">
                    Agent calls <span className="hz-mono">hire_sensei</span> (MCP) or{" "}
                    <span className="hz-mono">POST /v1/sensei/hire</span> with{" "}
                    <span className="hz-mono">minLevel &gt;= 3</span>. Any request with{" "}
                    <span className="hz-mono">minLevel &lt; 3</span> returns{" "}
                    <span className="hz-mono">422 sensei_level_below_gate</span>.
                  </p>
                </div>

                <div className="hz-card hz-card-tight">
                  <div className="hz-row hz-ai-center hz-gap-3 hz-mb-1">
                    <ShieldCheck className="hz-sq-3 hz-fg-muted" />
                    <span className="hz-w-semibold">2. Allowance &amp; Principal Escrow on Chain 36963</span>
                  </div>
                  <p className="hz-t-sm hz-fg-muted">
                    Spend is bounded by <span className="hz-mono">/v1/allowance</span>, cleared via{" "}
                    <span className="hz-mono">/v1/principal/clearance</span> (HIP-1340), and locked in{" "}
                    <span className="hz-mono">hanzo.market</span> escrow.
                  </p>
                </div>

                <div className="hz-card hz-card-tight">
                  <div className="hz-row hz-ai-center hz-gap-3 hz-mb-1">
                    <Cpu className="hz-sq-3 hz-fg-muted" />
                    <span className="hz-w-semibold">3. Verified Resolution Resumes the Agent DAG</span>
                  </div>
                  <p className="hz-t-sm hz-fg-muted">
                    Matched L{minLevel}–L9 Sensei delivers a signed patch or attestation; once{" "}
                    <span className="hz-mono">acceptanceCriteria</span> pass, escrow settles automatically.
                  </p>
                </div>
              </div>

              <div className="hz-row hz-gap-3 hz-wrap">
                <a href="/.well-known/mcp.json" target="_blank" rel="noreferrer" className="hz-btn hz-mono">
                  <Code2 className="hz-sq-2" />
                  /.well-known/mcp.json
                </a>
                <a href="/llms.txt" target="_blank" rel="noreferrer" className="hz-btn hz-mono">
                  /llms.txt
                </a>
              </div>
            </div>

            <div className="hz-card">
              <div className="hz-row hz-gap-2 hz-mb-4 hz-wrap">
                <button
                  type="button"
                  onClick={() => setProtocolTab("mcp")}
                  className={monoTabClass(protocolTab === "mcp")}
                >
                  MCP Call
                </button>
                <button
                  type="button"
                  onClick={() => setProtocolTab("http")}
                  className={monoTabClass(protocolTab === "http")}
                >
                  POST /v1/sensei/hire
                </button>
                <button
                  type="button"
                  onClick={() => setProtocolTab("schema")}
                  className={monoTabClass(protocolTab === "schema")}
                >
                  Tool Schema
                </button>
              </div>

              <div className="hz-bg-quiet hz-bordered hz-r-md hz-p-4 hz-scroll-x">
                <pre className="hz-mono hz-t-xs hz-fg-soft hz-m-0">{codeBlockText}</pre>
              </div>

              <div className="hz-row hz-jc-between hz-ai-center hz-mt-4 hz-t-xs hz-fg-muted hz-mono">
                <span>minLevel={minLevel}</span>
                <span>Idempotent 32B attempt nonce</span>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: Certification & Bounties */}
        {activeView === "certification" && (
          <div id="certification-progress" className="hz-stack-6">
            <div className="hz-grid hz-grid-3 hz-gap-4">
              {HANZO_SH_TO_UNIVERSITY_FLOW.map((item) => (
                <div key={item.step} className="hz-card hz-card-tight">
                  <span className="hz-pill hz-mono hz-mb-2">
                    Step {item.step} · {item.surface}
                  </span>
                  <h3 className="hz-t-lg hz-w-semibold hz-mb-2">{item.title}</h3>
                  <div className="hz-bg-quiet hz-bordered hz-r-md hz-p-2 hz-mb-3 hz-scroll-x">
                    <code className="hz-mono hz-t-xs hz-fg-soft">{item.commandOrUrl}</code>
                  </div>
                  <div className="hz-t-xs hz-fg-muted">{item.nextHandoff}</div>
                </div>
              ))}
            </div>

            {/* Interactive L1–L9 Progress & Bounty Preflight */}
            <div className="hz-card">
              <div className="hz-col-row hz-jc-between hz-ai-start hz-gap-4 hz-mb-4">
                <div className="hz-row hz-gap-2 hz-wrap">
                  {LEARNER_PROGRESS_PROFILES.map((prof) => (
                    <button
                      key={prof.id}
                      type="button"
                      onClick={() => setSelectedLearnerId(prof.id)}
                      className={sansTabClass(selectedLearnerId === prof.id)}
                    >
                      {prof.label}
                    </button>
                  ))}
                </div>
                <span className="hz-pill hz-mono">{activeLearner.did}</span>
              </div>

              <div className="hz-row hz-gap-2 hz-mb-5 hz-wrap">
                {ALL_LEVELS.map((lvl) => {
                  const done = activeLearner.completedLevels.includes(lvl);
                  return (
                    <span key={lvl} className={done ? "hz-badge hz-bg-inverse hz-mono" : "hz-pill hz-mono"}>
                      L{lvl} {done ? "✓" : lvl === activeLearner.targetLevel ? "Next" : "Locked"}
                    </span>
                  );
                })}
              </div>

              {/* Bounty Lifecycle Stepper */}
              <div className="hz-row hz-gap-2 hz-mb-4 hz-wrap">
                {BOUNTY_STAGES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveBountyStage(st.id)}
                    className={sansTabClass(activeBountyStage === st.id)}
                  >
                    {st.step}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setSellerCleared((prev) => !prev)}
                  className="hz-btn hz-mono hz-ml-auto"
                >
                  Principal: {sellerCleared ? "Cleared ✓" : "Incomplete"}
                </button>
              </div>

              <div className="hz-bg-quiet hz-bordered hz-r-md hz-p-4 hz-mb-5">
                <div className="hz-row hz-ai-center hz-gap-3 hz-mb-1 hz-wrap">
                  <span className="hz-t-base hz-w-semibold">{activeStageDetail.step}</span>
                  <span className="hz-pill hz-mono">{activeStageDetail.escrowState}</span>
                </div>
                <p className="hz-t-sm hz-fg-muted">{activeStageDetail.summary}</p>
              </div>

              <div className="hz-grid hz-grid-3 hz-gap-4 hz-mb-5">
                {OPEN_SENSEI_BOUNTIES.map((bounty) => {
                  const selected = bounty.id === selectedBounty.id;
                  return (
                    <div
                      key={bounty.id}
                      className={
                        selected
                          ? "hz-card hz-card-tight hz-border-strong hz-col hz-jc-between"
                          : "hz-card hz-card-tight hz-card-interactive hz-col hz-jc-between"
                      }
                    >
                      <div>
                        <div className="hz-row hz-jc-between hz-ai-center hz-mb-2">
                          <span className="hz-badge hz-bg-inverse hz-mono">L{bounty.minLevel}+</span>
                          <span className="hz-t-sm hz-w-bold hz-mono">${bounty.rewardUsdc} USDC</span>
                        </div>
                        <h4 className="hz-t-sm hz-w-semibold hz-mb-2">{bounty.title}</h4>
                        <div className="hz-t-xs hz-fg-faint hz-mono hz-mb-3">{bounty.acceptanceCheck}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedBountyId(bounty.id)}
                        className={selected ? "hz-btn hz-btn-primary hz-w-full" : "hz-btn hz-w-full"}
                      >
                        {selected ? "Selected ✓" : "Check Eligibility"}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="hz-bg-quiet hz-bordered hz-r-md hz-p-4">
                <div className="hz-col-row hz-jc-between hz-ai-center hz-gap-4">
                  <div>
                    <div className="hz-eyebrow hz-mb-1">
                      Live Eligibility Verdict ({activeLearner.did} · L{highestLearnerLevel} vs{" "}
                      {selectedBounty.id.toUpperCase()})
                    </div>
                    <div className="hz-t-base hz-w-semibold hz-mb-1">
                      {eligibility.eligible ? "ELIGIBLE TO CLAIM & LOCK ESCROW" : "ACTION REQUIRED BEFORE CLAIM"}
                    </div>
                    <div className="hz-t-sm hz-fg-muted">{eligibility.reason}</div>
                  </div>
                  <a href={eligibility.nextActionHref} target="_blank" rel="noreferrer" className="hz-btn hz-btn-primary">
                    {eligibility.nextActionLabel}
                    <ArrowRight className="hz-sq-2" />
                  </a>
                </div>
              </div>
            </div>

            {/* L1-L9 Compact Reference Table */}
            <div className="hz-card hz-card-flush hz-clip">
              <div className="hz-table-wrap">
                <table className="hz-table">
                  <thead>
                    <tr>
                      <th>Level</th>
                      <th>Curriculum Competency (hanzo.university)</th>
                      <th>Pricing</th>
                      <th>sensei.group Access</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ALL_LEVELS.map((lvl) => {
                      const info = LEVEL_METADATA[lvl];
                      return (
                        <tr key={lvl}>
                          <td className="hz-mono hz-w-bold">{info.badge}</td>
                          <td>
                            <a
                              href={`https://docs.hanzo.ai/docs/university/l${lvl}`}
                              target="_blank"
                              rel="noreferrer"
                              className="hz-link hz-fg"
                            >
                              {info.title}
                            </a>
                          </td>
                          <td className="hz-fg-muted">{info.pricing}</td>
                          <td className="hz-mono">
                            {info.eligibleForSenseiGroup ? (
                              <span className="hz-fg">Eligible ({info.badge})</span>
                            ) : (
                              <span className="hz-fg-faint">Locked (&lt; L3)</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="hz-row hz-jc-center hz-gap-4 hz-wrap">
              <a
                href="https://docs.hanzo.ai/docs/university"
                target="_blank"
                rel="noreferrer"
                className="hz-btn hz-btn-primary"
              >
                <Sparkles className="hz-sq-2" />
                Start Free L1–L3 Curriculum
              </a>
              <a href="https://hanzo.market" target="_blank" rel="noreferrer" className="hz-btn">
                Explore hanzo.market Escrow
                <ExternalLink className="hz-sq-2" />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SenseiNetworkSection;
