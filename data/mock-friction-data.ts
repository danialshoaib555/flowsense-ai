export type RiskLevel = "High" | "Medium" | "Low";
export type FrictionStatus = "Recommended" | "Planned" | "Monitoring" | "Backlog" | "Done";

export interface FrictionItem {
  id: string;
  issue: string;
  journeyStep: string;
  intent: string;
  riskLevel: RiskLevel;
  volume: number;
  deflectionPotential: number;
  recommendedAction: string;
  status: FrictionStatus;
}

export const frictionData: FrictionItem[] = [
  {
    id: "1",
    issue: "Cannot find certificate",
    journeyStep: "Certificate Access",
    intent: "Certificate Retrieval",
    riskLevel: "High",
    volume: 148,
    deflectionPotential: 78,
    recommendedAction: "Add certificate recovery flow",
    status: "Recommended",
  },
  {
    id: "2",
    issue: "Unsure which course to take",
    journeyStep: "Course Selection",
    intent: "Course Guidance",
    riskLevel: "Medium",
    volume: 96,
    deflectionPotential: 71,
    recommendedAction: "Add eligibility checker",
    status: "Planned",
  },
  {
    id: "3",
    issue: "Renewal confusion",
    journeyStep: "Renewal",
    intent: "Renewal Clarification",
    riskLevel: "High",
    volume: 121,
    deflectionPotential: 82,
    recommendedAction: "Add renewal explainer",
    status: "Recommended",
  },
  {
    id: "4",
    issue: "Missed class / reschedule",
    journeyStep: "Scheduling",
    intent: "Reschedule",
    riskLevel: "Medium",
    volume: 88,
    deflectionPotential: 64,
    recommendedAction: "Add proactive reschedule guidance",
    status: "Monitoring",
  },
  {
    id: "5",
    issue: "Quiz failure confusion",
    journeyStep: "Training Checkpoint",
    intent: "Assessment Help",
    riskLevel: "Medium",
    volume: 67,
    deflectionPotential: 58,
    recommendedAction: "Add post-failure guidance",
    status: "Planned",
  },
  {
    id: "6",
    issue: "Payment confirmation unclear",
    journeyStep: "Registration",
    intent: "Payment Verification",
    riskLevel: "Medium",
    volume: 54,
    deflectionPotential: 69,
    recommendedAction: "Add instant payment confirmation email",
    status: "Planned",
  },
  {
    id: "7",
    issue: "Expiry date not visible",
    journeyStep: "Renewal",
    intent: "Certificate Expiry Check",
    riskLevel: "High",
    volume: 73,
    deflectionPotential: 85,
    recommendedAction: "Add expiry dashboard widget",
    status: "Recommended",
  },
  {
    id: "8",
    issue: "Cannot access training module",
    journeyStep: "Training Module",
    intent: "Access Support",
    riskLevel: "High",
    volume: 61,
    deflectionPotential: 60,
    recommendedAction: "Add module access troubleshooter",
    status: "Backlog",
  },
];

export const journeySteps = [...new Set(frictionData.map((d) => d.journeyStep))];
export const intentTypes = [...new Set(frictionData.map((d) => d.intent))];
export const riskLevels: RiskLevel[] = ["High", "Medium", "Low"];
export const statusTypes: FrictionStatus[] = ["Recommended", "Planned", "Monitoring", "Backlog", "Done"];
