export const AI_PROGRAMME_PATH = "/programme/parenting-in-the-age-of-ai"
export const AI_PROGRAMME_ACCESS_PATH = `${AI_PROGRAMME_PATH}#access`
export const TECH_SAVVY_PROGRAMME_PATH = "/programme"

export const programmeNavLinks = [
  {
    href: AI_PROGRAMME_PATH,
    label: "Parenting in the Age of AI",
  },
  {
    href: TECH_SAVVY_PROGRAMME_PATH,
    label: "Parenting the Tech-Savvy Child",
  },
]

export const aiProgramme = {
  title: "Parenting in the Age of AI",
  duration: "4 weeks · 8 modules",
  startDate: "Starts Tuesday, 19 January 2027",
  description:
    "A practical, expert-led programme helping parents understand artificial intelligence, navigate its challenges and opportunities, and prepare their children for a rapidly changing world.",
  modules: [
    {
      number: "01",
      title: "Understanding AI",
      description:
        "An accessible introduction to artificial intelligence, how it works and where children are already encountering it. Exploring what the AI revolution means for childhood, family life and the future.",
    },
    {
      number: "02",
      title: "AI and Parenting",
      description:
        "How AI is changing the experience of growing up and raising children. Understanding the opportunities, challenges and new parenting decisions emerging in an AI-driven world.",
    },
    {
      number: "03",
      title: "AI and Education",
      description:
        "How AI is transforming education, homework and learning. Exploring the implications for creativity, independent thinking, academic development and the future of schooling.",
    },
    {
      number: "04",
      title: "AI Companions",
      description:
        "Understanding children’s growing relationships with AI chatbots, virtual friends and digital companions. Exploring emotional attachment, social development and the importance of real human connections.",
    },
    {
      number: "05",
      title: "Truth and Trust",
      description:
        "Helping children navigate a world of AI-generated content, deepfakes and misinformation. Developing the judgement to recognise uncertainty, bias and missing context, even when parts of a claim are accurate.",
    },
    {
      number: "06",
      title: "Safety and Privacy",
      description:
        "Understanding the risks associated with AI, including personal data, inappropriate content, manipulation and online exploitation. Practical guidance on protecting children and establishing appropriate safeguards.",
    },
    {
      number: "07",
      title: "Future of Work",
      description:
        "Exploring how artificial intelligence is changing tasks across careers, professions and workplaces. Understanding the skills that will help children adapt as work continues to change.",
    },
    {
      number: "08",
      title: "Ready for an AI World",
      description:
        "Preparing children to thrive in a world shaped by artificial intelligence. Building confidence, resilience, creativity, emotional intelligence and the human skills that technology cannot replace.",
    },
  ],
  sessions: [
    {
      when: "Tuesday, 19 January 2027 at 7:00pm Ireland time",
      modules: "Understanding AI and AI and Parenting",
    },
    {
      when: "Tuesday, 26 January 2027 at 7:00pm Ireland time",
      modules: "AI and Education and AI Companions",
    },
    {
      when: "Tuesday, 2 February 2027 at 7:00pm Ireland time",
      modules: "Truth and Trust and Safety and Privacy",
    },
    {
      when: "Tuesday, 9 February 2027 at 7:00pm Ireland time",
      modules: "Future of Work and Ready for an AI World",
    },
  ],
}
