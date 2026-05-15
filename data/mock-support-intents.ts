export interface SupportIntent {
  trigger: string;
  intent: string;
  confidence: number;
  selfServiceAnswer: string;
  nextStep: string;
  escalationCondition: string;
  preventativeImprovement: string;
}

export const supportIntents: Record<string, SupportIntent> = {
  "I can't find my certificate.": {
    trigger: "I can't find my certificate.",
    intent: "Certificate Retrieval",
    confidence: 92,
    selfServiceAnswer:
      "Guide the learner to verify the email used during registration, search inbox for certificate delivery messages, and access the certificate recovery page inside the learner portal.",
    nextStep:
      "Direct the learner to the certificate recovery page and instruct them to confirm registration email.",
    escalationCondition:
      "Escalate only if the certificate is not found after identity and email verification steps are completed.",
    preventativeImprovement:
      "Add a certificate recovery CTA inside the learner dashboard and post-completion confirmation email.",
  },
  "I don't know which course I need.": {
    trigger: "I don't know which course I need.",
    intent: "Course Guidance",
    confidence: 85,
    selfServiceAnswer:
      "Guide the learner through a short eligibility check: ask about their current certification status, role requirements, and expiry date. Match their answers to the correct course path.",
    nextStep:
      "Link the learner to the course selection wizard or eligibility checker page.",
    escalationCondition:
      "Escalate only if the learner has a complex regulatory requirement that cannot be resolved by the standard eligibility flow.",
    preventativeImprovement:
      "Add a visible eligibility checker widget on the course selection landing page before the learner reaches the registration step.",
  },
  "I need to renew but I'm not sure how.": {
    trigger: "I need to renew but I'm not sure how.",
    intent: "Renewal Clarification",
    confidence: 89,
    selfServiceAnswer:
      "Guide the learner to locate their expiry date, confirm they are within the renewal eligibility window, and proceed through the renewal checkout flow.",
    nextStep:
      "Direct the learner to the renewal portal with pre-populated account details if available.",
    escalationCondition:
      "Escalate only if the learner's certification record cannot be located or their expiry date is outside the standard renewal window.",
    preventativeImprovement:
      "Add an automated renewal reminder at 60, 30, and 7 days before expiry with a direct renewal link.",
  },
  "I missed my class.": {
    trigger: "I missed my class.",
    intent: "Reschedule",
    confidence: 88,
    selfServiceAnswer:
      "Guide the learner to the scheduling portal to find available seats in upcoming sessions. Confirm whether their current registration allows a free reschedule or requires a fee.",
    nextStep:
      "Direct the learner to the reschedule flow inside their account dashboard.",
    escalationCondition:
      "Escalate only if the learner is outside the rescheduling window or requires a policy exception.",
    preventativeImprovement:
      "Add a proactive reminder 24 hours before class with a one-click reschedule option for learners who have not confirmed attendance.",
  },
  "I failed the quiz.": {
    trigger: "I failed the quiz.",
    intent: "Assessment Help",
    confidence: 78,
    selfServiceAnswer:
      "Confirm to the learner how many retry attempts are available, provide a link to the relevant study materials, and guide them back to the assessment entry point.",
    nextStep:
      "Show the learner their retry availability and link to the recommended study resources.",
    escalationCondition:
      "Escalate only if the learner has exhausted all retry attempts and requires a manual review or exemption.",
    preventativeImprovement:
      "Display a post-failure guidance card immediately after an unsuccessful attempt with retry count, study links, and a clear call to action.",
  },
};

export const presetIssues = Object.keys(supportIntents);
