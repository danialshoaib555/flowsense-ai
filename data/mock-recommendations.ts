export type ImpactLevel = "High" | "Medium" | "Low";
export type EffortLevel = "High" | "Medium" | "Low";
export type RecStatus = "Recommended" | "Planned" | "Monitoring" | "Backlog";

export interface Recommendation {
  id: string;
  title: string;
  impact: ImpactLevel;
  effort: EffortLevel;
  owner: string;
  status: RecStatus;
  whyItMatters: string;
  deflectionOpportunity: string;
  implementationNote: string;
}

export const recommendations: Recommendation[] = [
  {
    id: "rec-1",
    title: "Certificate Recovery Flow",
    impact: "High",
    effort: "Medium",
    owner: "Product",
    status: "Recommended",
    whyItMatters:
      "Certificate retrieval is the single highest-volume support driver. A guided recovery flow prevents the most common escalation before it reaches the support team.",
    deflectionOpportunity: "~78% of certificate-related contacts",
    implementationNote:
      "Add a self-service recovery CTA inside the learner dashboard and trigger it automatically when a learner views a completed course without a certificate present.",
  },
  {
    id: "rec-2",
    title: "Renewal Eligibility Checker",
    impact: "High",
    effort: "Low",
    owner: "Product",
    status: "Planned",
    whyItMatters:
      "Renewal confusion generates high support volume because learners need decision support, not human escalation. A short checker handles most of these interactions automatically.",
    deflectionOpportunity: "~82% of renewal-related contacts",
    implementationNote:
      "Build a 3-step eligibility checker: current cert status → expiry date → recommended renewal path. Can be launched as a lightweight modal or standalone page.",
  },
  {
    id: "rec-3",
    title: "Course Selection Wizard",
    impact: "Medium",
    effort: "Medium",
    owner: "Product / Content",
    status: "Planned",
    whyItMatters:
      "Course selection uncertainty creates early-funnel friction that leads to avoidable support contact before learners have even registered.",
    deflectionOpportunity: "~71% of course-guidance contacts",
    implementationNote:
      "A 3-question guided flow on the course listing page: role type → current certification → requirement type. Route to the correct course with a clear rationale.",
  },
  {
    id: "rec-4",
    title: "Post-Quiz Guidance",
    impact: "Medium",
    effort: "Low",
    owner: "LMS / Content",
    status: "Monitoring",
    whyItMatters:
      "Learners who fail an assessment with no clear recovery path are more likely to contact support or abandon the training entirely.",
    deflectionOpportunity: "~58% of assessment-related contacts",
    implementationNote:
      "Display a structured guidance card after every failed attempt: retry count remaining, recommended study resource, next available attempt date.",
  },
  {
    id: "rec-5",
    title: "Proactive Reminder Logic",
    impact: "Medium",
    effort: "Medium",
    owner: "Ops / Automation",
    status: "Backlog",
    whyItMatters:
      "Many support contacts are preventable with well-timed reminders. Proactive outreach before expiry, missed class, or incomplete training reduces inbound volume.",
    deflectionOpportunity: "Estimated 15–20% overall inbound reduction",
    implementationNote:
      "Trigger automated reminders at expiry -60d, -30d, -7d for renewals; 24h before class for scheduling; and 48h after quiz failure for assessment follow-up.",
  },
];
