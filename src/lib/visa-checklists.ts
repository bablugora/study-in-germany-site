export type VisaChecklistItem = {
  id: string;
  title: string;
};

export type VisaChecklistGroup = {
  title: string;
  items: VisaChecklistItem[];
};

export type VisaChecklist = {
  slug: string;
  title: string;
  summary: string;
  groups: VisaChecklistGroup[];
  sourceLinks: { label: string; url: string }[];
};

const commonPreparationGroups: VisaChecklistGroup[] = [
  {
    title: "Confirm the route and current checklist",
    items: [
      {
        id: "route-confirmed",
        title:
          "Confirm that this route matches your purpose and current situation.",
      },
      {
        id: "official-checklist",
        title:
          "Find the latest checklist from the German mission responsible for where you apply.",
      },
      {
        id: "format-and-appointment",
        title:
          "Check current forms, photo rules, document format, translations and appointment steps.",
      },
    ],
  },
  {
    title: "Review before submission",
    items: [
      {
        id: "case-specific",
        title:
          "Verify which conditional documents apply to your case with the official checklist.",
      },
      {
        id: "copies-and-originals",
        title:
          "Prepare originals, copies and translations only in the format the mission requests.",
      },
      {
        id: "submission-records",
        title:
          "Keep a secure copy of your submitted file and follow official requests for any next steps.",
      },
    ],
  },
];

export const visaChecklists: VisaChecklist[] = [
  {
    slug: "student-visa",
    title: "Student visa",
    summary:
      "Admission, study plan, funding and insurance document areas to verify for your application.",
    groups: [
      ...commonPreparationGroups,
      {
        title: "Study-related document areas",
        items: [
          {
            id: "identity-documents",
            title:
              "Passport, application forms and photographs in the format currently required.",
          },
          {
            id: "study-admission",
            title:
              "Admission, enrolment or study-preparation documents relevant to your route.",
          },
          {
            id: "academic-records",
            title:
              "Previous education records, CV and study plan if requested for your case.",
          },
          {
            id: "funding-insurance",
            title:
              "Financial evidence and health-insurance documents accepted for your route.",
          },
          {
            id: "language-evidence",
            title:
              "Language evidence, translations or certifications only where requested.",
          },
        ],
      },
    ],
    sourceLinks: [
      {
        label: "Make it in Germany: Visa for studying",
        url: "https://www.make-it-in-germany.com/en/visa-residence/types/studying",
      },
    ],
  },
  {
    slug: "language-course-visa",
    title: "Language-course visa",
    summary:
      "Course confirmation, purpose, funding and insurance areas to verify before applying.",
    groups: [
      ...commonPreparationGroups,
      {
        title: "Course-related document areas",
        items: [
          {
            id: "identity-documents",
            title:
              "Passport, application forms and photographs in the format currently required.",
          },
          {
            id: "course-details",
            title:
              "Course registration or confirmation with the details requested by the mission.",
          },
          {
            id: "purpose-and-plan",
            title:
              "Your reason for taking the course and plan after it, if requested.",
          },
          {
            id: "funding-accommodation-insurance",
            title:
              "Funding, accommodation and health-insurance evidence where required.",
          },
          {
            id: "education-language-records",
            title:
              "Education records, prior language evidence and translations if requested.",
          },
        ],
      },
    ],
    sourceLinks: [
      {
        label: "Make it in Germany: Visa for language acquisition",
        url: "https://www.make-it-in-germany.com/en/visa-residence/types/other/language-acquisition",
      },
    ],
  },
  {
    slug: "opportunity-card",
    title: "Opportunity Card",
    summary:
      "Eligibility route, qualification, work history, language and funding evidence to verify.",
    groups: [
      ...commonPreparationGroups,
      {
        title: "Qualification and job-search document areas",
        items: [
          {
            id: "identity-documents",
            title:
              "Passport, application forms and photographs in the format currently required.",
          },
          {
            id: "eligibility-evidence",
            title:
              "Documents supporting the specific eligibility path you are using.",
          },
          {
            id: "qualification-history",
            title:
              "Qualification certificates, transcripts and recognition or comparability evidence if required.",
          },
          {
            id: "work-language-records",
            title:
              "CV, work history and language evidence relevant to your route.",
          },
          {
            id: "financial-evidence",
            title:
              "Evidence addressing current financial requirements for your application.",
          },
        ],
      },
    ],
    sourceLinks: [
      {
        label: "Make it in Germany: The Opportunity Card",
        url: "https://www.make-it-in-germany.com/en/visa-residence/types/opportunity-card",
      },
    ],
  },
  {
    slug: "family-reunification",
    title: "Family reunification",
    summary:
      "Relationship, sponsor-status and other conditional document areas to check for your family route.",
    groups: [
      ...commonPreparationGroups,
      {
        title: "Family-route document areas",
        items: [
          {
            id: "identity-documents",
            title:
              "Passport, application forms and photographs in the format currently required.",
          },
          {
            id: "relationship-evidence",
            title:
              "Civil-status or other documents proving the family relationship, as requested.",
          },
          {
            id: "sponsor-documents",
            title:
              "Information about the family member in Germany and their residence status.",
          },
          {
            id: "conditional-requirements",
            title:
              "Language, housing, financial or other evidence if required for your specific route.",
          },
          {
            id: "document-validation",
            title:
              "Check whether translations, certification or document verification applies to your case.",
          },
        ],
      },
    ],
    sourceLinks: [
      {
        label: "Make it in Germany: Family reunification",
        url: "https://www.make-it-in-germany.com/en/visa-residence/family-reunification",
      },
    ],
  },
  {
    slug: "ausbildung",
    title: "Ausbildung and vocational training",
    summary:
      "Training agreement, qualification, language and financial document areas to verify.",
    groups: [
      ...commonPreparationGroups,
      {
        title: "Training-related document areas",
        items: [
          {
            id: "identity-documents",
            title:
              "Passport, application forms and photographs in the format currently required.",
          },
          {
            id: "training-agreement",
            title:
              "Written training agreement or offer and employer details requested for your route.",
          },
          {
            id: "education-language",
            title:
              "Education records and language evidence where required.",
          },
          {
            id: "training-terms",
            title:
              "Training start date, occupation and payment terms shown in the written documents.",
          },
          {
            id: "funding-insurance",
            title:
              "Financial and insurance evidence required for your specific training route.",
          },
        ],
      },
    ],
    sourceLinks: [
      {
        label: "Make it in Germany: Visa for vocational training",
        url: "https://www.make-it-in-germany.com/en/visa-residence/types/training",
      },
    ],
  },
  {
    slug: "career-settlement",
    title: "Career and settlement",
    summary:
      "Current residence status, qualifications, job documents and route-specific evidence to check.",
    groups: [
      ...commonPreparationGroups,
      {
        title: "Work or residence document areas",
        items: [
          {
            id: "identity-residence",
            title:
              "Passport and current residence-permit information relevant to your situation.",
          },
          {
            id: "qualification-recognition",
            title:
              "Education, vocational qualification and recognition documents relevant to the route.",
          },
          {
            id: "employment-documents",
            title:
              "Employment offer, contract or work-history information where relevant.",
          },
          {
            id: "financial-insurance",
            title:
              "Financial, insurance or other evidence specifically requested for your route.",
          },
          {
            id: "route-conditions",
            title:
              "Check route-specific conditions and deadlines with the competent authority.",
          },
        ],
      },
    ],
    sourceLinks: [
      {
        label: "Make it in Germany: Visa for qualified professionals",
        url: "https://www.make-it-in-germany.com/en/visa-residence/types/work-qualified-professionals",
      },
    ],
  },
];

export function getVisaChecklist(slug: string) {
  return visaChecklists.find((checklist) => checklist.slug === slug);
}
