// This is the only file you need to edit to add links, videos, posts and certificates.
// Anything left as "" is simply not shown on the website.
window.SITE = {
  links: {
    linkedin: "https://www.linkedin.com/in/ahmad-hassan-449700238",
    github: "",     // e.g. "https://github.com/your-name"
    youtube: ""     // e.g. "https://www.youtube.com/@your-channel"
  },

  // Your Azure and Claude certificates are in index.html. Extra ones go here and appear only once they have a title.
  // kind: "claude", "seo", "azure" or "other"
  certificates: [
    { kind: "seo",    issuer: "",          title: "", date: "", url: "" }
  ],

  // Newest first. LinkedIn post: linkedin: "urn:li:ugcPost:NUMBER" (the number is in the post's address). YouTube: use the id after "watch?v=". Own file: put it in assets/videos/ (under 100 MB).
  videos: [
    { title: "Slack message to deployed software", linkedin: "urn:li:ugcPost:7539045831937712130" },
    { title: "Munshi: chat with a Poultry Farm ERP", linkedin: "urn:li:ugcPost:7536497201477349377" },
    { title: "Urdu AI sales agent on a phone call", linkedin: "urn:li:ugcPost:7535753157927403520" },
    // { title: "My first video", youtube: "VIDEO_ID", text: "Short description" },
    // { title: "Demo", file: "assets/videos/demo.mp4", text: "Short description" }
  ],

  // Articles, LinkedIn posts, discussions. Newest first.
  posts: [
    { title: "A client messages on Slack and the software updates itself", date: "Dec 2026",
      text: "A client writes a request in plain language, DeepSeek turns it into a prompt, Claude Code makes the change and it is deployed. Built to support SaaS products at eposwala.com.",
      url: "https://lnkd.in/p/gbeJ4eUd" },
    { title: "Meet Munshi: an AI brain for a Poultry Farm ERP", date: "Dec 2026",
      text: "Farm managers ask questions in plain language and get reports from the live database, using the DeepSeek API, RAG, .NET Core and SQL Server.",
      url: "https://lnkd.in/p/gYua6_Mz" },
    { title: "An AI sales agent that calls in Urdu, in my own voice", date: "Dec 2026",
      text: "Outbound calls that introduce software, handle objections and ask for a demo, using ElevenLabs, Twilio, an LLM, .NET and Azure.",
      url: "https://lnkd.in/p/g52MB354" },
    // { title: "Post title", date: "Jan 2027", text: "One or two lines.", url: "https://..." }
  ]
};
