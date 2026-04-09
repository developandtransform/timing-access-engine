export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface CaseStudyStep {
  title: string;
  desc: string;
}

export interface CaseStudyData {
  slug: string;
  company: string;
  market: string;
  tagline: string;
  publishedDate: string;
  author: {
    name: string;
    title: string;
    credentials: string;
  };
  keyMetrics: {
    metric: string;
    value: string;
    context: string;
  }[];
  heroStats: CaseStudyStat[];
  overview: string;
  challenge: {
    headline: string;
    body: string;
    points: string[];
  };
  approach: CaseStudyStep[];
  outcome: {
    headline: string;
    body: string;
  };
}

const defaultAuthor = {
  name: "Tushar Srivastava",
  title: "Founder, Develop and Transform",
  credentials: "B2B market access strategist focused on staffing industry signal intelligence and decision-maker access."
};

export const caseStudiesData: CaseStudyData[] = [
  {
    slug: 'vention',
    company: 'Vention',
    market: 'Manufacturing Automation',
    tagline: 'Breaking through the decision-maker access barrier in advanced manufacturing.',
    publishedDate: '2026-01-15',
    author: defaultAuthor,
    keyMetrics: [
      { metric: "Revenue Attributed", value: "~$85,000", context: "Achieved within a single quarter" },
      { metric: "Timeline", value: "1 Quarter", context: "From first signal-triggered introduction to attribution" },
    ],
    heroStats: [
      { value: '$85K', label: 'Attributed Revenue' },
      { value: '1 Quarter', label: 'Timeline' },
    ],
    overview:
      'Vention is a manufacturing automation platform that gives companies a faster, more efficient way to design, order, and assemble custom industrial equipment. Despite strong technology, Vention was operating in a market where decision-makers were buried behind procurement layers and generic outreach noise had conditioned them to ignore new vendor contact.',
    challenge: {
      headline: 'The right solution reaching the wrong people at the wrong time.',
      body: "Vention's outreach was consistently landing with contacts who had no active decision-making authority and no operational pressure to change their current setup. The result was a long sales cycle with low conversion rates and a growing reliance on expensive paid advertising to maintain pipeline volume.",
      points: [
        'Outreach was reaching procurement contacts with no active mandate to change anything.',
        'High cost-per-acquisition from paid campaigns produced leads without genuine operational urgency.',
        'Sales team burned time on contacts who acknowledged interest but faced no pressure to act.',
      ],
    },
    approach: [
      {
        title: 'Manufacturing Expansion Signal Monitoring',
        desc: 'We tracked observable signals specific to the manufacturing automation market: capacity expansion announcements, new production line builds, and funding rounds targeting operational efficiency. These signals identified companies operating under real pressure to modernize their assembly infrastructure before they had begun actively searching for solutions.',
      },
      {
        title: 'Operations Leadership Authority Mapping',
        desc: 'We moved past procurement contacts to identify the specific operations and engineering executives at each target account who had both the budget authority and the operational pain to act. Each contact was qualified against a verified track record of outside vendor engagement and current operational mandate.',
      },
      {
        title: 'Timed Introduction at Peak Readiness',
        desc: 'Vention was introduced to qualified decision-makers at the exact moment their operational pressure became actionable. Not weeks after a funding announcement. Not during an annual planning cycle. At the precise window when urgency and authority aligned inside a single organization.',
      },
    ],
    outcome: {
      headline: 'Breaking free from the advertising cost spiral.',
      body: 'Before the engagement, Vention was dependent on paid campaigns that generated volume without urgency. By shifting to a signal-monitored, timing-driven access model, the pipeline changed character entirely. Every conversation Vention entered was with a decision-maker who already had the operational problem their platform solved. The result was $85K attributed within a single quarter and a structural improvement in how their sales team spent its time.',
    },
  },

  {
    slug: 'fabulingua',
    company: 'FabuLingua',
    market: 'Education Technology',
    tagline: 'Accessing education decision-makers inside narrow curriculum planning windows.',
    publishedDate: '2026-01-20',
    author: defaultAuthor,
    keyMetrics: [
      { metric: "New Clients Secured", value: "5 clients", context: "Within 48 days of engagement start" },
      { metric: "Time to Results", value: "48 days", context: "From onboarding to 5th client secured" },
    ],
    heroStats: [
      { value: '5', label: 'New Clients Secured' },
      { value: '48 Days', label: 'Timeline' },
    ],
    overview:
      'FabuLingua is an education technology company delivering language learning solutions to schools and curriculum programs. In the education sector, purchasing authority follows a strict seasonal rhythm: outside of active planning cycles, even the strongest product cannot move a decision forward.',
    challenge: {
      headline: 'Decision authority that appeared and disappeared on a fixed calendar.',
      body: 'Education technology procurement is concentrated in narrow windows tied to academic planning cycles. Outreach that missed those windows was parked, forgotten, or passed to contacts without purchasing authority. FabuLingua needed to reach decision-makers during those specific windows, not run persistent outreach and hope to catch them at the right moment.',
      points: [
        'Curriculum directors held authority only during active planning phases.',
        'Standard outreach consistently arrived after planning windows had already closed.',
        'Inbound leads came from teachers and coordinators without purchasing authority.',
      ],
    },
    approach: [
      {
        title: 'Curriculum Planning Cycle Signal Detection',
        desc: "We mapped the procurement rhythms specific to FabuLingua's target institutions. By monitoring district budget announcements, curriculum committee formations, and academic calendar patterns, we identified the precise windows when purchasing authority was active and decisions were being made.",
      },
      {
        title: 'Curriculum Decision-Maker Authority Identification',
        desc: "We traced authority past department heads and coordinators to the curriculum directors and academic program leads who controlled EdTech purchasing decisions. We verified each contact's role in the procurement process before any introduction was made.",
      },
      {
        title: 'Window-Timed Introduction',
        desc: 'FabuLingua was introduced to qualified curriculum decision-makers at the opening of active planning windows. The introduction was framed around the specific budget cycle the contact was working through, making the timing immediately relevant rather than something to consider in a future period.',
      },
    ],
    outcome: {
      headline: 'Five new clients in 48 days by entering at decision time.',
      body: 'By aligning introductions with active curriculum planning cycles rather than running continuous outreach across the full calendar year, FabuLingua was able to convert decision-makers who had both the authority and the immediate mandate to act. Five new clients were secured within 48 days of the first timed introduction.',
    },
  },

  {
    slug: 'hippocratic-ai',
    company: 'Hippocratic AI',
    market: 'Healthcare Technology',
    tagline: 'Reaching hospital decision-makers at the exact moment of technology readiness.',
    publishedDate: '2026-01-28',
    author: defaultAuthor,
    keyMetrics: [
      { metric: "Revenue Attributed", value: "~$35,000", context: "Achieved within 60 days" },
      { metric: "New Partnerships", value: "2 secured", context: "Healthcare technology decision-maker partnerships" },
      { metric: "Timeline", value: "60 days", context: "From first introduction to attribution" },
    ],
    heroStats: [
      { value: '2', label: 'New Partnerships' },
      { value: '$35K', label: 'Attributed Revenue' },
      { value: '60 Days', label: 'Timeline' },
    ],
    overview:
      'Hippocratic AI is a healthcare technology company building AI solutions designed to help hospitals and healthcare providers make better clinical and operational decisions. Selling into hospital systems is notoriously difficult: the decision-making process involves multiple stakeholders, strict procurement processes, and budget cycles that can span years.',
    challenge: {
      headline: 'Excellent technology, invisible to the right buyers.',
      body: 'Standard inbound and marketing channels produced leads that were slow to mature and difficult to qualify for enterprise healthcare procurement. The challenge was not product fit. It was access. Hospital technology decision-makers were unreachable through conventional outreach during standard operational periods, and the narrow windows where decisions actually moved required precise timing to engage.',
      points: [
        'Hospital technology leaders were difficult to reach through standard inbound and marketing channels.',
        'Marketing-qualified leads required long nurture cycles before reaching an actual decision-maker.',
        'Generic outreach was absorbed by administrative layers before reaching the right contacts.',
      ],
    },
    approach: [
      {
        title: 'Healthcare Technology Readiness Signal Monitoring',
        desc: 'We identified observable triggers indicating a hospital system was in an active phase of evaluating new technology: budget release signals, digital transformation initiative launches, EMR migration timelines, and operational efficiency mandates from hospital leadership.',
      },
      {
        title: 'Hospital Technology Leadership Identification',
        desc: 'We mapped decision authority inside each target hospital system to the specific individuals who controlled technology adoption decisions: CMOs, CIOs, and operational leads with both the authority and the mandate to bring in new AI solutions.',
      },
      {
        title: 'Precision Introduction at Technology Evaluation Windows',
        desc: 'Hippocratic AI was introduced to hospital technology leaders at the exact moment their systems were in an active evaluation phase. The introduction was timed to the beginning of the decision window, not the end when most competitors had already entered the conversation.',
      },
    ],
    outcome: {
      headline: 'Two new partnerships and $35K attributed within 60 days.',
      body: 'Within 60 days, Hippocratic AI secured two new strategic partnerships with hospital systems that were in active evaluation phases for the exact problem their AI platform solved. The total attributed value reached $35K. More significantly, the sales process shifted from slow, uncertain inbound to a structured model where every conversation started at the point of maximum decision readiness.',
    },
  },

  {
    slug: 'helpcare-ai',
    company: 'HelpCare AI',
    market: 'Healthcare AI',
    tagline: 'Building trust-first access to healthcare organizations adopting AI solutions.',
    publishedDate: '2026-02-05',
    author: defaultAuthor,
    keyMetrics: [
      { metric: "Key Clients Secured", value: "3-4 clients", context: "Healthcare AI organisations with verified purchase authority" },
    ],
    heroStats: [
      { value: '3-4', label: 'Key Healthcare Clients Secured' },
    ],
    overview:
      'HelpCare AI delivers AI-driven solutions to the healthcare industry, specializing in patient care optimization, real-time health monitoring, and predictive analytics. The company was in an active growth phase looking to establish credibility and market presence with key healthcare organizations that had the scale to benefit most from their platform.',
    challenge: {
      headline: 'Trust barriers and authority complexity unique to healthcare procurement.',
      body: 'Healthcare organizations require a higher baseline of trust before engaging with AI vendors than most other industries. The procurement structure is complex, with decision authority distributed across clinical leadership, IT, and executive management. Standard vendor outreach rarely reached the right combination of stakeholders simultaneously, and when it did, the trust foundation for a productive conversation had not been established.',
      points: [
        'Healthcare procurement required pre-established trust that standard cold introductions could not provide.',
        'Decision authority was distributed across clinical, technical, and executive stakeholders simultaneously.',
        "HelpCare AI's capabilities needed careful positioning to reach the right audience at the right moment.",
      ],
    },
    approach: [
      {
        title: 'AI Adoption Readiness Identification',
        desc: 'We identified healthcare organizations that were actively investing in operational efficiency and patient care optimization. Observable signals included technology procurement announcements, digital health initiative launches, and leadership changes at organizations with documented interest in AI-driven care models.',
      },
      {
        title: 'Multi-Stakeholder Authority Mapping',
        desc: 'We mapped the specific combination of stakeholders within each target organization who collectively held the authority to adopt AI solutions: clinical leadership, technology officers, and executive sponsors. Introductions were structured to reach this decision coalition, not just a single contact.',
      },
      {
        title: 'Trust-Anchored Controlled Introduction',
        desc: 'Each introduction was made with pre-established credibility context. Decision-makers were introduced to HelpCare AI not as a new vendor but as a solution that had already been evaluated against their specific operational challenges. This framing fundamentally changed the starting point of every conversation.',
      },
    ],
    outcome: {
      headline: 'Three to four key healthcare clients secured through precision access.',
      body: "By approaching healthcare procurement as an access challenge requiring trust infrastructure rather than a volume outreach problem, the engagement secured 3 to 4 key healthcare clients positioned to benefit most from HelpCare AI's capabilities. These relationships established market credibility and opened further referral pathways within the healthcare sector, setting the stage for compounding growth.",
    },
  },

  {
    slug: 'elate-staffing',
    company: 'Elate Staffing',
    market: 'UK Recruitment',
    tagline: 'Reaching UK hiring managers at the exact moment of active recruitment need.',
    publishedDate: '2026-02-12',
    author: defaultAuthor,
    keyMetrics: [
      { metric: "Placements Made", value: "22 placements", context: "Completed within 55 days of engagement" },
      { metric: "Timeline", value: "55 days", context: "From engagement start to 22nd placement" },
    ],
    heroStats: [
      { value: '22', label: 'Placements Made' },
      { value: '55 Days', label: 'Timeline' },
      { value: '50%', label: 'Improvement in Lead Conversion' },
    ],
    overview:
      'Elate Staffing Solutions Ltd. is a UK-based recruitment agency specializing in Industrial, Technical, Engineering, and Commercial sectors. Their target buyers are HR Managers and Hiring Managers who control active recruitment mandates. In a crowded recruitment market, the difference between a placement and a missed opportunity is almost always timing.',
    challenge: {
      headline: 'Arriving late to the conversation every time.',
      body: "Elate Staffing's outreach was reaching the right job titles but at the wrong moment. By the time they contacted a Hiring Manager, the role had already been assigned to another agency or filled internally. The lag between a hiring signal emerging and Elate's outreach landing was the core problem, not the quality of their service.",
      points: [
        'Manual processes created significant delays between a hiring signal and first contact.',
        'Lead qualification was inconsistent, sending the team after contacts without active mandates.',
        'Competitor agencies with faster signal detection were already engaged before Elate reached out.',
      ],
    },
    approach: [
      {
        title: 'Real-Time Hiring Signal Monitoring',
        desc: "We built a continuous monitoring process tracking hiring activity across Elate's target sectors in the UK market. Observable signals including job posting velocity, company headcount changes, and capacity expansion announcements were tracked to identify hiring managers at the earliest possible stage of a recruitment mandate.",
      },
      {
        title: 'Hiring Manager Authority Verification',
        desc: 'We qualified each target contact specifically for direct hiring authority: HR Business Partners and Hiring Managers with active budget and a documented track record of engaging external recruitment agencies. Mid-level contacts without placement authority were systematically excluded.',
      },
      {
        title: 'First-Mover Introduction at Mandate Activation',
        desc: 'Elate was introduced to verified hiring decision-makers within the earliest possible window after a recruitment mandate was identified. This first-mover positioning meant Elate entered as the proactive, timely partner rather than one of many agencies responding to a posted requirement.',
      },
    ],
    outcome: {
      headline: '22 placements in 55 days by entering before the competition.',
      body: 'By addressing the timing gap between hiring signal and first contact, Elate Staffing was able to enter conversations that competitors had not yet reached. The result was 22 placements over 55 days, a 50% improvement in lead conversion compared to their previous process, and a structural reduction in wasted effort. The sales team shifted from reactive follow-up to proactive, timed engagement.',
    },
  },

  {
    slug: 'forplayers',
    company: 'ForPlayers',
    market: 'Esports',
    tagline: 'Entering esports sponsorship conversations during active campaign planning windows.',
    publishedDate: '2026-02-20',
    author: defaultAuthor,
    keyMetrics: [
      { metric: "Revenue Attributed", value: "\u20AC70,000", context: "Secured within three months" },
      { metric: "Timeline", value: "3 months", context: "From first introduction to revenue attribution" },
    ],
    heroStats: [
      { value: '70,000 EUR', label: 'Attributed Revenue' },
      { value: '3 Months', label: 'Timeline' },
    ],
    overview:
      'ForPlayers is a prominent esports organization focused on competitive gaming, sponsorships, and content creation. Sponsorship in esports is a high-value, time-sensitive market where brands allocate campaign budgets during narrow planning cycles. Missing those windows means waiting an entire campaign cycle to re-engage.',
    challenge: {
      headline: 'Sponsorship revenue tied to planning windows that moved without warning.',
      body: 'ForPlayers needed to reach brand marketing and sponsorship decision-makers during the specific periods when campaign budgets were being allocated. Outside of those windows, even the strongest pitch would be deferred. The challenge was identifying which brands were in an active sponsorship planning phase and reaching the right decision-makers before budget commitments were finalized with other partners.',
      points: [
        'Sponsorship budgets were allocated during narrow campaign planning cycles that were hard to predict.',
        'Outreach outside active planning windows was consistently deferred or ignored.',
        'Inconsistent lead generation produced feast-and-famine revenue cycles with no structural fix.',
      ],
    },
    approach: [
      {
        title: 'Campaign Launch Cycle Signal Monitoring',
        desc: "We tracked observable signals indicating brands were entering active campaign planning phases: product launch announcements, gaming industry event calendars, esports season schedules, and brand marketing activity patterns. These signals identified the precise moments when sponsorship decision-makers were in active budget allocation mode.",
      },
      {
        title: 'Brand Decision-Maker Authority Identification',
        desc: "We identified specific marketing and sponsorship executives at target brands who had both the budget authority and the strategic mandate to invest in esports partnerships. Each contact was qualified against evidence of prior esports or gaming industry spend before any introduction was made.",
      },
      {
        title: 'Budget Window Introductions',
        desc: "ForPlayers was introduced to qualified brand executives during active campaign planning phases. The positioning framed ForPlayers as a precision esports partner aligned with the brand's specific campaign objectives, not a generic sponsorship opportunity arriving uninvited.",
      },
    ],
    outcome: {
      headline: '70,000 EUR in new revenue by entering at budget allocation time.',
      body: 'By aligning introductions with active campaign planning cycles rather than running continuous outbound, ForPlayers was able to enter conversations with brands that had both the intent and the budget to commit. The result was 70,000 EUR in attributed revenue within three months, along with a more predictable sponsorship pipeline that reduced the revenue volatility that had previously characterized their business development efforts.',
    },
  },

  {
    slug: 'crawford-thomas',
    company: 'Crawford Thomas',
    market: 'Manufacturing Recruitment',
    tagline: 'Reaching manufacturing clients during acute labor shortage events.',
    publishedDate: '2026-03-01',
    author: defaultAuthor,
    keyMetrics: [
      { metric: "Placements Made", value: "39 placements", context: "Delivered within one quarter" },
      { metric: "Timeline", value: "1 Quarter", context: "Full quarter engagement" },
    ],
    heroStats: [
      { value: '$100K', label: 'Attributed Revenue' },
      { value: '39', label: 'Candidate Placements' },
      { value: '1 Quarter', label: 'Timeline' },
    ],
    overview:
      'Crawford Thomas Recruiting is a nationwide staffing and recruitment firm recognized for its expertise in connecting employers with top talent across manufacturing and related sectors. Their clients range from small manufacturing operations to large industrial employers with significant recurring recruitment needs.',
    challenge: {
      headline: 'Reaching manufacturing clients too late in the hiring cycle.',
      body: "Manufacturing companies engage external recruitment agencies at a specific moment: when internal capacity to fill a role has been exhausted and operational pressure has become acute. Standard outreach based on job postings and company research was consistently arriving after competitors had already been invited to submit candidates. The window between a labor shortage signal and a procurement decision was shorter than the lag in Crawford Thomas's outreach process.",
      points: [
        'Outreach was reaching manufacturing HR contacts after agency decisions had already been made.',
        'PPC campaigns were generating leads without operational urgency at high cost per acquisition.',
        'Sales team engagement with low-quality leads was creating burnout and reducing focus on high-value accounts.',
      ],
    },
    approach: [
      {
        title: 'Labor Shortage and Capacity Pressure Signal Monitoring',
        desc: "We built a continuous signal monitoring process tracking leading indicators of a manufacturing labor shortage event: production capacity announcements, workforce restructuring signals, rapid headcount expansion initiatives, and job market activity patterns in target geographies and sectors. These signals identified manufacturers before operational pressure had become critical.",
      },
      {
        title: 'Operations Management Authority Verification',
        desc: 'We qualified each target contact for direct authority over external agency engagement: Plant Managers, Operations Directors, and HR Business Partners with documented track records of paying placement fees. Procurement contacts and HR generalists without this authority were excluded from the pipeline.',
      },
      {
        title: 'First-Mover Introduction at Shortage Onset',
        desc: 'Crawford Thomas was introduced to target contacts at the earliest stage of a detectable labor shortage signal. This first-mover positioning allowed them to enter as the proactive, prepared partner rather than one of many agencies reacting to a publicly posted requirement.',
      },
    ],
    outcome: {
      headline: '39 placements and $100K attributed by entering before the crisis.',
      body: 'By introducing Crawford Thomas to manufacturing decision-makers at the onset of detectable labor shortage signals rather than after the need had become public, the engagement produced 39 candidate placements within a single quarter and $100K in attributed revenue. The sales team shifted away from PPC-driven reactive follow-up toward a proactive, signal-informed approach that fundamentally changed the quality of every conversation they entered.',
    },
  },

  {
    slug: 'connect-group',
    company: 'Connect Group',
    market: 'AI Talent Recruitment',
    tagline: 'Entering AI talent conversations inside the post-funding hiring window.',
    publishedDate: '2026-03-10',
    author: defaultAuthor,
    keyMetrics: [
      { metric: "Revenue Attributed", value: "~$105,000", context: "AI talent recruitment deals" },
    ],
    heroStats: [
      { value: '$105K', label: 'Attributed Revenue' },
      { value: '1 Quarter', label: 'Timeline' },
    ],
    overview:
      'Connect Group is a recruitment agency specializing in placing top AI talent across industries. AI talent demand is concentrated and time-sensitive: companies that have just raised capital enter a narrow window of high-urgency hiring before internal processes slow the pace of recruitment decisions.',
    challenge: {
      headline: 'Timing and authority misalignment after funding events.',
      body: "The peak window for AI talent placement demand opens in the weeks immediately following a funding event. During this window, technical leadership has both the budget mandate and the operational urgency to act. Connect Group's outreach was arriving after this window had closed, entering conversations where budget had already been allocated to other agencies or internal hiring processes had absorbed the initial demand.",
      points: [
        'Outreach was arriving weeks after the post-funding hiring urgency had peaked.',
        'Decision authority in AI-focused companies was distributed across multiple technical and executive stakeholders.',
        'Generic outreach to HR contacts was failing to reach the technical leadership who controlled AI hiring decisions.',
      ],
    },
    approach: [
      {
        title: 'Funding Event and AI Team Scaling Signal Detection',
        desc: 'We built a monitoring process specifically tracking funding events, AI team expansion announcements, and technical leadership hiring activity. These signals identified companies in the earliest phase of post-funding AI talent acquisition before external agency relationships had been established.',
      },
      {
        title: 'Technical Leadership Authority Mapping',
        desc: 'We mapped decision authority specifically to the contacts who controlled AI hiring: Chief Technology Officers, VPs of Engineering with AI mandates, and technical founders with direct hiring authority. Each contact was qualified against evidence of prior external agency engagement and current hiring velocity.',
      },
      {
        title: 'Introduction Inside the Active Hiring Window',
        desc: 'Connect Group was introduced to qualified technical decision-makers within the active post-funding hiring window. The timing ensured every conversation started with a contact who had both the mandate and the budget to move quickly on AI talent placement.',
      },
    ],
    outcome: {
      headline: '$105K attributed by entering the hiring window at the right moment.',
      body: 'By aligning introductions specifically with the post-funding hiring window rather than running continuous outreach, Connect Group was able to enter conversations with technical decision-makers who had both the urgency and the authority to place AI talent immediately. The result was $105K in attributed revenue within a single quarter, along with a structurally more efficient sales process where the team was spending time on contacts who were genuinely ready to engage.',
    },
  },
];

export const getCaseStudy = (slug: string): CaseStudyData | undefined =>
  caseStudiesData.find((cs) => cs.slug === slug);
