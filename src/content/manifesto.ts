const approved = false;

const principles = [
  {
    id: "curiosity",
    title: "Stay curious",
    description: "Ask how a system behaves and what might be missing from the explanation. A better question often changes the problem you end up solving.",
  },
  {
    id: "purpose",
    title: "Build with purpose",
    description: "Name the person and problem the work serves. Let that purpose guide what goes into the first version and what can wait.",
  },
  {
    id: "complexity",
    title: "Embrace complexity",
    description: "Understand the constraints and how the pieces fit together before choosing a design. Work through the difficult parts early enough to make deliberate trade-offs.",
  },
  {
    id: "simplicity",
    title: "Make it simple",
    description: "Give people a clear next step. Remove choices they don’t need and keep the details they do need within reach.",
  },
  {
    id: "intelligence",
    title: "Make intelligence useful",
    description: "Use AI for a specific task, check whether it helps, and make it easy for people to see what happened and correct the result.",
  },
  {
    id: "learning",
    title: "Never stop evolving",
    description: "Pay attention to what changed after the work shipped. Use feedback, tests, and mistakes to decide what to improve next.",
  },
] as const;

export function getVisibleManifesto() {
  return {
    principles: approved || process.env.NODE_ENV === "development" ? principles : [],
    draft: !approved,
  };
}
