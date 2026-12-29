/* =====================================================================
   EDIT YOUR PORTFOLIO HERE. This is the only file you need for text.

   HOW TO EDIT
   - Change text:   edit the words between the "quotes".
   - Add an item:   copy a whole block from { to }, paste it below, edit it.
   - Remove:        delete the whole block from { to },
   - Hide a section: empty its list, for example   certifications: [],
   - Keep the comma after every line and block.
   - To use a " inside text, write \"

   FILES (all live in the "public" folder)
   - New resume:  replace public/resume.pdf, keeping the same name.
   - Your photo:  add public/profile.jpg, then set photo: "/profile.jpg"
   - Images:      add the file to public, then write its path as "/name.png"

   Colors and animation speed are at the top of style.css.
   ===================================================================== */

export const content = {
  settings: {
    animations: true, // false = no moving background
    selfTest: true, // false = remove the live self-test
  },

  personal: {
    name: "Pawan Rewatkar",
    title: "Senior QA Engineer",
    headline: "I test websites and applications, and build tools that cut manual testing effort.",
    location: "Nagpur, Maharashtra, India",
    photo: "/avatar.svg",
    photoAlt: "Illustrated avatar of Pawan Rewatkar",
    resume: "/resume.pdf",
  },

  // To hide your phone number, delete the "Phone" line.
  contact: [
    { label: "Email", text: "pawanrewatkar28@gmail.com", link: "mailto:pawanrewatkar28@gmail.com" },
    { label: "Phone", text: "+91 70205 62184", link: "tel:+917020562184" },
    { label: "LinkedIn", text: "Pawan Rewatkar", link: "https://www.linkedin.com/in/pawan-rewatkar-90a492208/" },
    { label: "GitHub", text: "pawanrewatkar", link: "https://github.com/pawanrewatkar" },
  ],

  // Each line in quotes is one paragraph.
  about: [
    "I have 6+ years of experience in manual and automation testing of web, mobile and API applications, across e-commerce, trading, HRM and recovery-center websites.",
    "I work with Selenium WebDriver, Java, TestNG and Maven, and I test for function, regression, accessibility, data accuracy and cross-browser behavior. When a manual check keeps repeating, I look for a way to automate it. That is how the tools below started.",
  ],

  // statusColor can be "green", "amber" or "blue".
  // image, imageAlt, link, linkText and note are optional: use "" to leave one out.
  // details: add or remove rows as you like.
  tools: [
    {
      name: "QA Pilot AI",
      status: "In development",
      statusColor: "amber",
      summary: "An AI-assisted QA platform I'm building to automate website testing. Features are still being added and refined.",
      image: "/qa-pilot-ai.png",
      imageAlt: "QA Pilot AI dashboard showing test runs, pass and fail counts, and bug severity",
      details: [
        { label: "Runs", text: "Playwright tests on websites" },
        { label: "Creates", text: "Test cases and bug reports in standard formats" },
        { label: "Exports", text: "Excel and PDF" },
      ],
      link: "",
      linkText: "",
      note: "",
    },
    {
      name: "Website Health Analyzer",
      status: "In active development",
      statusColor: "amber",
      summary: "Paste a URL and it checks the page in a real browser on desktop, mobile and iPad. Every issue comes with an annotated screenshot, a plain-English description and a priority.",
      image: "/health-analyzer.png",
      imageAlt: "Website Health Analyzer page speed screen with a field to enter a website address",
      details: [
        { label: "Checks", text: "Page speed, UI, broken links and WCAG 2.2 accessibility" },
        { label: "Compares", text: "Live pages with Figma, Google Docs, Word or a reference page" },
        { label: "Exports", text: "Excel, PDF and PowerPoint" },
        { label: "Built with", text: "Next.js, TypeScript, Playwright, axe-core" },
        { label: "Benefit", text: "Hours of manual checking per site become a run of about a minute" },
      ],
      link: "https://websitehealthcheck.vercel.app/",
      linkText: "Visit Website Health Analyzer",
      note: "Sign-in required. Access is limited to approved users.",
    },
    {
      name: "Website Change Monitor",
      status: "Runs locally",
      statusColor: "blue",
      summary: "Visual and content regression testing for multiple websites. It saves a baseline, then flags only the changes a visitor can actually see.",
      image: "/change-monitor.png",
      imageAlt: "Website Change Monitor dashboard listing monitored websites, their baselines and upcoming scheduled runs",
      details: [
        { label: "Checks", text: "Text, headings, buttons, links, images, layout and broken pages" },
        { label: "Filters", text: "Hidden text, popups, video frames and rotating phone numbers" },
        { label: "Reports", text: "Side-by-side highlighted screenshots, PDF, Excel and email" },
        { label: "Built with", text: "Playwright" },
        { label: "Benefit", text: "One click, or a schedule, replaces hours of page-by-page checking" },
      ],
      link: "",
      linkText: "",
      note: "",
    },
    {
      name: "SnapShare",
      status: "In use at my organization",
      statusColor: "green",
      summary: "A Chrome extension for screenshots and screen recording. I built it because free tools limited our captures, let share links expire, and missed pop-ups and pages with DevTools open.",
      image: "",
      imageAlt: "",
      details: [
        { label: "Captures", text: "Visible area, selection, full page, pop-ups, app window or whole screen" },
        { label: "Shares", text: "Uploads to your own Google Drive and gives you a link" },
        { label: "Built with", text: "Manifest V3, React, TypeScript, Tailwind CSS, Google Drive API, Vercel, Upstash Redis" },
        { label: "Benefit", text: "No monthly capture limit and no recording length limit" },
      ],
      link: "https://snapshare-site.vercel.app/",
      linkText: "Visit the SnapShare site",
      note: "Access is limited to approved users.",
    },
  ],

  ai: {
    intro: "I use Claude and ChatGPT to get more done in testing and to raise its standard.",
    items: [
      { title: "Test cases and scenarios", text: "Generating test cases and identifying scenarios to cover." },
      { title: "Test data", text: "Creating data for the cases I need to run." },
      { title: "Test scripts", text: "Getting assistance while writing automation scripts." },
      { title: "Playwright with Claude Code", text: "Building Playwright automation with AI-assisted development." },
    ],
  },

  // projects: each one has a name and text. points: one line per bullet.
  experience: [
    {
      company: "Arista Systems Private Limited",
      place: "Nagpur",
      role: "Senior QA Engineer",
      dates: "Nov 2023 – Present",
      projects: [
        { name: "E-commerce websites (Shopify and BigCommerce)", text: "Rebecca Taylor, Haloluxe, Bonton, Glendale, Drill Dojo, Predatoryfins" },
        { name: "Recovery-center websites (one client, five sites)", text: "Avisa Recovery, Calusa Recovery, Relevance Recovery, HU Center, Healing Us" },
      ],
      points: [
        "Develop and maintain Selenium WebDriver scripts with Java, TestNG, Maven and POM for critical e-commerce workflows.",
        "Create and run functional and regression test cases, and track defects in ClickUp.",
        "Perform UI, cross-browser, database and accessibility testing.",
        "Built my own QA tools to reduce manual testing effort.",
      ],
    },
    {
      company: "Pulse solution",
      place: "Ranchi",
      role: "Software Test Engineer",
      dates: "Feb 2023 – Aug 2023",
      projects: [
        { name: "Trading application", text: "Manual testing of portfolio management and investment workflows" },
        { name: "E-commerce application", text: "Manual and automation testing of label printing and order processing" },
      ],
      points: [
        "Ran functional and regression tests for data accuracy and system stability.",
        "Developed automated test scripts to validate key features.",
      ],
    },
    {
      company: "Kumar IT Solutions",
      place: "Pune",
      role: "QA Engineer",
      dates: "Jun 2020 – Feb 2023",
      projects: [
        { name: "HRM/BPM application", text: "Manual and automation testing of payroll, inventory, purchase orders and asset management" },
      ],
      points: [
        "Validated data across workflows using MySQL.",
        "Used Selenium with Java for automation testing, and documented stable test cases.",
        "Worked with developers and business analysts on releases.",
      ],
    },
  ],

  // items = regular skills. working = shown as "working knowledge".
  skills: [
    { group: "Automation", items: ["Selenium WebDriver", "Java", "TestNG", "Maven", "Page Object Model"], working: [] },
    { group: "Manual testing", items: ["Functional", "Regression", "Cross-browser", "Black-box"], working: ["White-box"] },
    { group: "API testing", items: ["Postman"], working: ["Rest Assured"] },
    { group: "Accessibility", items: ["NVDA"], working: ["Level Access"] },
    { group: "Database", items: ["SQL", "MySQL"], working: [] },
    { group: "AI-assisted QA", items: ["Claude", "ChatGPT", "Playwright with Claude Code"], working: [] },
    { group: "Delivery", items: ["Jira", "ClickUp", "Asana", "GitHub", "Agile/Scrum"], working: ["Jenkins"] },
    { group: "Web", items: ["HTML", "CSS"], working: [] },
  ],

  // file and link are optional: use "" to leave one out.
  certifications: [
    {
      name: "Gen AI for QA: Playwright, Copilot & Claude Code",
      issuer: "Udemy",
      date: "Dec 2026",
      file: "/certificate-genai-qa.pdf",
      link: "https://ude.my/UC-e6b19abb-2766-4040-bd65-710efa8488f7",
    },
  ],

  education: [{ name: "Bachelor of Engineering (B.E.)", place: "Nagpur University", date: "2018" }],

  languages: ["English", "Hindi", "Marathi"],
};
