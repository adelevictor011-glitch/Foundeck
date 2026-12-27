// Shared by the page (src/App.tsx) and the server (api/generate-prompt.ts).
// The server is the one that decides what a free user may build.

export type PromptOption = { id: string; label: string };
export type PromptCategory = { id: string; title: string; isPremium: boolean; options: PromptOption[] };

export const FREE_SELECTION_LIMIT = 9;
export const FREE_OPTIONS_PER_PREMIUM_CATEGORY = 3;

// SHA-256 of the admin's lowercase email, so the address itself never ships in the page.
// To change it: printf 'new@email.com' | sha256sum
const ADMIN_EMAIL_SHA256 = ["509d615a04b4b90aacd69371d0d4b2b9a1d5371e22fe48299a09b70b8a0625d9"];
export async function isAdminEmail(email?: string | null): Promise<boolean> {
  if (!email) return false;
  const bytes = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(email.toLowerCase().trim()));
  const hex = Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
  return ADMIN_EMAIL_SHA256.includes(hex);
}

export const PROMPT_CATEGORIES: PromptCategory[] = [
  {
    id: "product",
    title: "Product & Strategy",
    isPremium: false,
    options: [
      { id: "p1", label: "Define the Minimum Viable Product (MVP) features" },
      { id: "p2", label: "Create a 6-month product roadmap" },
      { id: "p3", label: "Suggest a pricing model and tiers" },
      { id: "p4", label: "Conduct a mock competitor analysis" },
      { id: "p5", label: "Draft user stories for the development team" },
      { id: "p6", label: "Create a wireframe structure for the core app/site" },
      { id: "p7", label: "Identify key technical risks and mitigations" },
      { id: "p8", label: "Outline a pivot strategy if the MVP fails" }
    ]
  },
  {
    id: "branding",
    title: "Branding & Identity",
    isPremium: false,
    options: [
      { id: "b1", label: "Develop a brand voice and personality" },
      { id: "b2", label: "Suggest brand name ideas and domain names" },
      { id: "b3", label: "Create a mission and vision statement" },
      { id: "b4", label: "Recommend a color palette and typography" },
      { id: "b5", label: "Design a logo brief for a designer" },
      { id: "b6", label: "Create a brand guidelines outline" },
      { id: "b7", label: "Draft a founder's story for the 'About Us' page" },
      { id: "b8", label: "Suggest 3 core brand values" }
    ]
  },
  {
    id: "marketing",
    title: "Marketing & Growth",
    isPremium: false,
    options: [
      { id: "m1", label: "Create a 30-day go-to-market strategy" },
      { id: "m2", label: "Suggest 5 high-converting SEO content ideas" },
      { id: "m3", label: "Draft a social media launch calendar" },
      { id: "m4", label: "Identify key marketing channels for acquisition" },
      { id: "m5", label: "Draft 3 Facebook/Instagram Ad copies" },
      { id: "m6", label: "Create an influencer outreach list and strategy" },
      { id: "m7", label: "Design a viral waitlist loop" },
      { id: "m8", label: "Outline a PR press release for launch" }
    ]
  },
  {
    id: "sales",
    title: "Sales & Outreach",
    isPremium: false,
    options: [
      { id: "s1", label: "Write 3 cold email outreach templates" },
      { id: "s2", label: "Draft a sales script for discovery calls" },
      { id: "s3", label: "Create an objection handling cheat sheet" },
      { id: "s4", label: "Define the ideal customer profile (ICP) and buyer personas" },
      { id: "s5", label: "Design a B2B sales funnel" },
      { id: "s6", label: "Draft a LinkedIn outreach sequence" },
      { id: "s7", label: "Outline a sales commission structure" },
      { id: "s8", label: "Create a follow-up email sequence for lost leads" }
    ]
  },
  {
    id: "operations",
    title: "Operations & Tech",
    isPremium: false,
    options: [
      { id: "o1", label: "Recommend a scalable tech stack" },
      { id: "o2", label: "Create a checklist for legal and compliance basics" },
      { id: "o3", label: "Draft a 1-year hiring plan and key roles" },
      { id: "o4", label: "Suggest operational tools for CRM and project management" },
      { id: "o5", label: "Create a standard operating procedure (SOP) template" },
      { id: "o6", label: "Draft a data privacy policy outline" },
      { id: "o7", label: "Outline a disaster recovery plan" },
      { id: "o8", label: "Suggest a remote work communication policy" }
    ]
  },
  {
    id: "finance",
    title: "Financials & Fundraising",
    isPremium: true,
    options: [
      { id: "f1", label: "Outline a 10-slide investor pitch deck" },
      { id: "f2", label: "Define key unit economics (CAC, LTV, Payback Period)" },
      { id: "f3", label: "Draft a 12-month financial projection structure" },
      { id: "f4", label: "Create an investor outreach email template" },
      { id: "f5", label: "Draft a break-even analysis framework" },
      { id: "f6", label: "Create a pricing psychology strategy" },
      { id: "f7", label: "Outline an equity distribution plan for early employees" },
      { id: "f8", label: "Suggest alternative funding sources (Grants, Debt)" }
    ]
  },
  {
    id: "success",
    title: "Customer Success & Retention",
    isPremium: true,
    options: [
      { id: "cs1", label: "Design a 14-day user onboarding email sequence" },
      { id: "cs2", label: "Create a churn reduction and win-back strategy" },
      { id: "cs3", label: "Draft a customer feedback and NPS survey" },
      { id: "cs4", label: "Outline a VIP customer loyalty program" },
      { id: "cs5", label: "Draft a knowledge base structure" },
      { id: "cs6", label: "Create customer support macro templates" },
      { id: "cs7", label: "Design a community building strategy" },
      { id: "cs8", label: "Outline a user generated content (UGC) campaign" }
    ]
  },
  {
    id: "data",
    title: "Data & Analytics",
    isPremium: true,
    options: [
      { id: "d1", label: "Define the North Star metric and 5 key KPIs" },
      { id: "d2", label: "Design an A/B testing framework for the landing page" },
      { id: "d3", label: "Outline a user behavior tracking plan" },
      { id: "d4", label: "Suggest a data dashboard layout for the founding team" },
      { id: "d5", label: "Design a cohort analysis framework" },
      { id: "d6", label: "Draft a weekly reporting template for stakeholders" },
      { id: "d7", label: "Suggest tools for product analytics (e.g., Mixpanel)" },
      { id: "d8", label: "Outline a data governance and security policy" }
    ]
  },
  {
    id: "partnerships",
    title: "Partnerships & BizDev",
    isPremium: true,
    options: [
      { id: "bd1", label: "Identify 5 strategic partnership opportunities" },
      { id: "bd2", label: "Draft an affiliate/referral program structure" },
      { id: "bd3", label: "Write a joint venture (JV) outreach email" },
      { id: "bd4", label: "Create a B2B channel sales strategy" },
      { id: "bd5", label: "Draft a co-marketing agreement outline" },
      { id: "bd6", label: "Create a partnership tier structure" },
      { id: "bd7", label: "Outline a white-labeling strategy" },
      { id: "bd8", label: "Suggest API integration partners" }
    ]
  },
  {
    id: "legal",
    title: "Legal & Risk Management",
    isPremium: true,
    options: [
      { id: "l1", label: "Outline Terms of Service and Privacy Policy requirements" },
      { id: "l2", label: "Identify key regulatory compliance risks (GDPR, CCPA)" },
      { id: "l3", label: "Draft an IP protection strategy (Trademarks, Patents)" },
      { id: "l4", label: "Create a vendor agreement checklist" },
      { id: "l5", label: "Outline an employee NDA and non-compete structure" },
      { id: "l6", label: "Suggest business insurance requirements" },
      { id: "l7", label: "Draft a co-founder agreement outline" },
      { id: "l8", label: "Identify cross-border tax implications" }
    ]
  },
  {
    id: "team",
    title: "Team & Culture",
    isPremium: true,
    options: [
      { id: "t1", label: "Define core company values and culture manifesto" },
      { id: "t2", label: "Draft a 30-60-90 day onboarding plan for new hires" },
      { id: "t3", label: "Create an employee performance review framework" },
      { id: "t4", label: "Suggest team building and morale initiatives" },
      { id: "t5", label: "Outline a compensation and benefits philosophy" },
      { id: "t6", label: "Draft a diversity, equity, and inclusion (DEI) policy" },
      { id: "t7", label: "Create an interview process and scoring rubric" },
      { id: "t8", label: "Suggest tools for asynchronous team collaboration" }
    ]
  }
];

// Locked by the option's fixed place in PROMPT_CATEGORIES, not by where it lands after the page shuffles it.
const LOCKED_IDS = new Set(
  PROMPT_CATEGORIES.filter(c => c.isPremium).flatMap(c => c.options.slice(FREE_OPTIONS_PER_PREMIUM_CATEGORY).map(o => o.id))
);
export const isLockedOption = (optionId: string): boolean => LOCKED_IDS.has(optionId);

export type PromptRequest = {
  niche: string;
  audience: string;
  selectedIds: string[];
  customOptions: Record<string, PromptOption[]>;
  promptStyle: string;
  generationMode: string;
};

// Returns an error message when a free user asks for more than the free tier allows, else null.
export function checkAccess(req: PromptRequest, isPro: boolean): string | null {
  if (isPro) return null;
  if (req.selectedIds.length > FREE_SELECTION_LIMIT)
    return `Free tier is limited to ${FREE_SELECTION_LIMIT} selections. Unlock Pro for unlimited access.`;
  if (req.selectedIds.some(isLockedOption)) return "That option is part of Foundeck Pro.";
  return null;
}

export function buildPrompt({ niche, audience, selectedIds, customOptions, promptStyle, generationMode }: PromptRequest): string {
  const selected = new Set(selectedIds);
  if (!niche || !audience) return "Please enter your business niche and target audience first.";
  if (selected.size === 0) return "Please select at least one aspect of your business to generate a prompt.";

  const styleMap: Record<string, string> = {
    "Standard": "Maintain a professional, clear, and balanced tone.",
    "Creative": "Use out-of-the-box thinking, be highly creative, innovative, and propose unique approaches. Challenge industry norms.",
    "Concise": "Be extremely brief, direct to the point, and eliminate any fluff. Use bullet points heavily and synthesize strictly.",
    "Detailed": "Provide incredibly comprehensive and thorough details, deep-dive analysis, step-by-step guidance, and exhaustive reasoning."
  };

  if (generationMode === "Draft") {
    let draft = `### DRAFT PROMPT TEMPLATE\n> *Review and customize the bracketed [ ] sections below before copying to your AI tool.*\n\n`;
    draft += `Act as an expert startup founder, business consultant, and strategist. I am building a new business in the **[Your specific sub-niche, e.g., ${niche}]** space, specifically targeting **[Your exact customer persona, e.g., ${audience}]**.\n\n`;
    draft += `**Key Differentiators:**\n- [Insert what makes you unique 1]\n- [Insert what makes you unique 2]\n\n`;
    draft += `**Current Challenges:**\n- [Insert your biggest hurdle here]\n\n`;
    draft += `### STRATEGY & TONE\n`;
    draft += `${styleMap[promptStyle] || styleMap["Standard"]} [Adjust tone instructions here if needed]\n\n`;
    
    draft += `### REQUIRED SECTIONS TO COVER\n\nPlease help me develop the following areas:\n\n`;
    PROMPT_CATEGORIES.forEach(category => {
      const allCatOptions = [...category.options, ...(customOptions[category.id] || [])];
      const selectedInCategory = allCatOptions.filter(opt => selected.has(opt.id));
      if (selectedInCategory.length > 0) {
        draft += `#### ${category.title}\n`;
        selectedInCategory.forEach(opt => { draft += `- ${opt.label}: [Add specific context or requirements for this]\n`; });
        draft += `\n`;
      }
    });
    draft += `Please ask me 3 to 5 clarifying questions before generating the full plan.`;
    return draft;
  }

  let prompt = `Act as an expert startup founder, business consultant, and strategist. I am building a new business in the **${niche}** space, specifically targeting **${audience}**.\n\n`;
  
  prompt += `### STRATEGY & TONE\n`;
  prompt += `${styleMap[promptStyle] || styleMap["Standard"]}\n\n`;

  prompt += `### CRITICAL INSTRUCTIONS & GUARDRAILS\n`;
  prompt += `1. **Do not generate the entire plan at once.**\n`;
  prompt += `2. **Initiate Clarifications:** Start by asking me 3 to 5 highly specific, clarifying questions about my business model, budget, and unique value proposition.\n`;
  prompt += `3. **Wait for my response** before proceeding.\n`;
  prompt += `4. **Iterative Process:** Once I answer, guide me through the required sections ONE BY ONE. Ask questions per section to ensure the output is perfectly tailored.\n`;
  prompt += `5. **Limit Hallucinations:** Only recommend tools, strategies, and frameworks that are proven, factual, and currently relevant. Do not invent statistics or fake software.\n`;
  prompt += `6. **Provide Guardrails:** For each section, explicitly list 2-3 common pitfalls or "what NOT to do".\n\n`;

  prompt += `### REQUIRED SECTIONS TO COVER\n\n`;

  PROMPT_CATEGORIES.forEach(category => {
    const allCatOptions = [...category.options, ...(customOptions[category.id] || [])];
    const selectedInCategory = allCatOptions.filter(opt => selected.has(opt.id));
    
    if (selectedInCategory.length > 0) {
      prompt += `#### ${category.title}\n`;
      selectedInCategory.forEach(opt => {
        prompt += `- ${opt.label}\n`;
      });
      prompt += `\n`;
    }
  });

  prompt += `Format your response clearly using markdown headers, bullet points, and bold text for emphasis. Remember: Start ONLY with your clarifying questions.`;

  return prompt;
}
