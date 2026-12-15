import type { WorkflowApp, WorkflowGraph } from "@/components/ui/interactive-workflow-blueprint";

export const graph: WorkflowGraph = {
  nodes: [
    {
      id: "question",
      type: "blueprint",
      position: { x: 20, y: 60 },
      data: {
        label: "Plain-English question",
        detail: "Ask about customers, open invoices, or monthly trends.",
        kind: "trigger",
      },
    },
    {
      id: "sheet",
      type: "blueprint",
      position: { x: 250, y: 160 },
      data: {
        label: "Connect to sheet",
        detail: "Read the data from a spreadsheet.",
        kind: "integration",
        tool: "Google Sheets",
        logo: "https://cdn.simpleicons.org/googlesheets/34A853",
      },
    },
    {
      id: "query",
      type: "blueprint",
      position: { x: 480, y: 60 },
      data: {
        label: "Translate to query",
        detail: "The agent builds a calculation and checks the result.",
        kind: "agent",
        tool: "n8n",
        logo: "https://cdn.simpleicons.org/n8n/EA4B71",
      },
    },
    {
      id: "answer",
      type: "blueprint",
      position: { x: 710, y: 160 },
      data: {
        label: "Answer and chart",
        detail: "Return the result with a visual for your team.",
        kind: "delivery",
        tool: "Slack",
        logo: "https://cdn.21st.dev/assets/mirror/17/17160477a475166ad0556e0028e3b0bd0634d70c02e7b920c04a4429ea184ab3.svg",
      },
    },
  ],
  edges: [
    { id: "question-sheet", source: "question", target: "sheet" },
    { id: "sheet-query", source: "sheet", target: "query" },
    { id: "query-answer", source: "query", target: "answer" },
  ],
};

export const apps: WorkflowApp[] = [
  {
    id: "n8n",
    name: "n8n",
    logo: "https://cdn.simpleicons.org/n8n/EA4B71",
    actions: [
      {
        label: "Check the result",
        detail: "Review the calculation before sharing the answer.",
        kind: "agent",
        tool: "n8n",
      },
      {
        label: "Transform fields",
        detail: "Map incoming fields into a consistent record.",
        kind: "integration",
        tool: "n8n",
      },
    ],
  },
  {
    id: "sheets",
    name: "Google Sheets",
    logo: "https://cdn.simpleicons.org/googlesheets/34A853",
    actions: [
      {
        label: "Read spreadsheet",
        detail: "Get the rows needed to answer a question.",
        kind: "integration",
        tool: "Google Sheets",
      },
      {
        label: "Add a row",
        detail: "Write an approved result back to a sheet.",
        kind: "delivery",
        tool: "Google Sheets",
      },
    ],
  },
  {
    id: "slack",
    name: "Slack",
    logo: "https://cdn.21st.dev/assets/mirror/17/17160477a475166ad0556e0028e3b0bd0634d70c02e7b920c04a4429ea184ab3.svg",
    actions: [
      {
        label: "Share an answer",
        detail: "Post the result to the team channel.",
        kind: "delivery",
        tool: "Slack",
      },
      {
        label: "Request a review",
        detail: "Ask a teammate to check the result.",
        kind: "review",
        tool: "Slack",
      },
    ],
  },
  {
    id: "team",
    name: "Microsoft Teams",
    logo: "https://cdn.21st.dev/assets/mirror/dc/dc9c217d638da30d35138cfdab49633d9ee1e0d0c74252e43571039632147aff.svg",
    actions: [
      {
        label: "Request approval",
        detail: "Send a decision to your team for review.",
        kind: "review",
        tool: "Microsoft Teams",
      },
      {
        label: "Post update",
        detail: "Share a concise status in the project channel.",
        kind: "delivery",
        tool: "Microsoft Teams",
      },
    ],
  },
];
