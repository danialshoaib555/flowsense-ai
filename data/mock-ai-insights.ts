export interface AIInsight {
  id: string;
  title: string;
  journeyStep: string;
  observation: string;
  recommendedAction: string;
  confidenceScore: number;
  impactLevel: "High" | "Medium" | "Low";
  affectedVolume: number;
}

export const aiInsights: AIInsight[] = [
  {
    id: "ins-1",
    title: "Certificate Access Confusion",
    journeyStep: "Certificate Access",
    observation:
      "Certificate retrieval appears to be the strongest support driver. A guided recovery flow could reduce repetitive customer service interactions by enabling learners to self-resolve delivery and access issues.",
    recommendedAction: "Add a certificate recovery CTA inside the learner dashboard and post-completion email.",
    confidenceScore: 92,
    impactLevel: "High",
    affectedVolume: 148,
  },
  {
    id: "ins-2",
    title: "Renewal Decision Confusion",
    journeyStep: "Renewal",
    observation:
      "Renewal-related questions show high deflection potential because users often need decision support, not human escalation. A short eligibility checker or renewal timeline explainer could handle the majority of these interactions.",
    recommendedAction: "Build a renewal eligibility checker with clear expiry date visibility and one-click renewal path.",
    confidenceScore: 87,
    impactLevel: "High",
    affectedVolume: 121,
  },
  {
    id: "ins-3",
    title: "Course Selection Uncertainty",
    journeyStep: "Course Selection",
    observation:
      "Users unsure which course to take may benefit from a short eligibility checker before registration. This friction point often leads to avoidable support inquiries that could be resolved with a guided selection flow.",
    recommendedAction: "Add a 3-question eligibility wizard at the start of the course selection flow.",
    confidenceScore: 81,
    impactLevel: "Medium",
    affectedVolume: 96,
  },
  {
    id: "ins-4",
    title: "Training Checkpoint Drop-Off",
    journeyStep: "Training Checkpoint",
    observation:
      "Assessment failure confusion may be reduced with immediate next-step guidance after unsuccessful attempts. Learners who fail a quiz with no clear recovery path are more likely to escalate to support.",
    recommendedAction: "Display a post-failure guidance card with retry instructions and study resource links.",
    confidenceScore: 76,
    impactLevel: "Medium",
    affectedVolume: 67,
  },
];
