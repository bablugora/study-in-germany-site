export type VisaGuide = {
  slug: string;
  title: string;
  label: string;
  description: string;
  overview: string;
  whoMayExplore: string[];
  typicalDocuments: string[];
  preparationSteps: string[];
  stepByStepGuide?: {
    title: string;
    introduction: string;
    stages: {
      title: string;
      description: string;
      actions: string[];
      sourceLinks?: { label: string; url: string }[];
    }[];
    note: string;
  };
  supportAreas: string[];
  sourceLinks: { label: string; url: string }[];
  faqs: { question: string; answer: string }[];
};

export const visaGuides: VisaGuide[] = [
  {
    slug: "student-visa",
    title: "Student visa and financial guidance",
    label: "Study in Germany",
    description:
      "Prepare for the student visa process, blocked account setup and funding-proof checklist.",
    overview:
      "A study-related application depends on your admission status, intended course and personal circumstances. Start by confirming which application route applies to you and what the responsible German mission currently asks for.",
    whoMayExplore: [
      "You are preparing to study at a German university or other eligible institution.",
      "You have an admission letter, conditional admission or a study-preparation plan to clarify.",
      "You want help organising education, funding and insurance evidence before applying.",
    ],
    typicalDocuments: [
      "Passport, application forms and photographs in the format currently required.",
      "Admission or study-preparation documents and previous education records.",
      "Evidence of funds and health insurance appropriate to your route.",
      "Language evidence, CV, study plan and translations if requested for your case.",
    ],
    preparationSteps: [
      "Confirm your study status and the correct visa category.",
      "Check the current official checklist for your place of residence and application route.",
      "Organise academic, financial and insurance evidence; confirm translation rules.",
      "Follow the mission's appointment, submission and post-decision instructions.",
    ],
    stepByStepGuide: {
      title: "Germany student visa: plan from admission to arrival",
      introduction:
        "A study application has two connected tracks: securing a suitable study place and preparing the correct visa file. Follow the university and mission instructions for your own program and location.",
      stages: [
        {
          title: "Clarify your study goal",
          description:
            "Choose the subject, qualification level, language of instruction and intended start period before comparing programs.",
          actions: [
            "Check each institution's entry requirements, application process and deadlines.",
            "Confirm whether your education records need evaluation, translation or another form of verification.",
          ],
        },
        {
          title: "Apply to suitable institutions",
          description:
            "Apply directly through the institution's stated portal or authorised application route. Requirements differ by program and university.",
          actions: [
            "Prepare transcripts, certificates, language evidence and any program-specific materials.",
            "Track submissions and respond to requests from the institution.",
          ],
        },
        {
          title: "Review your admission and next steps",
          description:
            "Read the offer carefully and confirm the program, start date, enrolment conditions and any outstanding requirements.",
          actions: [
            "Keep the official admission or preparatory-course documents required for your visa file.",
            "Contact the institution if a condition, start date or payment instruction is unclear.",
          ],
        },
        {
          title: "Build your funding and insurance plan",
          description:
            "Identify how you will cover the costs relevant to your study and which evidence may be accepted for your visa route.",
          actions: [
            "Check current official instructions for accepted financial evidence; do not rely on an old amount or generic checklist.",
            "Confirm what health-insurance evidence is needed at the application and enrolment stages.",
          ],
        },
        {
          title: "Confirm the correct visa route",
          description:
            "Admission status and personal circumstances affect which route and documents apply. Use the official study-visa information and mission responsible for your location.",
          actions: [
            "Check current forms, document format, translation rules and appointment method.",
            "Ask the mission to clarify any case-specific requirement before paying for optional services.",
          ],
        },
        {
          title: "Submit and wait for the official decision",
          description:
            "Follow the mission's application and appointment instructions, keep copies and respond to official requests through its stated channel.",
          actions: [
            "Submit the required originals and copies in the format requested.",
            "Do not treat an admission letter or consultant review as a visa approval.",
          ],
        },
        {
          title: "Prepare for travel and enrolment",
          description:
            "After a decision, coordinate travel with the visa validity and program start date. Follow local instructions after arrival.",
          actions: [
            "Arrange housing, insurance, travel and university enrolment steps.",
            "Complete any address or residence formalities that apply to your case.",
          ],
        },
      ],
      note:
        "University admission and visa approval are separate decisions. Confirm current requirements, costs and deadlines directly with the institution and responsible German mission.",
    },
    supportAreas: [
      "Discussing your study plan and the questions to verify for your route.",
      "Organising an initial document and financial-proof checklist.",
      "Helping you prepare your file and identify missing items before submission.",
    ],
    sourceLinks: [
      {
        label: "Make it in Germany: Visa for studying",
        url: "https://www.make-it-in-germany.com/en/visa-residence/types/studying",
      },
    ],
    faqs: [
      {
        question: "Is a blocked account always the only way to prove funding?",
        answer:
          "Accepted evidence depends on the route and current official instructions. Compare the options listed by the responsible mission before choosing a provider or transferring funds.",
      },
      {
        question: "Can you tell me exactly which documents I need?",
        answer:
          "We can help prepare a route-specific working checklist. The official checklist for your location and individual circumstances is authoritative and may ask for additional evidence.",
      },
    ],
  },
  {
    slug: "language-course-visa",
    title: "German language-course visa",
    label: "Learn German in Germany",
    description:
      "Understand the documents and steps for a German language-course visa application.",
    overview:
      "A language-course application is purpose- and course-dependent. Before paying for a course, verify that the course format and your plans fit the current visa route and the requirements published for your application location.",
    whoMayExplore: [
      "You plan to attend a German language course in Germany.",
      "You need to clarify how your course, study or career plans affect the appropriate route.",
      "You want to organise course, funding, insurance and personal documents for review.",
    ],
    typicalDocuments: [
      "Passport, application forms and photographs in the format currently required.",
      "Course registration or confirmation, including details requested by the mission.",
      "Evidence of funds, accommodation or health insurance where applicable.",
      "Education and language records, motivation and translations if requested.",
    ],
    preparationSteps: [
      "Describe your course, its purpose and what you plan to do after it.",
      "Verify the current route and course requirements with the responsible mission.",
      "Confirm payment, funding, insurance and supporting-document expectations.",
      "Prepare the application file and follow the official appointment instructions.",
    ],
    stepByStepGuide: {
      title: "German language-course visa: a practical route guide",
      introduction:
        "Course details and your purpose in Germany matter. Check the right visa route and its current requirements before paying a provider or making travel plans.",
      stages: [
        {
          title: "Define why you want to study German",
          description:
            "Write down your learning goal, intended course dates and what you hope to do after the course. This helps you identify which official route information to review.",
          actions: [
            "Separate a language-learning plan from a study, training or employment plan.",
            "Ask the responsible mission which route applies if your purpose includes more than one activity.",
          ],
        },
        {
          title: "Compare course providers and confirm course details",
          description:
            "Before paying, obtain the full course schedule and written enrolment terms. Do not assume that every course format is suitable for a visa application.",
          actions: [
            "Check dates, attendance expectations, location, total price and cancellation terms with the provider.",
            "Verify course-related requirements against the official route and mission checklist.",
          ],
        },
        {
          title: "Prepare your personal and financial file",
          description:
            "Collect the course documents and other evidence requested for your specific route and application location.",
          actions: [
            "Organise passport, education or language records, and course confirmation.",
            "Check accepted financial, insurance and accommodation evidence with official sources.",
          ],
        },
        {
          title: "Confirm the route and appointment process",
          description:
            "Use the official language-acquisition visa information and the German mission responsible for where you live.",
          actions: [
            "Check current forms, document formats, translation rules and appointment instructions.",
            "Confirm current fees and requirements before transferring money or booking travel.",
          ],
        },
        {
          title: "Submit the application and await a decision",
          description:
            "Apply through the official channel, provide the documents requested and answer any follow-up from the mission.",
          actions: [
            "Keep copies of your application and payment receipts.",
            "Do not assume that course registration guarantees a visa or a particular decision date.",
          ],
        },
        {
          title: "Travel, attend and ask before changing plans",
          description:
            "If approved, travel in line with the visa validity and attend the course as agreed. A later change of purpose can have separate rules.",
          actions: [
            "Coordinate arrival, housing and insurance with your course provider.",
            "Before switching to another activity or route, confirm the permitted steps with the competent authority.",
          ],
        },
      ],
      note:
        "Course suitability, visa eligibility, fees and processing time depend on your case and current official instructions. Check before committing to non-refundable costs.",
    },
    supportAreas: [
      "Discussing your study or language-learning plan and route questions.",
      "Helping organise course and supporting-document information.",
      "Preparing a checklist of details to verify with the responsible mission.",
    ],
    sourceLinks: [
      {
        label: "Make it in Germany: Visa for language acquisition",
        url: "https://www.make-it-in-germany.com/en/visa-residence/types/other/language-acquisition",
      },
    ],
    faqs: [
      {
        question: "Will any German course qualify for this visa?",
        answer:
          "Do not assume that every course or schedule qualifies. Check the current official description and the responsible mission's requirements before committing to a course.",
      },
      {
        question: "Can I switch to another purpose after the course?",
        answer:
          "A later change depends on your circumstances and the rules in force. Confirm the permitted options with the responsible authority before making plans.",
      },
    ],
  },
  {
    slug: "opportunity-card",
    title: "Opportunity Card (Chancenkarte)",
    label: "Explore a skilled-worker route",
    description:
      "Review the Opportunity Card pathway and check current eligibility with official sources.",
    overview:
      "The Opportunity Card is a job-search route for eligible applicants. The applicable eligibility path, qualification evidence, financial requirements and permitted activities must be checked against current official information.",
    whoMayExplore: [
      "You are considering travelling to Germany to look for qualified employment.",
      "You want to understand which current eligibility path may apply to you.",
      "You need to organise qualification, language, employment and financial evidence.",
    ],
    typicalDocuments: [
      "Passport, application forms and photographs in the format currently required.",
      "Qualification certificates, transcripts and any recognition or comparability evidence relevant to your route.",
      "CV, work history and language evidence where applicable.",
      "Evidence addressing current financial and other requirements listed by the mission.",
    ],
    preparationSteps: [
      "Use the official Opportunity Card information to check the eligibility route that may apply.",
      "Collect qualification and work-history evidence; verify recognition requirements.",
      "Confirm current financial, language and document requirements for your location.",
      "Prepare for the appointment and follow the authority's instructions on permitted activities.",
    ],
    stepByStepGuide: {
      title: "Opportunity Card: from eligibility check to job search",
      introduction:
        "The Opportunity Card is a specific job-search route, not a general work permit. Eligibility, documents, financial evidence and permitted activities must be checked against the current official rules for your case.",
      stages: [
        {
          title: "Check whether this is the route you need",
          description:
            "Compare your goal and current status with the official Opportunity Card information before preparing an application.",
          actions: [
            "Review the current eligibility paths and any official self-check tool linked by the government.",
            "If you already have a German job offer, compare the relevant work-visa routes instead of assuming this card applies.",
          ],
        },
        {
          title: "Check your qualification evidence",
          description:
            "The route you may use affects what education, recognition or comparability evidence is relevant.",
          actions: [
            "Collect certificates, transcripts and translations that match your education history.",
            "Use the official recognition information referenced by the government and verify what your mission accepts.",
          ],
        },
        {
          title: "Organise your experience and language records",
          description:
            "Prepare a consistent record of your work history and any language evidence requested for the route you are exploring.",
          actions: [
            "Update your CV with dates, roles and responsibilities that can be supported by documents.",
            "Check which certificates, formats and validity conditions are currently accepted.",
          ],
        },
        {
          title: "Plan finances and application location",
          description:
            "Financial proof and application procedures can depend on the rules in force and where you apply.",
          actions: [
            "Confirm the current accepted evidence and amount with official sources; do not rely on outdated figures.",
            "Budget separately for government charges, travel, documents and any optional support.",
          ],
        },
        {
          title: "Prepare a focused job-search plan",
          description:
            "Build a practical plan around your occupation, experience, target employers and location preferences.",
          actions: [
            "Prepare a German-style or employer-requested CV and role-specific application materials.",
            "Check the card's current permitted activities and conditions before accepting work or making commitments.",
          ],
        },
        {
          title: "Apply through the responsible mission",
          description:
            "Use the official Opportunity Card information and the German mission responsible for your place of residence.",
          actions: [
            "Follow current forms, appointment, document and payment instructions.",
            "Keep copies and respond to requests through the mission's official channel.",
          ],
        },
        {
          title: "Search, then verify the next residence route",
          description:
            "A job-search route does not guarantee employment or permission for a different purpose. A job offer may require a separate residence application.",
          actions: [
            "Follow the conditions printed on your permit and current official guidance while searching.",
            "Before starting a new role or changing status, confirm the required steps with the competent authority.",
          ],
        },
      ],
      note:
        "Criteria and permitted activities can change. This guide does not determine eligibility; only the competent authorities can decide your application.",
    },
    supportAreas: [
      "Helping you organise qualification and work-history information.",
      "Creating a preparation checklist around the official eligibility route you are exploring.",
      "Identifying open questions to confirm with the German mission or competent authority.",
    ],
    sourceLinks: [
      {
        label: "Make it in Germany: The Opportunity Card",
        url: "https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card",
      },
    ],
    faqs: [
      {
        question: "Can you confirm that I qualify for the Opportunity Card?",
        answer:
          "We can help you review your information against published guidance, but only the competent authorities can make an official assessment. Check current criteria and evidence requirements before applying.",
      },
      {
        question: "Does the Opportunity Card guarantee a job?",
        answer:
          "No. It is a route for eligible people to look for work; it does not guarantee employment or a later residence permit.",
      },
    ],
  },
  {
    slug: "family-reunification",
    title: "Family reunification visa",
    label: "Join your family in Germany",
    description:
      "Organise a route-specific document checklist and questions for the responsible mission.",
    overview:
      "Family reunification requirements depend on the relationship, the family member in Germany, residence status and individual circumstances. Use the official information for the exact family route rather than relying on a generic checklist.",
    whoMayExplore: [
      "You plan to join a spouse, parent, child or another eligible family member in Germany.",
      "You need to clarify which relationship-specific route and evidence apply.",
      "You want to organise civil-status, sponsor and language documents for review.",
    ],
    typicalDocuments: [
      "Passport, application forms and photographs in the format currently required.",
      "Evidence of the family relationship, such as civil-status documents requested for your case.",
      "Information and documents about the family member in Germany and their residence status.",
      "Language, housing, financial or other evidence if required for the specific route.",
    ],
    preparationSteps: [
      "Identify the exact family relationship and the sponsor's status in Germany.",
      "Check the official route-specific checklist for your country and circumstances.",
      "Confirm document format, translation, certification and language requirements.",
      "Arrange the appointment and submit documents as directed by the responsible mission.",
    ],
    stepByStepGuide: {
      title: "Family reunification: prepare from relationship check to arrival",
      introduction:
        "There is no single family-reunification checklist. The route depends on who is joining whom, the sponsor's status and each applicant's circumstances.",
      stages: [
        {
          title: "Identify the exact family route",
          description:
            "Start with the relationship and the family member already in Germany. Different relationships and sponsor statuses can lead to different requirements.",
          actions: [
            "Record the relationship, both family members' nationalities and the sponsor's residence status.",
            "Use the official family-reunification guide to find the route that appears relevant.",
          ],
        },
        {
          title: "Ask the sponsor to confirm their documents",
          description:
            "The person in Germany may need to provide evidence about their identity or residence status, depending on the route.",
          actions: [
            "Ask what current residence, identity or address records the responsible authority requests.",
            "Do not send original identity documents unless an official process specifically requires them.",
          ],
        },
        {
          title: "Collect relationship and civil-status evidence",
          description:
            "Prepare official records that establish the relationship and check how documents must be issued for your application location.",
          actions: [
            "Gather the certificates listed in the mission's current checklist.",
            "Confirm translation, certification, legalisation or apostille rules before ordering services.",
          ],
        },
        {
          title: "Check language, housing and financial conditions",
          description:
            "These requirements are route-specific and may have exceptions. Avoid applying a general rule to every family member.",
          actions: [
            "Ask the mission which language evidence, if any, applies to your exact route.",
            "Confirm which sponsor or household evidence is required and who must provide it.",
          ],
        },
        {
          title: "Complete the official application checklist",
          description:
            "Use the route-specific information from the responsible German mission, not a generic online list.",
          actions: [
            "Check forms, originals, copies, photos, translations and appointment steps.",
            "Ensure names and dates match across passports and civil-status documents, and ask how to address discrepancies.",
          ],
        },
        {
          title: "Submit and respond to official requests",
          description:
            "Attend the appointment and submit documents as instructed. The responsible authority makes the decision.",
          actions: [
            "Keep copies and receipts and use official channels for any follow-up.",
            "Do not book non-refundable travel based only on an expected decision date.",
          ],
        },
        {
          title: "Plan the move together",
          description:
            "After a decision, coordinate travel and arrival arrangements with the family member in Germany.",
          actions: [
            "Confirm the visa validity, travel window and any conditions before departure.",
            "Follow local address-registration and residence instructions that apply after arrival.",
          ],
        },
      ],
      note:
        "Relationship, language, sponsor and document requirements vary. Confirm the current checklist with the mission responsible for your application.",
    },
    supportAreas: [
      "Mapping your family situation to the official route information to review.",
      "Organising relationship and sponsor-document checklists.",
      "Preparing questions about translations, language evidence and appointment steps.",
    ],
    sourceLinks: [
      {
        label: "Make it in Germany: Family reunification",
        url: "https://www.make-it-in-germany.com/en/visa-residence/family-reunification",
      },
    ],
    faqs: [
      {
        question: "Is the checklist the same for every family member?",
        answer:
          "No. Requirements can differ by relationship, sponsor status and individual circumstances. Use the official checklist for the exact route.",
      },
      {
        question: "Do all applicants need language evidence?",
        answer:
          "Language rules depend on the route and may have exceptions. Verify the current official requirements for your case before booking a test.",
      },
    ],
  },
  {
    slug: "ausbildung",
    title: "Ausbildung and vocational training",
    label: "Plan vocational training",
    description:
      "A practical start-to-finish guide to finding paid Ausbildung openings, applying directly, checking an offer and preparing for the visa process.",
    overview:
      "Use this guide to explore a paid company-based Ausbildung from the first search through application, offer review, visa preparation and arrival planning. School-based vocational programs can have different costs and conditions, so confirm which type you are considering.",
    whoMayExplore: [
      "You want to find and apply directly for a company-based Ausbildung in Germany.",
      "You have an offer and want to review the training terms and visa-preparation questions.",
      "You need to organise your application, education, language and financial information.",
    ],
    typicalDocuments: [
      "For an employer application: a tailored CV, cover letter and education records in the format the employer requests.",
      "For later steps: a written offer or training agreement, passport and route-specific application documents.",
      "Language evidence, translations, financial proof and insurance documents only as requested for your specific route.",
      "Copies and originals prepared according to the employer's and responsible mission's current instructions.",
    ],
    preparationSteps: [
      "Choose the occupation and confirm whether the position is paid company-based training.",
      "Search for open positions and apply through the employer's stated process.",
      "Review the written training terms and clarify pay, schedule and start date.",
      "Check the current visa route and mission checklist for your nationality and location.",
      "Prepare the application, appointment and arrival plan using official instructions.",
    ],
    stepByStepGuide: {
      title: "Paid Ausbildung in Germany: a start-to-finish roadmap",
      introduction:
        "You can apply to employers yourself. The stages below are a planning guide; selection rules, documents, pay and immigration requirements vary by employer, occupation and applicant.",
      stages: [
        {
          title: "Choose an occupation and training type",
          description:
            "Start with the work you want to do, then confirm that the opening is company-based training with a written training agreement. School-based vocational programs can have different payment and cost arrangements.",
          actions: [
            "Compare the daily work, training subjects and entry requirements for a few occupations.",
            "If paid training is essential, ask the employer whether an allowance is paid and how it changes during training.",
            "Check whether the position includes workplace training and vocational-school study.",
          ],
        },
        {
          title: "Find genuine open positions",
          description:
            "Search employer career pages and recognised job services. The Federal Employment Agency's Jobsuche has an Ausbildung search tab; vacancy dates and application deadlines are set by employers.",
          actions: [
            "Search by occupation, location and intended start period; German search terms such as Ausbildung and Ausbildungsplatz may help.",
            "Record the employer, application method, required documents and closing date for each opening.",
            "Check that the vacancy appears on the employer's own site or another credible job service.",
          ],
          sourceLinks: [
            {
              label: "Federal Employment Agency: Jobsuche (select Ausbildung)",
              url: "https://www.arbeitsagentur.de/jobsuche/",
            },
          ],
        },
        {
          title: "Prepare and send your applications",
          description:
            "Apply directly through the employer's stated channel. Tailor each application to the role instead of sending the same file to every company.",
          actions: [
            "Prepare a clear CV and a short cover letter explaining your interest in that occupation and employer.",
            "Attach school records, certificates, language evidence or translations when the vacancy requests them.",
            "Follow the employer's file format, language, portal and deadline instructions; keep a copy of each application.",
          ],
          sourceLinks: [
            {
              label: "Federal Employment Agency: Bewerbungstraining (German)",
              url: "https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/bewerbungstraining",
            },
          ],
        },
        {
          title: "Prepare for selection and interviews",
          description:
            "Employers decide how they select applicants. The process may include a conversation, online interview or other assessment; confirm the format with the employer.",
          actions: [
            "Learn about the employer and be ready to describe your motivation and relevant experience.",
            "Prepare questions about the training tasks, vocational school, schedule, location and allowance.",
            "Verify employer contact details and be cautious of guaranteed-job or guaranteed-visa promises.",
          ],
        },
        {
          title: "Read the offer and training agreement carefully",
          description:
            "Do not rely only on a verbal promise. Ask the employer to explain any term you do not understand before you accept or sign.",
          actions: [
            "Check the occupation, employer, work location, start date and expected training duration.",
            "Confirm the allowance for each training year, payment schedule, working hours, leave and probation terms.",
            "Keep the signed agreement and confirm who to contact about vocational-school arrangements.",
          ],
        },
        {
          title: "Check the correct visa and official requirements",
          description:
            "Your nationality and where you apply affect whether you need a visa and which process applies. A training offer by itself does not guarantee permission to enter or stay.",
          actions: [
            "Read the official German vocational-training visa information and identify the mission responsible for your place of residence.",
            "Use that mission's current checklist to confirm language, financial, insurance and document requirements for your case.",
            "Ask the mission how your training allowance and any additional financial evidence are assessed; do not assume one replaces the other.",
          ],
          sourceLinks: [
            {
              label: "Make it in Germany: Visa for vocational training",
              url: "https://www.make-it-in-germany.com/en/visa-residence/types/training",
            },
          ],
        },
        {
          title: "Build a realistic budget",
          description:
            "Separate the training allowance from money you may need to show, official charges and one-time preparation expenses. The allowance depends on the employer and training terms and may not cover every cost.",
          actions: [
            "Estimate housing, food, transport, insurance, travel and initial setup expenses for the training location.",
            "Ask whether the stated allowance is gross or net and when it is paid; verify deductions and any benefits directly.",
            "Confirm current visa fees and acceptable proof of funds with official sources before transferring money.",
          ],
        },
        {
          title: "Submit the visa application as instructed",
          description:
            "When your file is ready, follow the responsible mission's current appointment and submission process. Keep copies and receipts, and respond to official requests through the stated channel.",
          actions: [
            "Check form versions, photo specifications, originals, copies, translations and payment instructions.",
            "Book only through the official appointment route identified by the mission.",
            "Do not rely on an adviser or employer promising a decision or a specific processing date.",
          ],
        },
        {
          title: "Plan travel and start the training",
          description:
            "Make travel plans in line with the visa decision, its validity and the employer's start date. After arrival, follow the local registration and residence instructions that apply to you.",
          actions: [
            "Coordinate arrival, housing, insurance and first-day arrangements with the employer.",
            "Carry the documents you may need for travel, local formalities and onboarding.",
            "Attend the workplace and vocational school as agreed, and promptly ask the employer or competent authority about changes to your plans.",
          ],
        },
      ],
      note:
        "No placement or visa outcome is guaranteed. Before paying anyone, verify the employer, vacancy, contract, fee and service scope independently. Follow current official instructions for your own case.",
    },
    supportAreas: [
      "Discussing occupation and application plans; direct employer applications are also possible.",
      "Organising application and visa-preparation checklists.",
      "Preparing questions about training terms, language and financial requirements.",
    ],
    sourceLinks: [
      {
        label: "Make it in Germany: Visa for vocational training",
        url: "https://www.make-it-in-germany.com/en/visa-residence/types/training",
      },
      {
        label: "Make it in Germany: Vocational training in Germany",
        url: "https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany",
      },
      {
        label: "Federal Employment Agency: Jobsuche (Ausbildung search)",
        url: "https://www.arbeitsagentur.de/jobsuche/",
      },
      {
        label: "Federal Employment Agency: Bewerbungstraining (German)",
        url: "https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/bewerbungstraining",
      },
    ],
    faqs: [
      {
        question: "Does every Ausbildung pay an allowance?",
        answer:
          "Payment depends on the training type and written terms. If paid company-based training is important, confirm the allowance and payment conditions in the contract. Do not assume it automatically covers living costs or satisfies visa financial requirements.",
      },
      {
        question: "What German level do I need?",
        answer:
          "There is no one language rule that fits every employer, training program and visa case. Check the vacancy, training provider and responsible mission's current requirements before paying for a test.",
      },
      {
        question: "Can I apply for Ausbildung by myself?",
        answer:
          "Yes. You can search for openings and apply directly using each employer's instructions. Guidance is optional; no consultant can guarantee a job offer or visa decision.",
      },
      {
        question: "Does a signed training agreement guarantee my visa?",
        answer:
          "No. The responsible authority assesses the visa application using current rules and your individual circumstances. Follow the mission's checklist and do not make non-refundable plans based on a promised outcome.",
      },
    ],
  },
  {
    slug: "career-settlement",
    title: "Career and settlement guidance",
    label: "Plan what comes next",
    description:
      "Discuss post-study work options, career preparation and settlement questions.",
    overview:
      "Work, post-study and long-term residence options are separate pathways with conditions that depend on your current status, qualification and circumstances. This service helps you organise the questions to verify before taking your next step.",
    whoMayExplore: [
      "You are planning a career step in Germany after study, training or other experience.",
      "You want to understand which official work-route information may be relevant.",
      "You have questions about longer-term residence and need to identify the right authority guidance.",
    ],
    typicalDocuments: [
      "Current passport and residence-permit information relevant to your case.",
      "Education, vocational qualification and recognition documents.",
      "Employment offer, contract or work-history information where relevant.",
      "Any evidence specifically requested for the route you are considering.",
    ],
    preparationSteps: [
      "Review your current residence status, qualification and immediate goal.",
      "Identify the official work or residence route that may match your situation.",
      "Confirm current conditions, deadlines and documents with the competent authority.",
      "Prepare a clear set of questions before making employment or travel decisions.",
    ],
    stepByStepGuide: {
      title: "Career and settlement: map your next Germany route",
      introduction:
        "Work permission, post-study options and longer-term settlement are different processes. Start from your current status and goal; do not assume one route automatically leads to another.",
      stages: [
        {
          title: "Write down your current status and goal",
          description:
            "The route depends on where you are now, your qualification, any job offer and what you want to do next.",
          actions: [
            "Note your current residence permission and any conditions or expiry dates.",
            "Separate your immediate goal—study, training, qualified work or longer-term residence—from future plans.",
          ],
        },
        {
          title: "Identify the route to verify",
          description:
            "Use official information to compare the work or residence category that may match your circumstances.",
          actions: [
            "If you have a job offer, check the route for that type of role and qualification.",
            "If you are already in Germany, confirm whether to apply locally or through a German mission abroad.",
          ],
        },
        {
          title: "Check qualification and recognition needs",
          description:
            "Some occupations or residence routes may require particular qualification or recognition evidence.",
          actions: [
            "Collect certificates, transcripts and employment records.",
            "Use official recognition information and confirm which authority handles your occupation or route.",
          ],
        },
        {
          title: "Review the job offer and employment terms",
          description:
            "Where a work route is involved, make sure the written offer and employer information match the current route requirements.",
          actions: [
            "Clarify the role, workplace, start date, hours, pay and any conditions with the employer.",
            "Check which contract or employer forms the responsible authority requests.",
          ],
        },
        {
          title: "Confirm the application process",
          description:
            "Application forms, fees, evidence and deadlines depend on your exact route and current location.",
          actions: [
            "Use the official work or residence information and the competent German authority's current checklist.",
            "Ask how qualification, language, financial and insurance evidence applies to your case.",
          ],
        },
        {
          title: "Submit and maintain your current status",
          description:
            "Follow official appointment and submission instructions. Continue to comply with your current permission while waiting for a decision.",
          actions: [
            "Keep copies and receipts and respond to requests through official channels.",
            "Do not start a new job or change activities unless your current permission allows it.",
          ],
        },
        {
          title: "Review longer-term options separately",
          description:
            "Settlement or permanent-residence routes have their own conditions and application process; time in Germany alone does not guarantee approval.",
          actions: [
            "Check current official criteria and the authority responsible for your place of residence.",
            "Keep records relevant to your status and ask a qualified professional if your case needs legal advice.",
          ],
        },
      ],
      note:
        "This is general preparation guidance, not a legal determination. Confirm your rights, deadlines and route with the competent authority or a qualified immigration lawyer.",
    },
    supportAreas: [
      "Organising your background and career goals for a guidance discussion.",
      "Helping identify official work-route information and documents to review.",
      "Preparing questions for the competent authority about longer-term options.",
    ],
    sourceLinks: [
      {
        label: "Make it in Germany: Visa for qualified professionals",
        url: "https://www.make-it-in-germany.com/en/visa-residence/types/work-qualified-professionals",
      },
    ],
    faqs: [
      {
        question: "Does this service determine my right to work or settle?",
        answer:
          "No. We provide general preparation support, not a legal determination. Confirm your individual rights and requirements with the competent German authority or a qualified immigration lawyer.",
      },
      {
        question: "Can I use the same documents for every work route?",
        answer:
          "No. Required evidence varies by route and personal circumstances. Start with the current official checklist for the route you are considering.",
      },
    ],
  },
];

export const visaServices = [
  ...visaGuides.map(({ title, label, description }) => ({
    title,
    label,
    description,
  })),
  {
    title: "Other Germany visa guidance",
    label: "Tell us what you need",
    description:
      "Share your plans and we will help identify the right questions to verify with official sources.",
  },
] as const;

export function getVisaGuide(slug: string): VisaGuide | undefined {
  return visaGuides.find((guide) => guide.slug === slug);
}

export const inquiryStatuses = [
  "new",
  "contacted",
  "consultation_booked",
  "qualified",
  "closed",
] as const;

export type InquiryStatus = (typeof inquiryStatuses)[number];

export function isInquiryStatus(value: unknown): value is InquiryStatus {
  return (
    typeof value === "string" &&
    (inquiryStatuses as readonly string[]).includes(value)
  );
}
