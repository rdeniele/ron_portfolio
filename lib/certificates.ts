const claude101 = {
  title: "Claude 101",
  issuer: "Claude Academy",
  date: "Dec 20, 2026",
  file: "claude-101.pdf",
  verification: "https://academy.claude.com/verify/6a011cb0d594e95bc1384cb6c0fd1a30",
};

const sharedBadges = [
  {
    title: "Introduction to Claude Cowork",
    issuer: "Claude Academy",
    date: "Dec 20, 2026",
    file: "claude-cowork.pdf",
    verification: "https://academy.claude.com/verify/6384930112fa4e4e005c452c8d1aa3aa",
  },
  claude101,
];

export const certificates = {
  dev: [
    {
      title: "Claude Code 101",
      issuer: "Claude Academy",
      date: "Dec 20, 2026",
      file: "claude-code-101.pdf",
      verification: "https://academy.claude.com/verify/36cc5d46dfa7cb79004fdbedaad8a25e",
    },
    ...sharedBadges,
    { title: "n8n Course: No Code AI Agent Builder", issuer: "Simplilearn SkillUp", date: "May 12, 2026", file: "n8n.png" },
    { title: "Joining Data with pandas", issuer: "DataCamp", date: "Jul 4, 2025", file: "datacamp_joining_data_with_pandas.pdf" },
    { title: "Data Manipulation with pandas", issuer: "DataCamp", date: "Apr 16, 2025", file: "datacamp_data_manipulation_with_pandas.pdf" },
    { title: "Intermediate Python", issuer: "DataCamp", date: "Mar 29, 2025", file: "datacamp_intermediate_python.pdf" },
    { title: "Introduction to Python", issuer: "DataCamp", date: "Oct 15, 2024", file: "datacamp_introduction_to_python.pdf" },
  ],
  art: [
    { title: "Graphic Design Essentials", issuer: "Canva", date: "Oct 24, 2025", file: "canva.pdf" },
    ...sharedBadges,
  ],
  video: sharedBadges,
};
