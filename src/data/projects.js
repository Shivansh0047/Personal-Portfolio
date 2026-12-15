// The 6 featured projects, in order.
// Repo URLs verified against github.com/Shivansh0047 repos (2026-12-16).

export const projects = [
  {
    id: 'gitsteward',
    title: 'GitSteward',
    tagline: 'AI GitHub App with RAG & LangGraph',
    description:
      'Event-driven GitHub App that reviews code diffs via webhooks and RAG, detects stale README sections, and opens human-reviewable pull requests. 5-stage LangGraph workflow with PostgreSQL checkpointing and human-in-the-loop approval.',
    tech: ['Python', 'FastAPI', 'LangGraph', 'RAG', 'GitHub Apps', 'PostgreSQL'],
    github: 'https://github.com/Shivansh0047/gitsteward',
    live: 'https://gitsteward.onrender.com',
    liveLabel: 'Live',
  },
  {
    id: 'flowdirector',
    title: 'FlowDirector',
    tagline: 'AI workflow orchestration platform',
    description:
      'Transforms natural-language briefs into editable node-based production workflows with automated brand-consistency enforcement. Dynamic AI router scores 43 models on quality, cost and speed.',
    tech: ['React', 'Node.js', 'FastAPI', 'LangGraph', 'Groq'],
    github: 'https://github.com/Shivansh0047/FlowDirector',
    live: 'https://flowdirector-client.onrender.com',
    liveLabel: 'Live',
  },
  {
    id: 'cshd-net',
    title: 'CSHD-Net Research',
    tagline: 'Weakly supervised hazard detection · IEEE TII',
    description:
      'IIT Mandi research: CAM-guided spectral hazard detection in industrial waste streams under weak supervision. Achieved 0.889 mAP@50 and 98% hazard classification accuracy. Published in IEEE Transactions on Industrial Informatics.',
    tech: ['PyTorch', 'EfficientNet-B3', 'YOLOv26s', 'Computer Vision'],
    github: null,
    live: 'https://ieeexplore.ieee.org/document/11821938',
    liveLabel: 'IEEE Xplore',
  },
  {
    id: 'ai-exam-notes',
    title: 'AI Exam Notes Generator',
    tagline: 'MERN app with RAG chatbot',
    description:
      'Generate study notes on any topic, with saved PDF history, test Stripe payments, and a RAG chatbot that answers questions from your notes. Backend: RAG-Chatbot-Service (FastAPI).',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'RAG', 'Stripe'],
    github: 'https://github.com/Shivansh0047/AI_EXAM_NOTES_GENERATOR',
    backend: 'https://github.com/Shivansh0047/RAG-Chatbot-Service',
    live: null,
    liveLabel: null,
  },
  {
    id: 'personal-mcp',
    title: 'Personal_mcp',
    tagline: 'MCP servers & clients',
    description:
      'Collection of Model Context Protocol projects — local and remote MCP servers plus MCP clients — exploring tool-use patterns for AI agents.',
    tech: ['Python', 'MCP', 'LLM Agents'],
    github: 'https://github.com/Shivansh0047/Personal_mcp',
    live: null,
    liveLabel: null,
  },
  {
    id: 'exam-security',
    title: 'Exam Security Model',
    tagline: 'Posture detection with XGBoost',
    description:
      'Lightweight AI exam proctoring: skeleton mapping + posture detection with an XGBoost classifier continuously monitors student behaviour to flag potential cheating during online exams.',
    tech: ['Python', 'XGBoost', 'OpenCV', 'Skeleton Mapping'],
    github: 'https://github.com/Shivansh0047/Exam_Security_Model_using_Skeleton_Mapping',
    live: null,
    liveLabel: null,
  },
];
