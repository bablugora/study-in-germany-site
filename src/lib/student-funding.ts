export type StudentFundingGuide = {
  slug: string;
  number: string;
  label: string;
  title: string;
  description: string;
  summary: string;
  introduction: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  steps: {
    title: string;
    description: string;
  }[];
  importantNote: string;
  faqs: { question: string; answer: string }[];
  sourceLinks: { label: string; url: string }[];
};

const germanStudyLinks = [
  {
    label: "Make it in Germany: Financing your studies",
    url: "https://www.make-it-in-germany.com/en/study-vocational-training/studies-in-germany/requirements/financing",
  },
  {
    label: "Make it in Germany: Visa for studying",
    url: "https://www.make-it-in-germany.com/en/visa-residence/types/studying",
  },
];

export const studentFundingGuides: StudentFundingGuide[] = [
  {
    slug: "living-costs",
    number: "01",
    label: "PLAN A REALISTIC BUDGET",
    title: "Cost of living in Germany as a student",
    description:
      "Build a personal Germany student budget using your city, housing plan, study costs and one-off arrival expenses.",
    summary:
      "Estimate monthly and one-time expenses before you choose a city, commit to housing or plan your funding.",
    introduction:
      "There is no single monthly budget that fits every student. Rent, housing availability, transport, insurance, study arrangements and personal choices can change the total. Use this guide to build your own estimate from current local information instead of relying on an old headline figure.",
    sections: [
      {
        heading: "Separate monthly costs from arrival costs",
        paragraphs: [
          "A useful budget has two parts: recurring costs you expect each month and one-time costs you may face before or shortly after arrival. Keep the two separate so a large deposit or travel purchase does not get mistaken for a normal monthly bill.",
        ],
        bullets: [
          "Housing: rent, utilities, internet, any deposit and possible temporary accommodation.",
          "Daily living: groceries, meals, clothing, phone, household supplies and personal expenses.",
          "Getting around: local transport, bicycle or other commuting costs, based on the city and student arrangements.",
          "Study-related items: semester contribution, tuition where applicable, books, equipment and course-specific expenses.",
          "Health and protection: insurance and any other coverage that applies to your individual status.",
          "Arrival and setup: travel, initial accommodation, deposit, bedding, residence-related appointments and essential household items.",
          "Buffer: set aside room for price changes, delays, emergencies and expenses you have not identified yet.",
        ],
      },
      {
        heading: "Why city and housing choices matter",
        paragraphs: [
          "Housing is often a major part of a student budget, but the amount depends on the city, neighbourhood, room type, availability and whether utilities are included. A university town, a large city and a short-term room can have very different costs.",
          "Compare like with like: check what a quoted room includes, whether it is temporary, the deposit and move-in date, and how far it is from campus. Do not treat a room listing or informal message as a confirmed tenancy.",
        ],
      },
      {
        heading: "Use a simple budget worksheet",
        paragraphs: [
          "Make one column for your best current estimate and another for the source or quote behind it. Mark every figure as monthly or one-time, and record when you checked it. Update the worksheet when your city, course, housing or insurance plan changes.",
        ],
        bullets: [
          "Monthly: rent and utilities, food, transport, insurance, phone/internet, study costs and personal spending.",
          "One-time: application or document costs, travel, temporary housing, deposit and initial setup.",
          "Income or support: confirmed scholarship, family support, savings or other funds you can document.",
          "Funding gap: total expected costs minus funding that is confirmed and available on time.",
        ],
      },
      {
        heading: "Living budget is not the same as visa proof of funds",
        paragraphs: [
          "A personal budget helps you plan what life may cost. The visa authority may separately specify the amount, period and evidence required for your application. One does not automatically replace the other.",
          "Do not use a cost-of-living estimate as a visa requirement. Confirm the current financial-proof instructions for your visa route and application location before relying on any amount or document.",
        ],
      },
    ],
    steps: [
      {
        title: "Choose your likely city and study plan",
        description:
          "Use the institution's location, course start date and expected attendance pattern to define where and when you will need accommodation.",
      },
      {
        title: "Collect current local prices",
        description:
          "Check university student services, official transport information, housing providers and actual written quotes. Record the date and what each price includes.",
      },
      {
        title: "List recurring and one-time expenses",
        description:
          "Include initial setup and deposit separately, then make a monthly budget for the period you need to fund.",
      },
      {
        title: "Check confirmed funding and timing",
        description:
          "Count only funds you can document and access when needed. Note scholarship conditions, loan disbursement dates and any restrictions.",
      },
      {
        title: "Recheck the visa requirement separately",
        description:
          "Follow the responsible German mission's current checklist for the exact visa route and application location.",
      },
    ],
    importantNote:
      "Figures on third-party websites can become outdated and are not an official visa checklist. Confirm local costs and current financial-proof rules before paying, booking or applying.",
    faqs: [
      {
        question: "Can I use a general Germany monthly-cost estimate for my budget?",
        answer:
          "Use it only as a starting point. Build your own estimate around your city, housing, study arrangement, insurance and personal needs, then check current local prices.",
      },
      {
        question: "Does the amount I budget for living costs automatically meet visa funding rules?",
        answer:
          "No. A personal budget and the official proof-of-financing requirement serve different purposes. Check the responsible mission's current rules for your application.",
      },
      {
        question: "Should I include the housing deposit in my monthly budget?",
        answer:
          "List it as a separate one-time expense and confirm the amount, payment schedule and refund terms directly with the housing provider before paying.",
      },
    ],
    sourceLinks: germanStudyLinks,
  },
  {
    slug: "blocked-account",
    number: "02",
    label: "UNDERSTAND FINANCIAL PROOF",
    title: "Blocked account and proof of funds",
    description:
      "Learn what a blocked account does, when it may be used and how to check the current visa instructions before transferring money.",
    summary:
      "Understand the difference between a blocked account, other accepted financial evidence and money paid as a fee.",
    introduction:
      "A blocked account is a way of setting aside funds under conditions that can limit how money is released. Whether you need one, what amount applies and which alternatives may be accepted depend on your visa route and current official instructions. Confirm those details before choosing a provider or sending money.",
    sections: [
      {
        heading: "What a blocked account is—and is not",
        paragraphs: [
          "A blocked account is generally used to demonstrate that funds have been arranged for a specified period. The provider's terms explain how the account is opened, blocked, confirmed and later paid out. The exact process and documents vary by provider.",
          "The money placed in the account is not the same as a visa application fee or consultancy charge. Provider fees, transfer charges and exchange-rate costs may be separate; review the written terms before you proceed.",
        ],
      },
      {
        heading: "First confirm which proof your case needs",
        paragraphs: [
          "Do not assume that a blocked account is mandatory for every student or that it is the only acceptable method. The responsible mission's current information should tell you what proof is accepted for your specific route and application location.",
          "Other evidence may be possible only where it is listed for your case by the competent authority. A scholarship, sponsor or other document should not be treated as sufficient until you have checked the official requirements.",
        ],
      },
      {
        heading: "Check a provider before transferring money",
        paragraphs: [
          "Compare written terms and use contact details from the provider's genuine official website. Never rely only on an advertisement, forwarded message or an agent's promise.",
        ],
        bullets: [
          "Confirm the provider's legal identity, account holder, regulated status where applicable and official contact details.",
          "Read all account, opening, maintenance, payout, transfer, cancellation and refund charges.",
          "Check what confirmation document is issued, when it is issued and whether it matches the mission's requested format.",
          "Understand the blocking period, monthly payout process, activation steps and what happens if your plans change.",
          "Confirm how currency conversion, international transfers, failed payments and refunds are handled.",
          "Keep the contract, receipts, transfer reference and provider correspondence.",
        ],
      },
      {
        heading: "Typical preparation sequence",
        paragraphs: [
          "The steps below are a planning outline, not a promise that every account or application follows the same process. Follow the selected provider's contract and the mission's current instructions.",
        ],
        bullets: [
          "Confirm your visa route, current required amount and accepted proof with the responsible mission.",
          "Compare providers and read the complete terms before opening or funding an account.",
          "Complete identity checks and transfer funds only through verified official channels.",
          "Obtain the provider's confirmation and check it against the visa checklist before submission.",
          "After a decision, follow the provider's and local authority's instructions for access, activation and regular payouts.",
        ],
      },
    ],
    steps: [
      {
        title: "Identify the correct visa route",
        description:
          "Admission status and personal circumstances affect which application and financial evidence may apply.",
      },
      {
        title: "Read the current mission checklist",
        description:
          "Confirm the required amount, period, document format and accepted proof for your location before making a transfer.",
      },
      {
        title: "Compare account terms",
        description:
          "Review provider identity, fees, payout rules, refund conditions, transfer costs and confirmation documents.",
      },
      {
        title: "Fund and keep evidence safely",
        description:
          "Use verified payment instructions, save receipts and request the exact confirmation document required.",
      },
      {
        title: "Follow post-decision instructions",
        description:
          "Use the provider's official steps for account activation and payouts, and keep enough accessible funds for arrival costs.",
      },
    ],
    importantNote:
      "A blocked account does not guarantee a visa. Never transfer money based on a claimed guaranteed outcome, a copied payment link or an unverified intermediary.",
    faqs: [
      {
        question: "Is a blocked account compulsory for every student visa?",
        answer:
          "Do not assume that it is. Check the current financial-proof options published by the German mission responsible for your application and follow the instructions for your exact route.",
      },
      {
        question: "Is the blocked amount a fee I lose?",
        answer:
          "The funds placed in the account and fees charged by a provider are different things. Read the contract to understand restrictions, payouts, charges and refund conditions.",
      },
      {
        question: "Can an agent promise that a blocked account will get my visa approved?",
        answer:
          "No. An account or consultant cannot guarantee a decision. The responsible authority assesses the full application.",
      },
    ],
    sourceLinks: germanStudyLinks,
  },
  {
    slug: "scholarships",
    number: "03",
    label: "SEARCH FUNDING OPTIONS",
    title: "Scholarships for studying in Germany",
    description:
      "Find scholarship opportunities, check eligibility and prepare applications using the funding organisation's own current rules.",
    summary:
      "Search university, government and programme funding, then verify coverage, deadlines and application steps at the original source.",
    introduction:
      "Scholarships can reduce education or living costs, but awards differ widely. Some are tied to a subject, degree, nationality, academic record, research plan or a particular university. Treat every listing as a lead to verify—not as a confirmed award or a guarantee of visa funding.",
    sections: [
      {
        heading: "Where to search",
        paragraphs: [
          "Start with the university and exact degree programme: many opportunities are administered by the institution, faculty or an external foundation. Then check established public scholarship catalogues and the official page of each funding organisation.",
        ],
        bullets: [
          "Your target university's international office, faculty and official programme pages.",
          "DAAD scholarship information and its official service-status notices.",
          "The European Commission's Erasmus Mundus Joint Masters catalogue for relevant master's programmes.",
          "Official scholarship schemes in your home country and recognised foundations, checked directly with the awarding body.",
        ],
      },
      {
        heading: "Check the award details before applying",
        paragraphs: [
          "A scholarship title or search-result snippet is not enough. Read the current call and confirm whether applications are open, who may apply, which programme and intake are covered, and whether the award is full or partial.",
        ],
        bullets: [
          "Eligible nationality, degree level, subject, university and academic year.",
          "Application deadline, required language and whether admission is needed first.",
          "What the award covers: tuition, living costs, travel, insurance or one-time items.",
          "Award duration, renewal conditions, academic progress rules and other obligations.",
          "Whether the application goes to the scholarship body, university or a separate portal.",
        ],
      },
      {
        heading: "Prepare a strong, honest application",
        paragraphs: [
          "Create a calendar around the official deadline and allow time for admission, references and document preparation. Use the awarding body's own forms and instructions; do not pay an unofficial person who promises an award.",
        ],
        bullets: [
          "Collect transcripts, certificates, CV and language evidence in the requested format.",
          "Draft a focused motivation statement or study/research plan that matches the award criteria.",
          "Ask referees early and give them the official requirements and deadline.",
          "Keep submission receipts and check the official channel for follow-up requests.",
        ],
      },
      {
        heading: "Scholarship funding and visa proof are separate checks",
        paragraphs: [
          "A scholarship may support a financial-evidence file, but the amount, period, conditions and document format matter. Ask the responsible mission whether the award letter meets its current requirements and whether you need additional evidence.",
        ],
      },
    ],
    steps: [
      {
        title: "Match your profile to the opportunity",
        description:
          "Filter by programme, degree level, subject, nationality and start date before spending time on an application.",
      },
      {
        title: "Open the awarding organisation's official call",
        description:
          "Verify the current deadline, eligibility, benefits, documents and application channel directly with the organisation.",
      },
      {
        title: "Apply through the stated official process",
        description:
          "Prepare the requested documents and submit by the published deadline. Keep proof of submission.",
      },
      {
        title: "Confirm the award in writing",
        description:
          "Check the award amount, duration, conditions and start date in the formal letter before including it in your plans.",
      },
      {
        title: "Check what the mission needs",
        description:
          "Ask the responsible German mission whether the scholarship evidence is suitable for your visa file and whether anything else is required.",
      },
    ],
    importantNote:
      "DAAD reported that affected websites and scholarship application systems had been taken offline, with service updates posted on its temporary information page. This status was checked on 27 December 2026; check the official notice for the latest availability, deadlines and application instructions.",
    faqs: [
      {
        question: "Does a scholarship guarantee admission or a student visa?",
        answer:
          "No. Scholarship selection, university admission and visa decisions are separate processes, each with its own requirements and decision-maker.",
      },
      {
        question: "Can I rely on a scholarship directory's deadline?",
        answer:
          "Use a directory only to discover opportunities. Confirm the current call, deadline and submission route on the awarding organisation's official website.",
      },
      {
        question: "Is a partial scholarship enough for visa proof?",
        answer:
          "That depends on the award documents, remaining funding and current requirements for your case. Confirm directly with the responsible mission.",
      },
    ],
    sourceLinks: [
      {
        label: "DAAD temporary service information",
        url: "https://www.daad-interim.de/de/",
      },
      {
        label: "DAAD scholarship information",
        url: "https://www.daad.de/en/study-and-research-in-germany/scholarships/",
      },
      {
        label: "European Commission: Erasmus Mundus catalogue",
        url: "https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en",
      },
      ...germanStudyLinks,
    ],
  },
  {
    slug: "education-loans",
    number: "04",
    label: "COMPARE BORROWING CAREFULLY",
    title: "Education loans for Germany studies",
    description:
      "Plan how an education loan may fit your study budget, compare lender terms and verify visa evidence before relying on it.",
    summary:
      "Compare the real cost and conditions of borrowing, and confirm whether the resulting documents fit your visa application.",
    introduction:
      "An education loan may be one part of a student's funding plan, but lender approval, disbursement and visa acceptance are different questions. My Dream Guide does not represent a lender or promise loan approval. Review the lender's written terms and confirm the visa evidence directly with the responsible German mission.",
    sections: [
      {
        heading: "Work out the funding gap first",
        paragraphs: [
          "Prepare a realistic study and living budget, list confirmed savings or family support, and subtract confirmed scholarships or other funds. The remaining gap helps you decide whether borrowing is necessary and how much you can responsibly repay.",
          "Avoid borrowing more than you need simply because a lender offers a higher limit. Include currency changes, transfer timing and costs that may not be covered by the loan.",
        ],
      },
      {
        heading: "Compare the full loan terms",
        paragraphs: [
          "Compare written offers rather than promotional summaries. A lower advertised rate may not mean a lower total cost once fees, interest during study, repayment timing and currency are considered.",
        ],
        bullets: [
          "Interest rate, whether it is fixed or variable, how interest is calculated and when repayment begins.",
          "Processing, insurance, documentation, prepayment, late-payment and other charges.",
          "Repayment period, grace period, instalment schedule and total repayment estimate.",
          "Co-applicant, guarantor, collateral or margin-money requirements, if any.",
          "Conditions for tuition or living-expense disbursement and the dates when funds will actually be available.",
          "Currency, foreign-transfer method, exchange-rate treatment and what happens if admission or visa plans change.",
        ],
      },
      {
        heading: "Check visa evidence before relying on a sanction letter",
        paragraphs: [
          "A loan sanction, a disbursed amount and money available in an account are not automatically interchangeable as visa evidence. The mission may specify a particular document, amount, period or form of access.",
          "Before submitting, ask the responsible mission which loan documents—if any—it accepts for your route and whether the funds must already be disbursed or available in a particular form. Keep the lender's sanction terms, disbursement schedule and proof of actual transfers.",
        ],
      },
      {
        heading: "Avoid pressure and false promises",
        paragraphs: [
          "Use the lender's verified official website and contact channel. Do not share banking credentials or pay an unofficial intermediary who guarantees a loan, scholarship, appointment or visa outcome.",
          "My Dream Guide has no lender partnership or loan-processing service represented on this page. Any future referral or service would need to be separately confirmed in writing.",
        ],
      },
    ],
    steps: [
      {
        title: "Build your full cost and funding plan",
        description:
          "Separate monthly and one-time expenses, then identify the amount and timing of any remaining funding gap.",
      },
      {
        title: "Request written offers from lenders",
        description:
          "Ask each lender for the complete interest, fee, repayment, security and disbursement terms.",
      },
      {
        title: "Compare affordability and risk",
        description:
          "Check likely repayments, currency exposure, co-applicant obligations and what happens if study plans change.",
      },
      {
        title: "Confirm visa-document requirements",
        description:
          "Ask the responsible German mission whether the proposed loan documents and disbursement arrangement meet its current requirements.",
      },
      {
        title: "Keep records and monitor disbursement",
        description:
          "Retain the signed agreement, sanction letter, receipts and transfer evidence; do not count funds as available until the lender confirms access.",
      },
    ],
    importantNote:
      "A loan does not guarantee university admission or a visa, and a loan sanction letter may not by itself satisfy financial-proof rules. Confirm accepted evidence with the responsible mission before making commitments.",
    faqs: [
      {
        question: "Does My Dream Guide provide or arrange education loans?",
        answer:
          "This site does not claim to be a lender or loan-processing partner. Contact a lender directly and confirm any consultancy service scope with My Dream Guide in writing.",
      },
      {
        question: "Will a loan sanction letter always be accepted for a student visa?",
        answer:
          "Do not assume that it will. The responsible mission sets the current evidence requirements for your route and application location. Ask which documents and funding availability it requires.",
      },
      {
        question: "What should I compare besides the interest rate?",
        answer:
          "Review fees, interest during study, repayment start date, term, co-applicant or collateral obligations, disbursement conditions, currency and total repayment in the written offer.",
      },
    ],
    sourceLinks: germanStudyLinks,
  },
];

export function getStudentFundingGuide(slug: string) {
  return studentFundingGuides.find((guide) => guide.slug === slug);
}
