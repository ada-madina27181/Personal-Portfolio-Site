window.portfolioContent = window.portfolioContent || {};
window.portfolioContent.resumeGame = {
  saveSchemaVersion: 1,
  hub: {
    width: 640,
    height: 460,
    fitToView: true,
    playerStart: { x: 320, y: 230 },
    obstacles: [
      { x: 445, y: 230, radius: 22 },
      { x: 400, y: 350, radius: 18 },
      { x: 240, y: 350, radius: 18 },
      { x: 195, y: 230, radius: 20 }
    ]
  },
  worldMaps: [
    {
      worldId: "education-kingdom",
      width: 920,
      height: 700,
      playerStart: { x: 145, y: 360 },
      obstacles: [
        { x: 300, y: 245, radius: 36 },
        { x: 325, y: 485, radius: 42 },
        { x: 630, y: 245, radius: 45 },
        { x: 625, y: 515, radius: 38 }
      ],
      objects: [
        { id: "education-mission-marker", kind: "challenge", challengeId: "education-milestone-order", x: 455, y: 315, label: "Milestone puzzle" },
        { id: "education-discovery-marker", kind: "discovery", x: 755, y: 485, label: "Education discoveries" },
        { id: "star-education-01", kind: "collectible", itemId: "star-education-01", x: 830, y: 125, label: "Collectible star" },
        { id: "education-return-marker", kind: "exit", x: 100, y: 560, label: "Return to hub" }
      ]
    },
    {
      worldId: "experience-world",
      width: 920,
      height: 700,
      playerStart: { x: 145, y: 360 },
      obstacles: [
        { x: 300, y: 245, radius: 38 },
        { x: 330, y: 490, radius: 43 },
        { x: 630, y: 245, radius: 45 },
        { x: 625, y: 515, radius: 38 }
      ],
      objects: [
        { id: "experience-mission-marker", kind: "challenge", challengeId: "experience-coordination", x: 455, y: 315, label: "Coordination mission" },
        { id: "experience-discovery-marker", kind: "discovery", x: 755, y: 485, label: "Experience discoveries" },
        { id: "star-experience-01", kind: "collectible", itemId: "star-experience-01", x: 830, y: 125, label: "Collectible star" },
        { id: "experience-return-marker", kind: "exit", x: 100, y: 560, label: "Return to hub" }
      ]
    },
    {
      worldId: "helping-hands-island",
      width: 920,
      height: 700,
      playerStart: { x: 145, y: 360 },
      obstacles: [
        { x: 300, y: 245, radius: 38 },
        { x: 330, y: 490, radius: 43 },
        { x: 630, y: 245, radius: 45 },
        { x: 625, y: 515, radius: 38 }
      ],
      objects: [
        { id: "volunteering-mission-marker", kind: "challenge", challengeId: "volunteering-community-mission", x: 455, y: 315, label: "Community mission" },
        { id: "volunteering-discovery-marker", kind: "discovery", x: 755, y: 485, label: "Volunteering discoveries" },
        { id: "star-helping-hands-01", kind: "collectible", itemId: "star-helping-hands-01", x: 830, y: 125, label: "Collectible star" },
        { id: "volunteering-return-marker", kind: "exit", x: 100, y: 560, label: "Return to hub" }
      ]
    },
    {
      worldId: "innovation-lab",
      width: 980,
      height: 700,
      playerStart: { x: 145, y: 360 },
      obstacles: [
        { x: 270, y: 245, radius: 40 },
        { x: 390, y: 500, radius: 45 },
        { x: 650, y: 500, radius: 42 },
        { x: 780, y: 235, radius: 45 }
      ],
      objects: [
        { id: "logic-gates-marker", kind: "challenge", challengeId: "project-logic-gates-inputs", x: 420, y: 295, label: "Logic Gates" },
        { id: "hour-of-ai-marker", kind: "challenge", challengeId: "project-hour-of-ai-sequence", x: 590, y: 385, label: "Hour of AI" },
        { id: "robotics-marker", kind: "challenge", challengeId: "project-robotics-route", x: 775, y: 310, label: "Robotics" },
        { id: "projects-discovery-marker", kind: "discovery", x: 810, y: 565, label: "Project discoveries" },
        { id: "star-innovation-01", kind: "collectible", itemId: "star-innovation-01", x: 865, y: 115, label: "Collectible star" },
        { id: "innovation-return-marker", kind: "exit", x: 100, y: 560, label: "Return to hub" }
      ]
    },
    {
      worldId: "skills-galaxy",
      width: 920,
      height: 700,
      playerStart: { x: 145, y: 360 },
      obstacles: [
        { x: 300, y: 245, radius: 36 },
        { x: 325, y: 485, radius: 42 },
        { x: 630, y: 245, radius: 45 },
        { x: 625, y: 515, radius: 38 }
      ],
      objects: [
        { id: "skills-mission-marker", kind: "challenge", challengeId: "skills-match", x: 455, y: 315, label: "Skill constellation" },
        { id: "skills-discovery-marker", kind: "discovery", x: 755, y: 485, label: "Skills discoveries" },
        { id: "star-skills-01", kind: "collectible", itemId: "star-skills-01", x: 830, y: 125, label: "Collectible star" },
        { id: "skills-return-marker", kind: "exit", x: 100, y: 560, label: "Return to hub" }
      ]
    }
  ],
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
      gallery: [
        { src: "./assets/images/game/education-1.jpg", alt: "Presenting a slide about Ebru, the traditional Turkish art of paper marbling" },
        { src: "./assets/images/game/education-2.jpg", alt: "Studying on a laptop beside a large window on campus" },
        { src: "./assets/images/game/education-3.jpg", alt: "A campus building lit up at night" }
      ],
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
      gallery: [
        { src: "./assets/images/game/experience-1.jpg", alt: "Team members standing in front of an Organizational Behaviour presentation" },
        { src: "./assets/images/game/experience-2.jpg", alt: "A mental health awareness table at a Student Success Community event" },
        { src: "./assets/images/game/experience-3.jpg", alt: "Team members together at a café" }
      ],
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
      gallery: [
        { src: "./assets/images/game/volunteering-1.jpg", alt: "Volunteers in purple jackets holding a hand-painted Marathon sign" },
        { src: "./assets/images/game/volunteering-2.jpg", alt: "A large group of Baku Marathon volunteers in purple jackets and caps" },
        { src: "./assets/images/game/volunteering-3.jpg", alt: "A group of volunteers wearing badges and lanyards at an event" }
      ],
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
      gallery: [
        { src: "./assets/images/game/innovation-1.jpg", alt: "Writing Logic Gates on a whiteboard during the logic gates project" },
        { src: "./assets/images/game/innovation-2.jpg", alt: "A selfie with students holding certificates after the Hour of AI session" },
        { src: "./assets/images/game/innovation-3.jpg", alt: "A team programming a line-following robot" }
      ],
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
      gallery: [
        { src: "./assets/images/game/skills-1.jpg", alt: "A laptop showing code on a desk" },
        { src: "./assets/images/game/skills-2.jpg", alt: "A laptop with graphs beside a notebook of formulas and a calculator" },
        { src: "./assets/images/game/skills-3.jpg", alt: "Students discussing ideas around a table" }
      ],
      gate: { x: 115, y: 160 },
      discoveryIds: [
        "skills-technical-skills",
        "skills-communication-collaboration",
        "skills-organization-leadership",
        "skills-personal-skills",
        "skills-languages"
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
        { entryId: "student-success-community", detailIndex: 1 },
        { entryId: "speak-up", detailIndex: 4 },
        { entryId: "speak-up", detailIndex: 5 }
      ]
    },
    {
      id: "volunteering-community-mission",
      zone: "volunteering",
      worldId: "helping-hands-island",
      type: "community-mission",
      matches: [
        { entryId: "birge-addim", field: "role", statusField: "status" },
        { entryId: "ada-english-olympiad", field: "role" },
        { entryId: "baku-marathon", field: "role" },
        { entryId: "riib", field: "role" }
      ]
    },
    {
      id: "project-logic-gates-inputs",
      zone: "projects",
      worldId: "innovation-lab",
      projectId: "logic-gates",
      type: "logic-gates",
      rounds: [
        { gate: "AND", inputs: [1, 1], targetOutput: 1 },
        { gate: "OR", inputs: [0, 0], targetOutput: 0 },
        { gate: "NOT", inputs: [0], targetOutput: 1 }
      ]
    },
    {
      id: "project-hour-of-ai-sequence",
      zone: "projects",
      worldId: "innovation-lab",
      projectId: "hour-of-ai",
      type: "sequence",
      steps: ["Collect examples", "Find patterns", "Make a prediction"]
    },
    {
      id: "project-robotics-route",
      zone: "projects",
      worldId: "innovation-lab",
      projectId: "robotics",
      type: "robot-route",
      grid: { columns: 5, rows: 4, start: { x: 0, y: 3 }, goal: { x: 4, y: 0 } },
      blockedCells: [{ x: 1, y: 2 }, { x: 2, y: 2 }, { x: 3, y: 2 }],
      route: ["up", "up", "up", "right", "right", "right", "right"]
    },
    {
      id: "skills-match",
      zone: "skills",
      worldId: "skills-galaxy",
      type: "skill-match",
      matches: [
        { situation: "Writing a small script", categoryId: "technical-skills", item: "Python" },
        { situation: "Sharing ideas clearly", categoryId: "communication-collaboration", item: "Communication" },
        { situation: "Planning when tasks need to be done", categoryId: "organization-leadership", item: "Time Management" },
        { situation: "Considering several possible solutions", categoryId: "personal-skills", item: "Critical Thinking" }
      ]
    }
  ]
};
