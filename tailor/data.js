/* Master resume. Every fact the tailor can use lives here. Edit this file to update the resume;
   the tailor only reorders, selects and (with an AI key) rewords these facts. */
window.RESUME = {
  name: "Visist Tallam",
  headline: "AI & Data Engineer",
  contact: {
    phone: "+91 63010 56151",
    email: "visist.tallam@gmail.com",
    linkedin: "linkedin.com/in/visist-tallam",
    github: "github.com/21f2001553",
    portfolio: "21f2001553.github.io/portfolio",
    location: "Hyderabad, India"
  },
  summary: "AI & Data Engineer with hands-on experience building Python data pipelines, machine learning and NLP workflows, document intelligence and LLM-powered automation. Experienced in extracting and validating structured data from PDFs, websites and business documents, building OCR and LayoutLM workflows, and shipping REST APIs with FastAPI and Next.js. Published IEEE research on machine learning for stock-market prediction. BS in Data Science and Applications from IIT Madras.",
  skills: [
    { group: "Languages & Databases", items: ["Python", "SQL", "PostgreSQL"] },
    { group: "Data Engineering", items: ["Data Pipelines", "ETL", "Data Collection", "Data Transformation", "Data Integration", "Information Extraction"] },
    { group: "Data Quality & Analytics", items: ["Data Cleaning", "Data Validation", "Data Quality", "Data Processing"] },
    { group: "AI / Machine Learning", items: ["Machine Learning", "NLP", "Named Entity Recognition", "LLMs", "Generative AI", "OCR", "LayoutLM", "Hugging Face", "spaCy", "scikit-learn", "TensorFlow", "Pose Estimation"] },
    { group: "Backend & Web", items: ["FastAPI", "Flask", "REST APIs", "Next.js", "React Native", "Expo", "Cloudflare Workers"] },
    { group: "Cloud & Tools", items: ["Azure", "Docker", "Git", "Grafana", "Vercel"] },
    { group: "Leadership", items: ["Team Leadership", "Mentoring", "Stakeholder Communication", "Project Coordination"] }
  ],
  experience: [
    {
      role: "AI Data Engineer & Team Lead", org: "Geodisha.AI", location: "Hyderabad", dates: "Jan 2026 – Present", tags: ["data", "ai", "lead"],
      bullets: [
        "Built and maintained scalable data pipelines that collect and extract structured information from educational PDFs, websites and government data sources.",
        "Developed Python data processing and validation workflows that improved data accuracy, consistency and quality.",
        "Fine-tuned classification and Named Entity Recognition (NER) models with spaCy and scikit-learn to automate data extraction and categorization.",
        "Established data quality checks and coordinated validation across large-scale datasets.",
        "Led and coordinated 20+ interns and validation associates across data collection, quality assurance and workflow execution, training 17+ of them."
      ]
    },
    {
      role: "AI Engineer | Full-Stack Developer Intern", org: "Ominaya Technologies", location: "Mysore", dates: "Apr 2025 – Jul 2026", tags: ["ai", "web"],
      bullets: [
        "Developed AI document intelligence solutions using LayoutLM, Hugging Face, OCR and NLP for Bills of Entry, invoices and trade documents.",
        "Built end-to-end pipelines that extract, validate and transform document data into structured JSON for customs and logistics workflows.",
        "Designed and integrated REST APIs with FastAPI and Next.js to support scalable document automation platforms."
      ]
    },
    {
      role: "Regional Coordinator – Andhra Pradesh & Telangana", org: "IIT Madras (Kanha House)", location: "Hybrid", dates: "Oct 2024 – Jul 2025", tags: ["lead"],
      bullets: [
        "Led learner engagement and onboarding across Andhra Pradesh and Telangana for the IIT Madras BS program.",
        "Organized mentorship sessions, networking events and community activities that raised learner participation.",
        "Worked with student leadership teams and stakeholders on communication, outreach and academic support."
      ]
    },
    {
      role: "AI Data Engineer Intern", org: "MindGraph Technology", location: "Hyderabad", dates: "Oct 2024 – Mar 2025", tags: ["data", "ai"],
      bullets: [
        "Developed AI data pipelines to classify and extract information from semi-structured business documents.",
        "Combined document parsing, NLP, regex and NER to improve document categorization and data mapping accuracy.",
        "Streamlined extraction and validation workflows and improved labeling quality across large document datasets used by downstream ML systems."
      ]
    }
  ],
  projects: [
    {
      name: "TradeFlow AI – Automated Bill of Entry Processing", tech: "OCR, LayoutLM, NLP, FastAPI", tags: ["ai", "data"],
      bullets: [
        "Built a document intelligence system using OCR, LayoutLM and NLP to classify and extract data from Bills of Entry, invoices and trade documents.",
        "Automated the conversion of unstructured customs documents into structured JSON, improving processing speed and accuracy."
      ]
    },
    {
      name: "Yaad Karo – Household Reminder App", tech: "Expo, React Native, Cloudflare Workers, AES-256-GCM", tags: ["web"],
      bullets: [
        "Shipped a free, private reminder app for Indian households (insurance, licences, recharges, medicines) from one Expo codebase for Android, iOS and the web.",
        "Added email and calendar alerts, an end-to-end encrypted family list (AES-256-GCM) and 11 languages, served by Cloudflare Workers."
      ]
    },
    {
      name: "AlignIQ – Posture Screening & Physio Care (upcoming)", tech: "Pose Estimation, LLMs, Next.js, Vercel", tags: ["ai", "web"],
      bullets: [
        "Building a posture screening platform that combines phone-based pose estimation, at-home tests and an LLM intake conversation with doctor review and video consults."
      ]
    },
    {
      name: "TechGro-Mart – Grocery Management Platform", tech: "Full-stack, RBAC", tags: ["web"],
      bullets: [
        "Built a multi-role grocery platform covering inventory, orders and admin workflows, with role-based access control and real-time stock tracking."
      ]
    }
  ],
  publications: [
    { title: "Stock Market Trend Prediction using Sentiment Analysis", venue: "IEEE ICDSAAI", text: "Combined sentiment analysis with market indicators to predict stock trends." },
    { title: "ML-Driven Stop-Loss Optimization for NSE", venue: "IEEE ICMSCI", text: "Regression and classification strategies to optimize stop-loss decisions in NSE markets." }
  ],
  education: [
    { degree: "BS in Data Science and Applications", school: "Indian Institute of Technology, Madras", dates: "2026" },
    { degree: "B.Sc. Computer Science", school: "Yogi Vemana University", dates: "2023" }
  ],
  certifications: [
    "CCAF: Anthropic Claude Certified Architect – Foundations",
    "AI-102: Microsoft Azure AI Engineer Associate",
    "DP-100: Microsoft Azure Data Scientist Associate",
    "AI-900: Microsoft Azure AI Fundamentals",
    "AZ-900: Microsoft Azure Fundamentals",
    "TensorFlow Developer Certificate",
    "Deep Learning Specialization (Coursera)"
  ],
  achievements: [
    "Selected for Google ML Bootcamp India",
    "IEEE conference author (2 publications)",
    "AWS Machine Learning Scholar",
    "Qualified JEE Main & JEE Advanced",
    "State-level fencing bronze medalist"
  ],
  languages: "English (Professional), Hindi (Professional), Telugu (Native)"
};
