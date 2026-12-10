window.portfolioContent = window.portfolioContent || {};
window.portfolioContent.resumeGame = {
  saveSchemaVersion: 1,
  hub: {
    width: 640,
    height: 460,
    fitToView: true,
    playerStart: { x: 320, y: 230 },
    obstacles: [
      { x: 320, y: 175, radius: 18 },
      { x: 445, y: 230, radius: 22 },
      { x: 400, y: 350, radius: 18 },
      { x: 240, y: 350, radius: 18 },
      { x: 195, y: 230, radius: 20 }
    ]
  },
  collectibles: [
    { id: "star-education-01", worldId: "education-kingdom" },
    { id: "star-experience-01", worldId: "experience-world" },
    { id: "star-helping-hands-01", worldId: "helping-hands-island" },
    { id: "star-innovation-01", worldId: "innovation-lab" },
    { id: "star-skills-01", worldId: "skills-galaxy" }
  ],
  worlds: [
    {
      id: "education-kingdom",
      zone: "education",
      title: "Education Kingdom",
      badgeId: "badge-education-kingdom",
      gate: { x: 320, y: 105 },
      discoveryIds: [
        "education-secondary-school-no-39",
        "education-ada-english-preparatory-program",
        "education-ada-university-education"
      ],
      challengeIds: ["education-milestone-order"]
    },
    {
      id: "experience-world",
      zone: "experience",
      title: "Experience World",
      badgeId: "badge-experience-world",
      gate: { x: 525, y: 160 },
      discoveryIds: [
        "experience-student-success-community",
        "experience-speak-up",
        "experience-private-tutor-mathematics-informatics"
      ],
      challengeIds: ["experience-coordination"]
    },
    {
      id: "helping-hands-island",
      zone: "volunteering",
      title: "Helping Hands Island",
      badgeId: "badge-helping-hands-island",
      gate: { x: 450, y: 350 },
      discoveryIds: [
        "volunteering-birge-addim",
        "volunteering-ada-english-olympiad",
        "volunteering-baku-marathon",
        "volunteering-riib"
      ],
      challengeIds: ["volunteering-community-mission"]
    },
    {
      id: "innovation-lab",
      zone: "projects",
      title: "Innovation Lab",
      badgeId: "badge-innovation-lab",
      gate: { x: 190, y: 350 },
      discoveryIds: [
        "project-logic-gates",
        "project-hour-of-ai",
        "project-robotics"
      ],
      challengeIds: [
        "project-logic-gates-inputs",
        "project-hour-of-ai-sequence",
        "project-robotics-route"
      ]
    },
    {
      id: "skills-galaxy",
      zone: "skills",
      title: "Skills Galaxy",
      badgeId: "badge-skills-galaxy",
      gate: { x: 115, y: 160 },
      discoveryIds: [
        "skills-technical-skills",
        "skills-communication-collaboration",
        "skills-organization-leadership",
        "skills-personal-skills",
        "skills-languages",
        "skills-areas-of-interest"
      ],
      challengeIds: ["skills-match"]
    }
  ],
  discoveries: [
    { id: "education-secondary-school-no-39", zone: "education", source: "education", entryId: "secondary-school-no-39" },
    { id: "education-ada-english-preparatory-program", zone: "education", source: "education", entryId: "ada-english-preparatory-program" },
    { id: "education-ada-university-education", zone: "education", source: "education", entryId: "ada-university-education" },
    { id: "experience-student-success-community", zone: "experience", source: "experience", entryId: "student-success-community" },
    { id: "experience-speak-up", zone: "experience", source: "experience", entryId: "speak-up" },
    { id: "experience-private-tutor-mathematics-informatics", zone: "experience", source: "experience", entryId: "private-tutor-mathematics-informatics" },
    { id: "volunteering-birge-addim", zone: "volunteering", source: "volunteering", entryId: "birge-addim" },
    { id: "volunteering-ada-english-olympiad", zone: "volunteering", source: "volunteering", entryId: "ada-english-olympiad" },
    { id: "volunteering-baku-marathon", zone: "volunteering", source: "volunteering", entryId: "baku-marathon" },
    { id: "volunteering-riib", zone: "volunteering", source: "volunteering", entryId: "riib" },
    { id: "project-logic-gates", zone: "projects", source: "resumeProjects", entryId: "logic-gates" },
    { id: "project-hour-of-ai", zone: "projects", source: "resumeProjects", entryId: "hour-of-ai" },
    { id: "project-robotics", zone: "projects", source: "resumeProjects", entryId: "robotics" },
    { id: "skills-technical-skills", zone: "skills", source: "skills", entryId: "technical-skills" },
    { id: "skills-communication-collaboration", zone: "skills", source: "skills", entryId: "communication-collaboration" },
    { id: "skills-organization-leadership", zone: "skills", source: "skills", entryId: "organization-leadership" },
    { id: "skills-personal-skills", zone: "skills", source: "skills", entryId: "personal-skills" },
    { id: "skills-languages", zone: "skills", source: "skills", entryId: "languages" },
    { id: "skills-areas-of-interest", zone: "skills", source: "skills", entryId: "areas-of-interest" }
  ],
  challenges: [
    { id: "education-milestone-order", zone: "education", worldId: "education-kingdom", type: "sequence" },
    {
      id: "experience-coordination",
      zone: "experience",
      worldId: "experience-world",
      type: "coordination",
      matches: [
        { entryId: "private-tutor-mathematics-informatics", detailIndex: 0 },
        { entryId: "private-tutor-mathematics-informatics", detailIndex: 1 },
        { entryId: "student-success-community", detailIndex: 0 },
        { entryId: "student-success-community", detailIndex: 1 },
        { entryId: "speak-up", detailIndex: 4 },
        { entryId: "speak-up", detailIndex: 5 }
      ]
    },
    { id: "volunteering-community-mission", zone: "volunteering", worldId: "helping-hands-island", type: "community-mission" },
    { id: "project-logic-gates-inputs", zone: "projects", worldId: "innovation-lab", projectId: "logic-gates", type: "logic-gates" },
    { id: "project-hour-of-ai-sequence", zone: "projects", worldId: "innovation-lab", projectId: "hour-of-ai", type: "sequence" },
    { id: "project-robotics-route", zone: "projects", worldId: "innovation-lab", projectId: "robotics", type: "robot-route" },
    { id: "skills-match", zone: "skills", worldId: "skills-galaxy", type: "skill-match" }
  ]
};
