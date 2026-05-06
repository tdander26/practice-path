/* =============================================================
   THE PRACTICE PATH — content data
   Phases, steps, tips, calculators, stack, badges
   ============================================================= */

const PHASES = [
  /* ============================================================
     1. VISION & FOUNDATION
     ============================================================ */
  {
    id: "vision",
    icon: "🎯",
    title: "Vision & Foundation",
    eyebrow: "Phase 01",
    headline: "Begin with the <em>why</em>.",
    lead: "Before square footage, before LLCs, before a single supplement bottle on a shelf — define the practice you actually want to run. The clearer the vision, the simpler every later decision becomes.",
    duration: "1–2 weeks",
    investment: "$0",
    stats: [
      { label: "Time", value: "1–2 weeks" },
      { label: "Investment", value: "$0" },
      { label: "Outcome", value: "Brand DNA" }
    ],
    steps: [
      { id: "v1", title: "Write your one-sentence mission", detail: "What kind of patient walks out of your practice better than anywhere else? Distill it to one sentence. Tape it to your monitor.", xp: 60 },
      { id: "v2", title: "Define your patient avatar", detail: "Demographics, conditions, what they've already tried, what they're afraid of. The more specific, the more your marketing writes itself.", xp: 80 },
      { id: "v3", title: "Pick your 3–5 clinical pillars", detail: "e.g. thyroid, gut/SIBO, hormones, autoimmunity, mood. These will drive your services, ads, and content for years.", xp: 80 },
      { id: "v4", title: "Decide cash-pay vs. insurance", detail: "FM/AK practices are typically cash-pay with superbills issued for patient reimbursement. Decide now — it shapes pricing, fee schedule, and front-desk scripts.", xp: 100 },
      { id: "v5", title: "Choose practice name & verify availability", detail: "Search your Secretary of State business database, USPTO, and check that the .com domain plus social handles are open.", xp: 80 },
      { id: "v6", title: "Sketch your patient promise", detail: "What does every patient experience the moment they walk in? Write it down. This becomes your brand standard.", xp: 60 }
    ],
    tips: [
      { label: "Mindset", body: "Niche tight, market wide. 'I help women 30-55 reverse Hashimoto's' beats 'holistic chiropractor' every time." },
      { label: "Pro move", body: "Read your mission to a non-clinician friend. If they don't get it in one shot, simplify." },
      { label: "Watch out", body: "Don't pick pillars based on what's trendy — pick ones you can talk about for an hour without notes." }
    ],
    resources: [
      { icon: "📓", title: "One-page Practice Charter template", meta: "Mission · Avatar · Pillars · Promise · Numbers" },
      { icon: "🎙️", title: "Listen: 5 FM-practice intro podcasts before you build", meta: "Build pattern recognition cheaply" }
    ]
  },

  /* ============================================================
     2. LEGAL FORMATION
     ============================================================ */
  {
    id: "legal",
    icon: "⚖️",
    title: "Legal Formation",
    eyebrow: "Phase 02",
    headline: "Structure that <em>protects you</em>.",
    lead: "Forming the entity is the unsexy keystone — without it, you can't open a bank account, get insured properly, or take a single payment. Knock it out in a focused week.",
    duration: "1–3 weeks",
    investment: "$300–$1,200",
    stats: [
      { label: "Time", value: "1–3 weeks" },
      { label: "Investment", value: "$300–$1,200" },
      { label: "Outcome", value: "Legal entity, banking" }
    ],
    steps: [
      { id: "l1", title: "File LLC (or PLLC/PC) with your Secretary of State", detail: "Most states require a professional entity (PLLC or PC) for chiropractors. Confirm with your state board. Filing fee: ~$50–$500.", xp: 100 },
      { id: "l2", title: "Get a Federal Tax ID (EIN) from the IRS — save the letter", detail: "Free at <a href='https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number' target='_blank' rel='noopener'>irs.gov</a>. Takes 10 minutes online. Save the confirmation PDF — every bank, lab, and insurer will ask for it.", xp: 80 },
      { id: "l3", title: "Get an NPI for the entity", detail: "Apply at <a href='https://nppes.cms.hhs.gov/login' target='_blank' rel='noopener'>nppes.cms.hhs.gov</a>. You already have an individual NPI; the LLC needs its own (Type 2).", xp: 80 },
      { id: "l4", title: "Attach LLC to liability + malpractice insurance", detail: "Call your carrier — adding the entity is typically no extra cost. Get the certificate emailed to you for landlords and labs.", xp: 80 },
      { id: "l5", title: "Open business checking using the new EIN", detail: "Bring: EIN letter, articles of organization, operating agreement, your driver's license. Get a debit card and checks the same visit.", xp: 80 },
      { id: "l6", title: "Update entity in Jane and Stripe", detail: "Make sure tax ID, legal name, and bank account on file all match. Mismatches cause 1099 nightmares in January.", xp: 60 },
      { id: "l7", title: "Submit new entity to the State Board of Chiropractic", detail: "Most states require entity registration separately from individual licensure. Double check before you see a single patient under it.", xp: 100 },
      { id: "l8", title: "Draft an operating agreement (even as a single-member LLC)", detail: "Banks ask for it, lawyers like to see it, and if you ever add a partner it's a fight you've already prevented. Use a vetted template or attorney.", xp: 60 }
    ],
    tips: [
      { label: "Save money", body: "Use your state's online portal directly. LegalZoom and Incfile add $200–$500 of markup for what amounts to a form." },
      { label: "Pro move", body: "Set up the EIN before the LLC name is locked — IRS will let you correct names; banks won't." },
      { label: "Watch out", body: "Don't commingle. The very first deposit into your business account should be the only money you ever use to pay practice bills." }
    ],
    resources: [
      { icon: "📄", title: "EIN application — IRS direct", meta: "Free · 10 minutes" },
      { icon: "🏥", title: "NPI registry — Type 2 (organization)", meta: "Free · ~24 hr approval" },
      { icon: "📝", title: "Single-member LLC operating agreement template", meta: "Customize before signing" }
    ]
  },

  /* ============================================================
     3. LOCATION & LEASE
     ============================================================ */
  {
    id: "location",
    icon: "📍",
    title: "Location & Lease",
    eyebrow: "Phase 03",
    headline: "Place is <em>practice culture</em>.",
    lead: "FM patients are paying out of pocket — they expect a space that feels like a wellness sanctuary, not a strip-mall dental office. Walk in like a patient before you sign anything.",
    duration: "30–90 days",
    investment: "Lease deposit + first/last",
    stats: [
      { label: "Time", value: "30–90 days" },
      { label: "Cost", value: "$2k–$15k upfront" },
      { label: "Outcome", value: "Signed lease" }
    ],
    steps: [
      { id: "loc1", title: "Decide: lease, sublease, or buy", detail: "First-time owners: lease 3–5 years with options. Subleasing inside an existing wellness clinic can dramatically cut risk year one.", xp: 80 },
      { id: "loc2", title: "Pick a 5-mile target zone", detail: "Look at: median household income, traffic counts, nearby gyms/yoga/cafes (your patient lives near these), parking, signage rights.", xp: 80 },
      { id: "loc3", title: "Scout 5+ spaces; do the patient walk-through test", detail: "Park, walk to door, sit in waiting area, use the bathroom. If anything feels off in 30 seconds, your patients will feel it too.", xp: 100 },
      { id: "loc4", title: "Negotiate the lease — never accept the first draft", detail: "Ask for: 1–2 months free build-out time, a TI (tenant improvement) allowance, a personal-guaranty cap, and an early-termination clause if you hit a defined revenue ceiling.", xp: 120 },
      { id: "loc5", title: "Verify zoning & medical use permit", detail: "Some retail zones disallow medical practices. Confirm in writing with the city before signing. Ask landlord for a zoning compliance letter.", xp: 80 },
      { id: "loc6", title: "Plan the patient flow on paper", detail: "Door → reception → bathroom → consult room → treatment room → checkout. Each transition should feel calm, never crossed paths with another patient.", xp: 80 },
      { id: "loc7", title: "Walk it with a contractor before signing", detail: "Bring your build-out GC. They'll spot HVAC capacity, plumbing routes, and ADA issues that could add $20k overnight.", xp: 100 }
    ],
    tips: [
      { label: "Smart leverage", body: "The cleaner your business plan + financials, the more concessions you'll get. Bring a printed pro forma to the negotiation." },
      { label: "Pro move", body: "End-cap units with a window facing parking = free patient education. Use that glass for vinyl with your three pillars." },
      { label: "Watch out", body: "CAM (common area maintenance) charges can be 30%+ on top of base rent. Always ask for the prior 3 years of CAM history." }
    ],
    resources: [
      { icon: "🗺️", title: "Demographic heat-map — Esri Business Analyst", meta: "Income · Age · Lifestyle" },
      { icon: "📐", title: "Standard lease red-flags checklist (PDF)", meta: "20 clauses to negotiate" },
      { icon: "📋", title: "Zoning verification request template", meta: "Email to city zoning admin" }
    ]
  },

  /* ============================================================
     4. FINANCIAL PLAN
     ============================================================ */
  {
    id: "finance",
    icon: "💰",
    title: "Financial Plan",
    eyebrow: "Phase 04",
    headline: "Numbers that tell the <em>truth</em>.",
    lead: "Most practices fail not from lack of patients but from lack of cash runway. Spend the day getting the math right — then the rest of the build is just execution.",
    duration: "3–7 days",
    investment: "Time, not money",
    stats: [
      { label: "Time", value: "3–7 days" },
      { label: "Cash runway target", value: "6 months" },
      { label: "Outcome", value: "Pro forma + funding plan" }
    ],
    steps: [
      { id: "f1", title: "Build a 24-month pro forma", detail: "Month-by-month revenue, fixed costs, variable costs, and ending cash. Use the calculators in this app as your starting tab.", xp: 120 },
      { id: "f2", title: "Calculate startup capital needed", detail: "Build-out + equipment + 6 months operating expenses + your living expenses. This is the number you raise to. Don't underestimate the last bucket.", xp: 100 },
      { id: "f3", title: "Choose funding path", detail: "Cash, SBA 7(a) loan, HELOC, practice-acquisition lender (Live Oak, Bank of America Practice Solutions), or a phased self-funded launch. Each has different speed/cost trade-offs.", xp: 100 },
      { id: "f4", title: "Lock in your visit fee schedule", detail: "Initial consult, follow-up, AK adjustment, lab review, supplement margin, supplement protocols. Cash-pay rule: don't compete on price — compete on outcome.", xp: 100 },
      { id: "f5", title: "Set break-even number of weekly visits", detail: "Total monthly fixed cost ÷ avg revenue per visit ÷ 4.33 weeks = visits/week to break even. Make this number sacred.", xp: 80 },
      { id: "f6", title: "Set up bookkeeping (QuickBooks or Xero) on day one", detail: "Connect bank, set tax categories, schedule a weekly 30-minute reconciliation block. Future-you will lose hair without this.", xp: 80 },
      { id: "f7", title: "Hire a CPA who knows medical practices", detail: "S-corp election timing, Section 179 equipment depreciation, retirement-plan setup — a generalist will cost you in tax dollars what a good one costs in fees.", xp: 100 }
    ],
    tips: [
      { label: "Rule of thumb", body: "Whatever your build-out estimate is — multiply by 1.4. Whatever your launch revenue forecast is — multiply by 0.6. Now plan from those numbers." },
      { label: "Pro move", body: "Pre-approve an SBA loan even if you don't use it. Banks move at the speed of paperwork, not the speed of opportunity." },
      { label: "Watch out", body: "Cash-pay practices ramp slower than insurance practices in the first 90 days but compound faster after month 6. Plan runway accordingly." }
    ],
    resources: [
      { icon: "📊", title: "24-month pro forma spreadsheet", meta: "Excel · pre-filled assumptions" },
      { icon: "🏦", title: "SBA 7(a) lender comparison", meta: "Live Oak · BoA · First Internet" },
      { icon: "🧾", title: "Cash-pay fee schedule benchmarks", meta: "Initial · F/U · Adjustments · Labs" }
    ]
  },

  /* ============================================================
     5. BUILD-OUT & DESIGN
     ============================================================ */
  {
    id: "buildout",
    icon: "🏗️",
    title: "Build-Out & Design",
    eyebrow: "Phase 05",
    headline: "A space that <em>heals on arrival</em>.",
    lead: "Order matters: rough-in before drywall, paint before flooring, fixtures last. A clean sequence saves weeks and tens of thousands. Use the calculator to map it.",
    duration: "6–14 weeks",
    investment: "$30k–$150k typical",
    stats: [
      { label: "Time", value: "6–14 weeks" },
      { label: "Range", value: "$30k–$150k" },
      { label: "Outcome", value: "Move-in ready" }
    ],
    steps: [
      { id: "b1", title: "Plan + obtain permits", detail: "Electrical, plumbing, mechanical (HVAC), and overall build permits. Most cities require a stamped floor plan. Allow 2–6 weeks lead time.", xp: 100 },
      { id: "b2", title: "HVAC ductwork & vents", detail: "Hire a licensed contractor. Treatment rooms need quiet, even airflow — patients lying down notice every rattle.", xp: 80 },
      { id: "b3", title: "Plumbing rough-in", detail: "Bathroom, sink in each treatment room (highly recommended), supplement-fridge water line. Tie into mains with licensed plumber.", xp: 80 },
      { id: "b4", title: "Electrical rough-in", detail: "Outlets, lighting, switches, GFCI in bathroom and any room with water. Plan for: dimmer switches everywhere, dedicated circuits for any imaging or therapy equipment.", xp: 80 },
      { id: "b5", title: "Insulation (esp. between treatment rooms)", detail: "Sound transmission between rooms is the #1 patient complaint in cheap build-outs. Use Roxul or fiberglass batts on all interior walls.", xp: 60 },
      { id: "b6", title: "Drywall, tape, mud, sand", detail: "Hire this out unless you've done it before — finish quality is visible forever. 2 coats of compound minimum.", xp: 60 },
      { id: "b7", title: "Ceiling: drywall or drop", detail: "Drywall = clean look, harder to access. Drop = utility, easier rewiring. Treatment rooms benefit from acoustic drop tile.", xp: 60 },
      { id: "b8", title: "Paint — primer + 2 coats, light warm tones", detail: "Avoid stark white (clinical, cold) and bold accent walls (dates fast). Off-white + one warm earth tone works for years.", xp: 40 },
      { id: "b9", title: "Flooring — LVP throughout", detail: "Luxury vinyl plank: durable, water-resistant, easy to mop, no carpet allergens. Spend more on the underlayment than the plank.", xp: 60 },
      { id: "b10", title: "Trim, doors, fixtures, FF&E", detail: "MDF trim with miter saw + nail gun. Doors with full sound seal + sweep. Solid-state dimmable LED everywhere.", xp: 80 },
      { id: "b11", title: "Final inspections — electrical, plumbing, HVAC", detail: "Don't move equipment in until you have CO (Certificate of Occupancy). Insurance will not cover claims pre-CO.", xp: 100 },
      { id: "b12", title: "Sensory layer: scent, sound, lighting", detail: "Diffuser at front desk (frankincense or cedar). Spotify ambient playlist at 35–40 dB. 2700K bulbs everywhere — never 4000K. This is the difference between a clinic and a sanctuary.", xp: 80 }
    ],
    tips: [
      { label: "Sequence rule", body: "Top down, dirty before clean: ceiling → walls → trim → floors → fixtures. Doing it backwards is how budgets blow up." },
      { label: "Pro move", body: "Photograph every wall after rough-in but before drywall. Future-you will thank present-you when adding outlets in year 3." },
      { label: "Watch out", body: "Code requires smoke + CO detectors hardwired with battery backup. Do not let anyone skip inspections — it voids insurance." }
    ],
    resources: [
      { icon: "🛠️", title: "Build-out sequence checklist (PDF)", meta: "12 phases · with sign-offs" },
      { icon: "🪑", title: "FF&E budget template", meta: "Furniture · Fixtures · Equipment" },
      { icon: "🎨", title: "Color + material palette — calm clinic", meta: "Hex codes · brand alignment" }
    ]
  },

  /* ============================================================
     6. SOFTWARE STACK
     ============================================================ */
  {
    id: "software",
    icon: "💻",
    title: "Software Stack",
    eyebrow: "Phase 06",
    headline: "Tools that <em>compound time</em>.",
    lead: "Pick the smallest stack that runs the practice — every extra app is a tax on your attention. The seven below cover EHR, scheduling, payments, labs, supplements, video docs, and visibility.",
    duration: "1–2 weeks",
    investment: "$300–$700/mo",
    stats: [
      { label: "Time", value: "1–2 weeks setup" },
      { label: "Monthly", value: "$300–$700" },
      { label: "Outcome", value: "Operational stack" }
    ],
    steps: [
      { id: "sw1", title: "Set up Jane App — EHR + scheduling + billing", detail: "Configure: clinic profile, treatment types, insurance/superbill templates, intake forms, online booking, payment processor (Jane Payments or Stripe).", xp: 120 },
      { id: "sw2", title: "Configure Calendly for prospect bookings", detail: "Separate event types per provider, buffer time, advance-notice rules, time zone display. Capture: name, phone, chief complaint, referral source. Embed on website.", xp: 80 },
      { id: "sw3", title: "Set up text + 24-hour email reminders", detail: "Reduce no-shows by 60%+. Configure inside Jane and Calendly. Customize the confirmation page for Google Ads conversion tracking.", xp: 80 },
      { id: "sw4", title: "Stripe — connect to Jane and bank", detail: "Verify business, link bank, set descriptor (patients see this on credit-card statements — make it match your practice name exactly).", xp: 60 },
      { id: "sw5", title: "Evexia — lab ordering portal", detail: "Account setup, panel favorites (CBC, CMP, full thyroid, hs-CRP, fasting insulin, vitamin D, iron panel, MTHFR if relevant). Save your top 5 panels as templates.", xp: 80 },
      { id: "sw6", title: "Fullscript — supplement dispensary", detail: "Practitioner account, set dispensary margin (15–25% typical), build favorite protocols by condition. Link from Jane chart notes.", xp: 80 },
      { id: "sw7", title: "Loom — internal training videos", detail: "Record every SOP once. Onboarding new staff goes from a week to an afternoon. Folder by topic: phone, intake, billing, supplements.", xp: 60 },
      { id: "sw8", title: "Google Workspace + Drive structure", detail: "Folders: 01-Patients, 02-Operations, 03-Marketing, 04-Finance, 05-Training. Same structure forever — searchability beats cleverness.", xp: 60 },
      { id: "sw9", title: "Define your superbill template in Jane", detail: "Pre-load common dx codes (R53.83, K59.00, E03.9, etc.) and CPT codes (99203, 99213, 98940) so superbill generation is one click.", xp: 80 }
    ],
    tips: [
      { label: "Time saver", body: "Jane's 'copy previous note' feature saves 5+ minutes per follow-up. Train every provider to use it within their first week." },
      { label: "Pro move", body: "Make Loom your default response to staff questions. 'Did you watch the loom?' becomes culture — it documents knowledge instead of repeating it." },
      { label: "Watch out", body: "Don't run multiple Google accounts in the same Chrome profile. Logged-in/out confusion is real and expensive." }
    ],
    resources: [
      { icon: "🌿", title: "Jane App — EHR + scheduling + billing", meta: "$74–$129/mo · cash-pay friendly" },
      { icon: "📅", title: "Calendly — public booking funnel", meta: "$10–$16/mo · embeds anywhere" },
      { icon: "🧪", title: "Evexia — full lab marketplace", meta: "Free practitioner account" },
      { icon: "💊", title: "Fullscript — supplement dispensary", meta: "Free · margin retained on each order" },
      { icon: "🎥", title: "Loom — async training video", meta: "$15/mo per creator" }
    ]
  },

  /* ============================================================
     7. BRAND & WEBSITE
     ============================================================ */
  {
    id: "brand",
    icon: "🌐",
    title: "Brand & Website",
    eyebrow: "Phase 07",
    headline: "Patients meet you <em>online first</em>.",
    lead: "70% of new patients have read your homepage before they ever pick up the phone. Make the first impression unmistakable, then make booking the only action they can take.",
    duration: "3–6 weeks",
    investment: "$1,500–$8,000",
    stats: [
      { label: "Time", value: "3–6 weeks" },
      { label: "Range", value: "$1.5k–$8k" },
      { label: "Outcome", value: "Live, converting site" }
    ],
    steps: [
      { id: "br1", title: "Lock domain, email, social handles", detail: "Buy .com (always). Set up DNS, MX records, branded email (you@yourpractice.com). Reserve Instagram, Facebook, YouTube even if you won't use yet.", xp: 60 },
      { id: "br2", title: "Logo + brand kit", detail: "1 wordmark, 1 mark, 2 fonts, 5-color palette. Hire a designer ($500–$2k) — DIY logos cost more in long-run rebrand fees than what you save now.", xp: 80 },
      { id: "br3", title: "Choose website platform", detail: "WordPress (recommended): customizable, fast, owned by you. Squarespace/Showit: faster to launch, less flexible. Avoid all-in-one health platforms — slow and expensive.", xp: 60 },
      { id: "br4", title: "Build the homepage", detail: "Above-fold: pillar promise + photo + book button. Below: your three pillars, social proof (reviews), about, and a closing CTA. Every section should drive toward booking.", xp: 100 },
      { id: "br5", title: "Build a landing page per pillar", detail: "Thyroid page, gut page, hormones page. Each is a standalone funnel for paid ads. Bolded bullets, simple visuals, one CTA — 'resemble a children's book' (in the best way).", xp: 100 },
      { id: "br6", title: "Embed booking — Calendly on every page", detail: "Floating button bottom-right, inline embed at end of each post. Reduce friction to one click from anywhere on the site.", xp: 60 },
      { id: "br7", title: "Add 10+ Google reviews to homepage", detail: "Use a widget like SociableKit or Trustpilot. Real photos > stock photos. Real names with first-letter-last-name privacy.", xp: 80 },
      { id: "br8", title: "Write the 'About' page like a story", detail: "Your origin story: what frustrated you about conventional care, the moment you found FM/AK, who you exist to help. People hire stories, not credentials.", xp: 80 },
      { id: "br9", title: "Set up Google Analytics + Search Console", detail: "Day-one tracking. Future paid-ads optimization is impossible without baseline organic data.", xp: 60 }
    ],
    tips: [
      { label: "Conversion rule", body: "If a visitor can't book in 3 clicks from any page, your site is broken. Test it on your phone, on data, in bright sun." },
      { label: "Pro move", body: "Record 30-second intro videos for each pillar page. Patients book 2-3x more after seeing your face talk for half a minute." },
      { label: "Watch out", body: "Don't write for other doctors. Write for your patient avatar — at the reading level of a high-schooler. Clarity converts." }
    ],
    resources: [
      { icon: "📛", title: "Brand kit checklist", meta: "Logo · fonts · palette · voice" },
      { icon: "🖥️", title: "Homepage wireframe template", meta: "8 sections · proven flow" },
      { icon: "📈", title: "Google Analytics + Search Console setup", meta: "Free · 30-min install" }
    ]
  },

  /* ============================================================
     8. MARKETING & VISIBILITY
     ============================================================ */
  {
    id: "marketing",
    icon: "📣",
    title: "Marketing & Visibility",
    eyebrow: "Phase 08",
    headline: "Be findable. Be <em>memorable</em>.",
    lead: "Two engines: a paid one that turns dollars into appointments today, and an organic one that compounds for a decade. Build both. Skip neither.",
    duration: "Ongoing",
    investment: "$500–$5k/mo",
    stats: [
      { label: "Time", value: "Ongoing" },
      { label: "Monthly", value: "$500–$5k" },
      { label: "Outcome", value: "Predictable patient flow" }
    ],
    steps: [
      { id: "m1", title: "Claim & optimize Google Business Profile", detail: "Photos (real, not stock), service list, Q&A, weekly posts, review response. This is the single highest-ROI marketing asset you'll ever own.", xp: 100 },
      { id: "m2", title: "Build NAP citations everywhere (the 'billboards')", detail: "Top: Facebook, Instagram, Yelp, Google, Apple Maps, HealthGrades, Bing. Plus 50+ smaller directories. Use Local Bright or BrightLocal to manage. Name format must be identical: 'Your Name, DC – Functional Medicine and Applied Kinesiology'.", xp: 80 },
      { id: "m3", title: "Set up Google Ads — campaign #1 (general)", detail: "Headlines example: 'MN Functional Medicine Doctor', 'Drug Free Natural Solutions', 'Hormones, Thyroid, Gut, Mood'. Description: 'Free 20-minute phone consultations to see if we're a good fit.' Conversion: appointment booked.", xp: 120 },
      { id: "m4", title: "Set up Google Ads — campaign #2 (condition-specific)", detail: "One campaign per pillar, each pointed at its dedicated landing page. Example keywords: SIBO Treatment, Holistic Doctor, Natural Thyroid Doctor, Lyme Treatment, Natural ADD Treatment.", xp: 100 },
      { id: "m5", title: "Build a 90-day content calendar", detail: "1 long-form post/week (blog), 3 short-form (Instagram/TikTok), 1 email. Topics pulled from your pillars × 'most-asked patient questions.'", xp: 80 },
      { id: "m6", title: "Collect 50+ Google reviews in year one", detail: "Automated review request from Jane after every visit. Personal text from doctor for the 5-star delights. Respond to every review (good and bad) within 48 hours.", xp: 100 },
      { id: "m7", title: "Set up email capture + welcome sequence", detail: "Lead magnet on every page (e.g. 'Free thyroid symptom checklist'). 5-email welcome sequence with a clear 'book now' CTA in email 5.", xp: 80 },
      { id: "m8", title: "Consider billboard / radio (later, with cash)", detail: "Once you have 6+ months of profitable Google Ads, broadcast media starts paying. Until then, it's a vanity expense.", xp: 60 },
      { id: "m9", title: "Quarterly community talk or workshop", detail: "Free 60-minute talk at a yoga studio, gym, or library. 1 talk = 5–15 new patients on average. Cheaper than ads, more memorable.", xp: 80 }
    ],
    tips: [
      { label: "Test rule", body: "Run every Google Ads campaign for 30 days minimum before judging. Algorithm needs at least 100 conversions to learn." },
      { label: "Pro move", body: "Photograph every 5-star reviewer (with permission). Post their photo + quote weekly. Social proof compounds." },
      { label: "Watch out", body: "Don't outsource your social to a generic agency. 'Holistic doctor smiling at apple' makes patients run." }
    ],
    resources: [
      { icon: "🎯", title: "Google Ads campaign templates", meta: "Headlines · keywords · ad groups" },
      { icon: "📍", title: "NAP citation checklist (50+ directories)", meta: "Top tier · Mid tier · Long tail" },
      { icon: "✉️", title: "5-email welcome sequence template", meta: "Lead magnet → consult booking" }
    ]
  },

  /* ============================================================
     9. PATIENT EXPERIENCE
     ============================================================ */
  {
    id: "experience",
    icon: "🤝",
    title: "Patient Experience",
    eyebrow: "Phase 09",
    headline: "Every detail is a <em>vote of trust</em>.",
    lead: "FM patients are sophisticated consumers. They've been dismissed before. The phone, the intake, the waiting room, the follow-up text — every touchpoint either earns trust or refunds it.",
    duration: "Always evolving",
    investment: "Time + attention",
    stats: [
      { label: "Time", value: "Build then iterate" },
      { label: "Cost", value: "Mostly $0" },
      { label: "Outcome", value: "Referral engine" }
    ],
    steps: [
      { id: "px1", title: "Write the phone script — the front door", detail: "Greeting: 'Hi! This is [name] at [practice], how can I help you?' Default: free 15-minute consult. Insurance: 'We don't take insurance — we issue a superbill that may be partially reimbursed, but no guarantees.' HSA/FSA: yes.", xp: 100 },
      { id: "px2", title: "Build new-patient intake forms in Jane", detail: "Demographics, chief complaint, full medical history, medications, supplements, family history, lifestyle (sleep, stress, exercise, diet), prior providers tried. Send via Jane's online form 48 hours before first visit.", xp: 120 },
      { id: "px3", title: "Design the first-visit ritual", detail: "Greeting → tea or water offered → quiet 2-minute wait in consult room → enter with patient's chart already reviewed. Never make them repeat their story.", xp: 100 },
      { id: "px4", title: "Define your AK + FM exam protocol", detail: "Standard sequence: posture → palpation → muscle test by region → organ challenge → nutritional/supplement challenge → recommendation. Document the same way every time so patterns emerge across patients.", xp: 100 },
      { id: "px5", title: "Build the report-of-findings (ROF) deck", detail: "Visual, simple, ≤10 slides. What we found → what it means → the plan → expected timeline → what success looks like → cost. End with 'any questions?' before pulling out the agreement.", xp: 100 },
      { id: "px6", title: "Set up superbill SOP (Jane)", detail: "Verify hourly rate, remove discounts but record total, add dx + CPT codes, generate, email to patient. For follow-ups, copy previous superbill, update changes, resend.", xp: 80 },
      { id: "px7", title: "Build a follow-up cadence", detail: "24-hour text after first visit ('how are you feeling?'), 7-day check-in, 21-day re-eval. Personal, not automated when possible — texts from the doctor's number convert to long-term care.", xp: 80 },
      { id: "px8", title: "Patient handout library", detail: "10–20 PDFs in a Drive folder: Applied Kinesiology overview, supplement instructions, autoimmune diet, gut healing protocol, sleep hygiene, etc. Email after relevant visits.", xp: 80 },
      { id: "px9", title: "Decide your refund / cancellation policy", detail: "24-hour cancellation rule with $X fee. Refund policy in writing. Patients respect clarity — they resent surprise charges.", xp: 60 }
    ],
    tips: [
      { label: "Trust builder", body: "When a patient brings new lab results, sit with them and read them line-by-line. Your time is the most valuable thing you'll ever give." },
      { label: "Pro move", body: "Send a hand-written thank-you card after the first visit for the first 100 patients. They never forget. They will refer." },
      { label: "Watch out", body: "Never argue with a patient about a charge in front of others. Apologize, take it offline ('I'll talk to the doctor'), then resolve the same day." }
    ],
    resources: [
      { icon: "📞", title: "Phone script (greeting + 8 FAQs)", meta: "Insurance · HSA · ASAP · Bloodwork" },
      { icon: "📋", title: "New-patient intake form (Jane import)", meta: "Demographic · history · lifestyle" },
      { icon: "🧾", title: "Superbill SOP — step by step", meta: "8 steps · Loom walkthrough" },
      { icon: "💌", title: "Follow-up text templates", meta: "24-hr · 7-day · 21-day" }
    ]
  },

  /* ============================================================
     10. CLINICAL FOUNDATIONS
     ============================================================ */
  {
    id: "clinical",
    icon: "🧬",
    title: "Clinical Foundations",
    eyebrow: "Phase 10",
    headline: "Outcomes are your <em>only</em> marketing.",
    lead: "The practice grows in proportion to your clinical excellence. The two pillars below — interpreting blood work in functional ranges, and disciplined AK muscle testing — are the daily craft.",
    duration: "Lifelong",
    investment: "Continuing ed",
    stats: [
      { label: "Time", value: "Lifelong" },
      { label: "Investment", value: "$2k–$10k/yr CE" },
      { label: "Outcome", value: "Reputation" }
    ],
    steps: [
      { id: "cl1", title: "Master the functional vs. standard lab range", detail: "Functional medicine uses optimal (functional) ranges that are narrower than standard. A TSH of 3.2 is 'normal' but functionally hypothyroid. Build your own annotated lab-range card.", xp: 100 },
      { id: "cl2", title: "Build your top-5 standing lab panels in Evexia", detail: "1) Comprehensive metabolic + CBC + thyroid full + iron + vitamin D + hs-CRP + fasting insulin. 2) GI-MAP. 3) DUTCH hormone. 4) MTHFR + methylation. 5) Food sensitivity (selectively).", xp: 100 },
      { id: "cl3", title: "AK muscle testing — refine the fundamentals", detail: "Test in the muscle's plane of function. Apply gentle, sustained 2–3 second pressure. Strong = locks. Weak = gives way. Bilateral comparison. The muscle is an indicator — not necessarily the problem.", xp: 120 },
      { id: "cl4", title: "Document your foundational AK sequence", detail: "Posture → cranial → spinal segmental → cross-crawl → organ challenges (TS line, Bennett, Chapman points) → nutritional challenge. Same sequence every time builds pattern recognition.", xp: 100 },
      { id: "cl5", title: "Build your nutritional challenge protocol", detail: "Patient holds the suspect supplement (or food) → retest the previously weak indicator muscle → if it strengthens, the supplement is indicated. Document brand + dose for protocol consistency.", xp: 100 },
      { id: "cl6", title: "Develop pillar protocols — gut, thyroid, hormones, autoimmune, mood", detail: "Each protocol: (1) testing panel, (2) phase 1 supplement stack, (3) lifestyle prescription, (4) re-test timeline. Saved as templates in Jane and Fullscript.", xp: 120 },
      { id: "cl7", title: "Establish red-flag referral protocol", detail: "Define hard 'refer out immediately' criteria: chest pain, suspected cancer marker, severe psych, unexplained weight loss > 10 lbs in 30 days, etc. List with names + phone numbers of referral docs.", xp: 80 },
      { id: "cl8", title: "Schedule continuing education", detail: "1 major seminar/yr (ICAK, Kalish, IFM, etc.) + monthly journal-club self-study. Block it on the calendar like a patient — it's an obligation to your future patients.", xp: 80 }
    ],
    tips: [
      { label: "Excellence rule", body: "Your worst case from this year is your best teacher next year. Keep a private 'cases I missed' journal. Re-read it every January." },
      { label: "Pro move", body: "Photograph every interesting lab pattern (de-identified) into a teaching folder. After 200 patients you have a personal textbook." },
      { label: "Watch out", body: "Don't chase every new test on the market. Master 5 panels deeply before adding a sixth." }
    ],
    resources: [
      { icon: "🩸", title: "Functional lab range reference card", meta: "Optimal ranges · 30+ markers" },
      { icon: "💪", title: "AK manual muscle test atlas", meta: "By region · plane of function" },
      { icon: "📚", title: "Pillar protocol templates", meta: "Gut · Thyroid · Hormones · Mood · Autoimmune" }
    ]
  },

  /* ============================================================
     11. TEAM & GROWTH
     ============================================================ */
  {
    id: "team",
    icon: "🚀",
    title: "Team & Growth",
    eyebrow: "Phase 11",
    headline: "Build the practice that <em>outlives you</em>.",
    lead: "Year 1 is survival. Year 2 is rhythm. Year 3+ is leverage. Hire your first team member when you're 70% sure — by 100% sure, you've already lost months of growth.",
    duration: "Year 2 onward",
    investment: "Salary scaling",
    stats: [
      { label: "Time", value: "Year 2+" },
      { label: "First hire", value: "$30k–$55k/yr" },
      { label: "Outcome", value: "Capacity to scale" }
    ],
    steps: [
      { id: "t1", title: "Hire #1: front-desk / patient experience coordinator", detail: "Personality > experience. Looks people in the eye, smiles in their voice on the phone, follows checklists obsessively. Pay above market — this person is your brand's voice.", xp: 100 },
      { id: "t2", title: "Document every SOP into a wiki (Notion or Google Site)", detail: "Phone, intake, superbill, supplement orders, lab calls (e.g. Principal Labs callback), refunds, opening/closing. Each SOP gets a Loom video + written checklist.", xp: 120 },
      { id: "t3", title: "Build a phone call-on-labs SOP", detail: "Example — Principal Labs: identify yourself (Doctor name + NPI), give patient name, request preliminary fax. Save lab phone + fax in a shared sheet.", xp: 60 },
      { id: "t4", title: "Run a weekly 30-minute team huddle", detail: "Numbers (visits, revenue, reviews), patient wins, friction points, one experiment to run that week. Same time every week. End on time.", xp: 80 },
      { id: "t5", title: "Hire #2: associate doctor (when calendar > 80% full)", detail: "Use a structured interview path: open to FM/AK, willing to commute to your area, no history of practicing without license, fit with patient promise. Trial day in clinic before offer.", xp: 100 },
      { id: "t6", title: "Build incoming-doctor training path", detail: "Weeks 1–2: software (Jane, Evexia, Loom) + communication (email, phone, fax). Weeks 3–6: FM blood work + concepts. Weeks 7–12: AK fundamentals + organ challenges + nutritional challenges. Weekly Loom debriefs.", xp: 120 },
      { id: "t7", title: "Set quarterly KPIs", detail: "New patients/month, retention rate, avg revenue per patient, supplement attach rate, review velocity, no-show rate. Review every Friday. Adjust monthly.", xp: 80 },
      { id: "t8", title: "Add a second location — only after retention > 70%", detail: "Not before. Adding capacity to a leaky bucket multiplies the leak. Once retention is rock-solid, location #2 becomes a multiplier instead of a distraction.", xp: 100 },
      { id: "t9", title: "Build the exit you'd want today", detail: "Even if you'll never sell — running the practice as if you'll sell in 5 years forces operational excellence. Clean books, documented SOPs, named successor.", xp: 80 }
    ],
    tips: [
      { label: "Hiring rule", body: "Hire slow, fire fast. The cost of a wrong hire in a small practice = 6 months of progress." },
      { label: "Pro move", body: "Pay your team enough that they don't think about money. Then expect excellence in return — and reward it visibly." },
      { label: "Watch out", body: "The owner who can't take a 2-week vacation has a job, not a practice. Build to your absence from day one." }
    ],
    resources: [
      { icon: "👥", title: "Front-desk role description + interview script", meta: "5 questions that reveal fit" },
      { icon: "📘", title: "SOP wiki structure (Notion template)", meta: "Onboarding · Design · Training · Reference" },
      { icon: "📊", title: "Practice KPI dashboard template", meta: "Weekly · Monthly · Quarterly views" }
    ]
  }
];

/* ============================================================
   CALCULATORS
   ============================================================ */
const CALCULATORS = [
  {
    id: "startup",
    icon: "🚀",
    title: "Startup Capital",
    sub: "What it really takes to open the doors.",
    inputs: [
      { id: "buildout",  label: "Build-out (TI minus landlord allowance)", default: 60000, step: 1000, type: "number" },
      { id: "equipment", label: "Equipment + furniture (FF&E)",            default: 25000, step: 500,  type: "number" },
      { id: "tech",      label: "Technology + setup (one-time)",           default: 4000,  step: 100,  type: "number" },
      { id: "branding",  label: "Brand + website",                          default: 6000,  step: 250,  type: "number" },
      { id: "deposit",   label: "Lease deposit + first/last",              default: 8000,  step: 500,  type: "number" },
      { id: "license",   label: "Legal + licensing + insurance (year 1)",  default: 3500,  step: 100,  type: "number" },
      { id: "monthlyOp", label: "Monthly operating expense",                default: 14000, step: 250,  type: "number" },
      { id: "runway",    label: "Operating runway (months)",                default: 6,     step: 1,    type: "number", min: 1, max: 24 },
      { id: "personal",  label: "Personal living runway / month",           default: 6000,  step: 250,  type: "number" }
    ],
    compute: (v) => {
      const ops = v.monthlyOp * v.runway;
      const personal = v.personal * v.runway;
      const oneTime = v.buildout + v.equipment + v.tech + v.branding + v.deposit + v.license;
      const total = oneTime + ops + personal;
      return [
        { label: "One-time costs",   value: oneTime,  type: "neutral" },
        { label: `Operating × ${v.runway} mo`, value: ops, type: "warn" },
        { label: `Personal × ${v.runway} mo`,  value: personal, type: "warn" },
        { label: "Total capital",    value: total,    type: "danger" }
      ];
    },
    note: "Rule of thumb: whatever this number says, raise 1.2× it. Surprises always show up."
  },
  {
    id: "buildout",
    icon: "🏗️",
    title: "Build-Out Estimator",
    sub: "Order matters. Numbers more so.",
    inputs: [
      { id: "sqft",       label: "Square footage",                 default: 1400, step: 50, type: "number" },
      { id: "psf",        label: "Cost per sq ft (mid-market: $80–$140)", default: 110, step: 5, type: "number" },
      { id: "rooms",      label: "Treatment rooms",                default: 3, step: 1, type: "number", min: 1, max: 12 },
      { id: "perRoom",    label: "Per-room equipment (table, lights, etc.)", default: 4500, step: 250, type: "number" },
      { id: "tiAllowance",label: "Landlord TI allowance ($/sqft)", default: 25,   step: 5,  type: "number" }
    ],
    compute: (v) => {
      const construction = v.sqft * v.psf;
      const allowance = v.sqft * v.tiAllowance;
      const equipment = v.rooms * v.perRoom;
      const yourCost = Math.max(0, construction - allowance) + equipment;
      return [
        { label: "Total construction", value: construction, type: "neutral" },
        { label: "Landlord allowance", value: allowance,    type: "neutral" },
        { label: "Equipment",          value: equipment,    type: "warn" },
        { label: "Your out-of-pocket", value: yourCost,     type: "danger" }
      ];
    },
    note: "Multiply your final number by 1.4. Permits, change orders, and surprises always cost what you didn't budget."
  },
  {
    id: "revenue",
    icon: "📈",
    title: "Revenue Projection",
    sub: "From visits per week to annual revenue.",
    inputs: [
      { id: "visits",   label: "Visits per week",            default: 60,  step: 1,  type: "number" },
      { id: "avg",      label: "Average revenue per visit",   default: 175, step: 5,  type: "number" },
      { id: "supp",     label: "Avg supplement revenue per visit", default: 45, step: 5, type: "number" },
      { id: "labs",     label: "Avg lab revenue per visit",   default: 22,  step: 1,  type: "number" },
      { id: "weeks",    label: "Working weeks per year",      default: 48,  step: 1,  type: "number", min: 30, max: 52 }
    ],
    compute: (v) => {
      const perVisit = v.avg + v.supp + v.labs;
      const weekly = v.visits * perVisit;
      const monthly = weekly * 4.33;
      const annual = weekly * v.weeks;
      return [
        { label: "Per visit",  value: perVisit, type: "neutral" },
        { label: "Weekly",     value: weekly,   type: "neutral" },
        { label: "Monthly",    value: monthly,  type: "warn" },
        { label: "Annual",     value: annual,   type: "neutral" }
      ];
    },
    note: "Mature FM/AK practices average $250–$400/visit blended (clinical + supplements + labs). Year 1 typically 50–60% of mature."
  },
  {
    id: "breakeven",
    icon: "⚖️",
    title: "Break-Even Visits",
    sub: "The minimum number that keeps lights on.",
    inputs: [
      { id: "rent",    label: "Rent / month",                 default: 4200, step: 100, type: "number" },
      { id: "salary",  label: "Team salary / month",          default: 4800, step: 100, type: "number" },
      { id: "tech",    label: "Software / month",             default: 480,  step: 10,  type: "number" },
      { id: "ads",     label: "Marketing / month",            default: 2500, step: 100, type: "number" },
      { id: "other",   label: "Other fixed / month (utilities, supplies, insurance)", default: 1800, step: 50, type: "number" },
      { id: "owner",   label: "Owner draw / month",           default: 8000, step: 250, type: "number" },
      { id: "perVisit",label: "Avg revenue per visit",         default: 200, step: 5,    type: "number" }
    ],
    compute: (v) => {
      const fixed = v.rent + v.salary + v.tech + v.ads + v.other + v.owner;
      const monthly = fixed / v.perVisit;
      const weekly = monthly / 4.33;
      const daily  = weekly / 5;
      return [
        { label: "Monthly fixed", value: fixed,   type: "danger" },
        { label: "Visits / month", value: monthly, type: "warn", noCurrency: true, decimals: 0 },
        { label: "Visits / week",  value: weekly,  type: "warn", noCurrency: true, decimals: 1 },
        { label: "Visits / day",   value: daily,   type: "neutral", noCurrency: true, decimals: 1 }
      ];
    },
    note: "When this number feels reachable on a normal week, you're stable. When it doubles in your head, you're growing."
  },
  {
    id: "marketing",
    icon: "🎯",
    title: "Marketing ROI",
    sub: "Cost per acquisition vs. lifetime value.",
    inputs: [
      { id: "spend",    label: "Monthly ad spend",             default: 2500, step: 100, type: "number" },
      { id: "cpc",      label: "Avg cost per click",           default: 4.5,  step: 0.25, type: "number" },
      { id: "ctrToBook",label: "% of clicks that book",        default: 6,    step: 1,    type: "number", min: 0, max: 100 },
      { id: "showRate", label: "% of bookings that show",      default: 75,   step: 1,    type: "number", min: 0, max: 100 },
      { id: "convert",  label: "% of shows that become patients",default: 60, step: 1,    type: "number", min: 0, max: 100 },
      { id: "ltv",      label: "Lifetime value per patient",   default: 2400, step: 50,   type: "number" }
    ],
    compute: (v) => {
      const clicks = v.spend / v.cpc;
      const bookings = clicks * (v.ctrToBook / 100);
      const shows = bookings * (v.showRate / 100);
      const patients = shows * (v.convert / 100);
      const cpa = patients > 0 ? v.spend / patients : 0;
      const revenue = patients * v.ltv;
      const roi = v.spend > 0 ? ((revenue - v.spend) / v.spend) * 100 : 0;
      return [
        { label: "New patients / mo", value: patients, type: "warn", noCurrency: true, decimals: 1 },
        { label: "Cost / patient",    value: cpa,      type: "warn" },
        { label: "Revenue generated", value: revenue,  type: "neutral" },
        { label: "ROI",               value: roi,      type: "neutral", noCurrency: true, suffix: "%", decimals: 0 }
      ];
    },
    note: "A healthy CPA in functional medicine is $200–$500 with $2,000+ LTV. Scale spend only when CPA is stable across 60+ days."
  },
  {
    id: "pricing",
    icon: "💎",
    title: "Visit Pricing Builder",
    sub: "Anchor your fee schedule in the math.",
    inputs: [
      { id: "targetIncome", label: "Target owner income / year", default: 220000, step: 5000, type: "number" },
      { id: "overhead",     label: "Annual overhead",            default: 220000, step: 5000, type: "number" },
      { id: "weeks",        label: "Working weeks / year",       default: 46,     step: 1,    type: "number", min: 30, max: 52 },
      { id: "visitsWk",     label: "Patient visits / week",      default: 60,     step: 1,    type: "number" }
    ],
    compute: (v) => {
      const totalNeeded = v.targetIncome + v.overhead;
      const totalVisits = v.weeks * v.visitsWk;
      const perVisit = totalVisits > 0 ? totalNeeded / totalVisits : 0;
      const initialFee = perVisit * 1.8;
      const followUpFee = perVisit * 0.85;
      return [
        { label: "Annual revenue needed", value: totalNeeded, type: "danger" },
        { label: "Avg per visit",         value: perVisit,    type: "warn" },
        { label: "Suggested initial",     value: initialFee,  type: "neutral" },
        { label: "Suggested follow-up",   value: followUpFee, type: "neutral" }
      ];
    },
    note: "Round suggested prices up to nearest $5. Round numbers feel cleaner than odd ones. $325 > $322."
  }
];

/* ============================================================
   STACK CARDS
   ============================================================ */
const STACK = [
  { name: "Jane App",       category: "EHR + Scheduling + Billing", grad: "linear-gradient(135deg, #34d399, #06b6d4)", desc: "All-in-one practice management built for cash-pay clinics. Scheduling, charting, payments, intake forms, superbills.", cost: "$74–$129/mo" },
  { name: "Calendly",       category: "Public Booking Funnel",      grad: "linear-gradient(135deg, #6366f1, #06b6d4)", desc: "Embed booking on every page. Capture phone, chief complaint, and referral source on the way in.", cost: "$10–$16/mo" },
  { name: "Stripe",         category: "Payment Processing",         grad: "linear-gradient(135deg, #a78bfa, #6366f1)", desc: "Industry-standard processor. Connect to Jane. Lower rates than most merchant services for cash-pay practices.", cost: "2.9% + 30¢" },
  { name: "Evexia",         category: "Lab Ordering Marketplace",   grad: "linear-gradient(135deg, #f472b6, #fbbf24)", desc: "Single portal for 20+ specialty labs. Save panels as templates. Patients pay direct.", cost: "Free" },
  { name: "Fullscript",     category: "Supplement Dispensary",      grad: "linear-gradient(135deg, #fbbf24, #f472b6)", desc: "Practitioner-grade brands, your margin retained. Build favorite protocols and link from chart notes.", cost: "Free + margin" },
  { name: "Loom",           category: "Video SOPs + Training",      grad: "linear-gradient(135deg, #ef4444, #f472b6)", desc: "Record every SOP once, train every new hire forever. The practice manager you don't have to hire.", cost: "$15/mo" },
  { name: "WordPress",      category: "Website Platform",           grad: "linear-gradient(135deg, #06b6d4, #3b82f6)", desc: "Owned, customizable, fast. Best long-term economics. Pair with Elementor or Bricks for design.", cost: "$10–$30/mo hosting" },
  { name: "Google Workspace",category: "Email + Drive + Docs",      grad: "linear-gradient(135deg, #34d399, #fbbf24)", desc: "Branded email, calendars, document storage. Foundation for every other workflow.", cost: "$6/user/mo" },
  { name: "Google Ads + Analytics", category: "Paid Acquisition + Tracking", grad: "linear-gradient(135deg, #fbbf24, #ef4444)", desc: "Search ads with conversion tracking via Jane. Run pillar-specific campaigns at scale.", cost: "Variable" },
  { name: "QuickBooks Online", category: "Bookkeeping",            grad: "linear-gradient(135deg, #34d399, #6366f1)", desc: "Connect bank, categorize weekly, hand to your CPA monthly. The single biggest tax-savings tool you'll use.", cost: "$30–$90/mo" },
  { name: "BrightLocal / Local Bright", category: "Citation Management", grad: "linear-gradient(135deg, #a78bfa, #34d399)", desc: "Push your NAP citations across 50+ directories with one click. Audit consistency monthly.", cost: "$30–$80/mo" },
  { name: "Notion",         category: "SOP Wiki + Knowledge Base",  grad: "linear-gradient(135deg, #fafafa, #6366f1)", desc: "Document every protocol, training path, and patient handout. Searchable forever.", cost: "Free–$10/mo" }
];

/* ============================================================
   BADGES
   ============================================================ */
const BADGES = [
  { id: "founder",      name: "The Founder",        icon: "🌱", desc: "Completed Vision & Foundation. The why is on paper.",        unlock: ["vision"] },
  { id: "incorporated", name: "Incorporated",        icon: "📜", desc: "LLC, EIN, and NPI on file. The entity exists.",             unlock: ["legal"] },
  { id: "anchored",     name: "Anchored",            icon: "🗝️", desc: "Lease signed. The practice has a home.",                    unlock: ["location"] },
  { id: "numbers",      name: "Numbers Whisperer",   icon: "🧮", desc: "Pro forma built. You can read your business in your sleep.",unlock: ["finance"] },
  { id: "sanctuary",    name: "Sanctuary Builder",   icon: "🏛️", desc: "Build-out complete. The space heals on arrival.",           unlock: ["buildout"] },
  { id: "stack",        name: "Stack Master",        icon: "⚙️", desc: "Tech stack live and operational.",                          unlock: ["software"] },
  { id: "magnetic",     name: "Magnetic",            icon: "🌐", desc: "Brand and website live. Patients find you online.",         unlock: ["brand"] },
  { id: "visible",      name: "Lighthouse",          icon: "📡", desc: "Marketing engines running on both fuels: paid and organic.",unlock: ["marketing"] },
  { id: "host",         name: "Gracious Host",       icon: "🤝", desc: "Patient experience designed end-to-end.",                   unlock: ["experience"] },
  { id: "craftsman",    name: "Craftsman",           icon: "🧬", desc: "Clinical foundations rigorous and protocoled.",             unlock: ["clinical"] },
  { id: "scaler",       name: "The Scaler",          icon: "🚀", desc: "Team built. Practice runs without you for a week.",         unlock: ["team"] },
  { id: "pathfinder",   name: "Pathfinder",          icon: "👑", desc: "Every phase complete. You walked the whole path.",          unlock: ["vision","legal","location","finance","buildout","software","brand","marketing","experience","clinical","team"] }
];

/* ============================================================
   QUOTES (rotating)
   ============================================================ */
const QUOTES = [
  "A practice is not a place — it is a promise you keep, one patient at a time.",
  "Niche tight, market wide.",
  "Your worst case from this year is your best teacher next year.",
  "Hire slow. Fire fast. Pay enough that money isn't the topic.",
  "The space heals before you do — make it worthy of the work.",
  "Outcomes are your only marketing.",
  "Build to your absence from day one.",
  "Patients hire stories, not credentials.",
  "Round numbers feel cleaner. Five-dollar increments. Always.",
  "When the numbers feel reachable, you're stable. When they double, you're growing."
];
