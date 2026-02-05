export type JobRole = {
  id: string
  title: string
  category: "technical" | "non-technical"
  icon: string
  description: string
  questions: Question[]
}

export type Question = {
  id: string
  text: string
  tips: string[]
  keywords: string[]
}

export type FeedbackType = "good" | "improve" | "unclear"

export type FeedbackResult = {
  type: FeedbackType
  message: string
  suggestions: string[]
}

export const jobRoles: JobRole[] = [
  {
    id: "software-engineer",
    title: "Software Engineer",
    category: "technical",
    icon: "💻",
    description: "Backend, frontend, and full-stack development roles",
    questions: [
      {
        id: "se-1",
        text: "Can you explain the difference between REST and GraphQL APIs? When would you choose one over the other?",
        tips: ["Mention request/response patterns", "Discuss over-fetching/under-fetching", "Consider use cases"],
        keywords: ["rest", "graphql", "api", "endpoint", "query", "mutation", "fetch", "data", "request", "response", "flexible", "schema"]
      },
      {
        id: "se-2",
        text: "Describe a challenging bug you encountered and how you debugged it.",
        tips: ["Use STAR method", "Explain your debugging process", "Mention tools used"],
        keywords: ["debug", "bug", "issue", "problem", "solve", "fix", "log", "test", "investigate", "root cause", "solution", "tool"]
      },
      {
        id: "se-3",
        text: "How do you ensure code quality in your projects?",
        tips: ["Mention testing strategies", "Code review practices", "Documentation"],
        keywords: ["test", "review", "quality", "unit", "integration", "lint", "standard", "documentation", "clean", "maintainable", "ci", "cd"]
      },
      {
        id: "se-4",
        text: "Explain how you would design a scalable web application.",
        tips: ["Discuss architecture patterns", "Mention caching and databases", "Consider load balancing"],
        keywords: ["scale", "architecture", "cache", "database", "load", "balance", "microservice", "performance", "optimize", "distributed"]
      }
    ]
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    category: "technical",
    icon: "📊",
    description: "Data analysis, visualization, and business intelligence",
    questions: [
      {
        id: "da-1",
        text: "Walk me through how you would approach analyzing a new dataset.",
        tips: ["Mention data cleaning", "Exploratory analysis", "Visualization techniques"],
        keywords: ["clean", "explore", "analyze", "visualize", "pattern", "insight", "outlier", "trend", "correlation", "statistics"]
      },
      {
        id: "da-2",
        text: "How do you communicate complex data findings to non-technical stakeholders?",
        tips: ["Use simple language", "Mention visualization tools", "Focus on business impact"],
        keywords: ["communicate", "visualize", "present", "stakeholder", "simple", "chart", "dashboard", "story", "insight", "impact"]
      },
      {
        id: "da-3",
        text: "Describe a time when your data analysis influenced a business decision.",
        tips: ["Quantify the impact", "Explain your methodology", "Show business value"],
        keywords: ["decision", "impact", "business", "result", "recommend", "analysis", "insight", "improve", "metric", "outcome"]
      },
      {
        id: "da-4",
        text: "What tools and techniques do you use for data visualization?",
        tips: ["Mention specific tools", "Discuss chart selection", "Consider audience"],
        keywords: ["tableau", "power bi", "excel", "python", "chart", "graph", "dashboard", "visual", "tool", "matplotlib", "seaborn"]
      }
    ]
  },
  {
    id: "product-manager",
    title: "Product Manager",
    category: "non-technical",
    icon: "🎯",
    description: "Product strategy, roadmap, and stakeholder management",
    questions: [
      {
        id: "pm-1",
        text: "How do you prioritize features when you have limited resources?",
        tips: ["Mention frameworks like RICE or MoSCoW", "Consider user impact", "Discuss stakeholder alignment"],
        keywords: ["prioritize", "framework", "rice", "moscow", "impact", "effort", "user", "value", "resource", "roadmap", "tradeoff"]
      },
      {
        id: "pm-2",
        text: "Describe how you gather and incorporate user feedback into product decisions.",
        tips: ["Mention research methods", "User interviews", "Data-driven decisions"],
        keywords: ["feedback", "user", "research", "interview", "survey", "data", "insight", "iterate", "improve", "customer", "validate"]
      },
      {
        id: "pm-3",
        text: "How do you measure the success of a product feature?",
        tips: ["Define KPIs", "Mention metrics", "Discuss iteration"],
        keywords: ["metric", "kpi", "success", "measure", "analytics", "engagement", "retention", "conversion", "goal", "track", "a/b test"]
      },
      {
        id: "pm-4",
        text: "Tell me about a product you managed that failed. What did you learn?",
        tips: ["Be honest about failures", "Focus on learnings", "Show growth mindset"],
        keywords: ["fail", "learn", "mistake", "improve", "pivot", "lesson", "iterate", "feedback", "adapt", "growth"]
      }
    ]
  },
  {
    id: "marketing-manager",
    title: "Marketing Manager",
    category: "non-technical",
    icon: "📣",
    description: "Brand strategy, campaigns, and market analysis",
    questions: [
      {
        id: "mm-1",
        text: "Describe a successful marketing campaign you led. What made it successful?",
        tips: ["Include metrics", "Explain strategy", "Mention channels used"],
        keywords: ["campaign", "success", "roi", "conversion", "engagement", "brand", "strategy", "channel", "metric", "target", "audience"]
      },
      {
        id: "mm-2",
        text: "How do you identify and reach your target audience?",
        tips: ["Mention segmentation", "Persona development", "Channel strategy"],
        keywords: ["target", "audience", "segment", "persona", "demographic", "channel", "reach", "market", "research", "customer"]
      },
      {
        id: "mm-3",
        text: "How do you measure the ROI of marketing activities?",
        tips: ["Discuss attribution models", "Key metrics", "Tools used"],
        keywords: ["roi", "metric", "attribution", "conversion", "cac", "ltv", "analytics", "track", "measure", "performance"]
      },
      {
        id: "mm-4",
        text: "How do you stay updated with marketing trends and adapt your strategies?",
        tips: ["Mention resources", "Continuous learning", "Adaptability"],
        keywords: ["trend", "adapt", "learn", "update", "digital", "social", "innovation", "industry", "change", "strategy"]
      }
    ]
  },
  {
    id: "hr-manager",
    title: "HR Manager",
    category: "non-technical",
    icon: "👥",
    description: "Talent acquisition, employee relations, and culture",
    questions: [
      {
        id: "hr-1",
        text: "How do you handle conflict between team members?",
        tips: ["Discuss mediation techniques", "Emphasize fairness", "Focus on resolution"],
        keywords: ["conflict", "resolve", "mediate", "communicate", "fair", "listen", "solution", "team", "relationship", "understand"]
      },
      {
        id: "hr-2",
        text: "Describe your approach to improving employee retention.",
        tips: ["Mention engagement strategies", "Career development", "Culture initiatives"],
        keywords: ["retention", "engage", "culture", "develop", "growth", "benefit", "satisfaction", "career", "feedback", "recognize"]
      },
      {
        id: "hr-3",
        text: "How do you ensure diversity and inclusion in hiring practices?",
        tips: ["Mention specific practices", "Bias reduction", "Inclusive job descriptions"],
        keywords: ["diversity", "inclusion", "bias", "equal", "fair", "inclusive", "hire", "represent", "equity", "practice"]
      },
      {
        id: "hr-4",
        text: "How do you measure employee satisfaction and act on the results?",
        tips: ["Discuss survey methods", "Action planning", "Follow-through"],
        keywords: ["satisfaction", "survey", "feedback", "measure", "action", "improve", "engage", "pulse", "enps", "culture"]
      }
    ]
  },
  {
    id: "customer-success",
    title: "Customer Success Manager",
    category: "non-technical",
    icon: "🤝",
    description: "Client relationships, retention, and account growth",
    questions: [
      {
        id: "cs-1",
        text: "How do you handle an unhappy customer who wants to cancel their subscription?",
        tips: ["Show empathy", "Problem-solving approach", "Retention strategies"],
        keywords: ["customer", "retain", "empathy", "listen", "solve", "value", "solution", "understand", "churn", "save"]
      },
      {
        id: "cs-2",
        text: "Describe how you onboard new customers to ensure their success.",
        tips: ["Structured process", "Clear milestones", "Proactive communication"],
        keywords: ["onboard", "success", "train", "guide", "milestone", "check", "support", "adopt", "value", "engage"]
      },
      {
        id: "cs-3",
        text: "How do you identify upsell opportunities with existing customers?",
        tips: ["Usage analysis", "Relationship building", "Timing considerations"],
        keywords: ["upsell", "opportunity", "expand", "growth", "usage", "need", "value", "relationship", "revenue", "identify"]
      },
      {
        id: "cs-4",
        text: "How do you measure customer health and predict churn?",
        tips: ["Health scores", "Leading indicators", "Proactive outreach"],
        keywords: ["health", "score", "churn", "predict", "metric", "usage", "engage", "risk", "indicator", "proactive"]
      }
    ]
  }
]

export function evaluateAnswer(answer: string, question: Question): FeedbackResult {
  const normalizedAnswer = answer.toLowerCase().trim()
  const wordCount = normalizedAnswer.split(/\s+/).filter(word => word.length > 0).length
  
  // Check if answer is too short or unclear
  if (wordCount < 15) {
    return {
      type: "unclear",
      message: "Your answer needs more detail to effectively demonstrate your knowledge.",
      suggestions: [
        "Try to provide specific examples from your experience",
        "Aim for at least 50-100 words to fully explain your point",
        "Use the STAR method: Situation, Task, Action, Result"
      ]
    }
  }

  // Count keyword matches
  const keywordMatches = question.keywords.filter(keyword => 
    normalizedAnswer.includes(keyword.toLowerCase())
  ).length

  const keywordRatio = keywordMatches / question.keywords.length

  // Evaluate based on keyword coverage and answer length
  if (keywordRatio >= 0.4 && wordCount >= 40) {
    return {
      type: "good",
      message: "Great response! You covered key concepts and provided sufficient detail.",
      suggestions: [
        "Consider adding a specific example to make it more memorable",
        "You could quantify your impact where applicable",
        "Practice delivering this answer confidently in 1-2 minutes"
      ]
    }
  } else if (keywordRatio >= 0.2 || wordCount >= 30) {
    return {
      type: "improve",
      message: "Good start, but your answer could be stronger with more relevant details.",
      suggestions: [
        `Try to incorporate concepts like: ${question.tips[0]}`,
        "Add a concrete example from your experience",
        "Structure your answer with a clear beginning, middle, and end"
      ]
    }
  } else {
    return {
      type: "unclear",
      message: "Your answer doesn't clearly address the question. Let's work on this together.",
      suggestions: [
        `Focus on: ${question.tips.join(", ")}`,
        "Start by directly answering the question, then elaborate",
        "Think about relevant experiences you can draw from"
      ]
    }
  }
}
