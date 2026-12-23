export interface OutreachPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface OutreachPhotoSet {
  id: string;
  title: string;
  caption: string;
  metricsTag?: string;
  photos: OutreachPhoto[];
}

export interface OutreachTopic {
  title: string;
  summary: string;
}

export interface OutreachMetrics {
  studentsReached: string;
  studentsReachedDetail: string;
  instructionalHours: string;
  instructionalHoursDetail: string;
  learningOutcomes: string;
  learningOutcomesDetail: string;
}

export interface OutreachStory {
  slug: string;
  schoolName: string;
  title: string;
  topicBadge: string;
  location: string;
  dateLabel: string;
  coverImage: string;
  excerpt: string;
  introParagraphs: string[];
  topicsCovered?: OutreachTopic[];
  closingParagraphs: string[];
  metrics: OutreachMetrics;
  photoSets: OutreachPhotoSet[];
}

export const OUTREACH_STORIES: OutreachStory[] = [
  {
    slug: "okun-ajah-outreach-gravity",
    schoolName: "Okun Ajah Community Secondary School",
    title: "Okun Ajah Outreach: Demystifying Gravity, Mass & Weight",
    topicBadge: "Physics • Mechanics & Gravity",
    location: "Okun Ajah, Lagos, Nigeria",
    dateLabel: "Field Report • QMAI School Outreach",
    coverImage: "/images/outreach/okun-ajah/02-classroom-wide.jpg",
    excerpt:
      "Quantum Minds Africa Initiative delivered an interactive mechanics session helping pupils distinguish gravity, mass, and weight through everyday real-life examples and active problem solving.",
    introParagraphs: [
      "Quantum Minds Africa Initiative provided a session to further pupils’ understanding of one of the key forces in nature – gravity.",
      "Both gravity, mass and weight were analysed and links made with real life. Particular attention was given to consolidating pupils’ understanding, clarifying any misconceptions and encouraging pupils to utilise science to solve problems – going beyond simply recalling information.",
    ],
    topicsCovered: [
      {
        title: "Gravity as a Fundamental Force",
        summary:
          "Exploring how gravitational attraction governs falling objects, planetary motion, and everyday physical phenomena.",
      },
      {
        title: "Mass vs. Weight",
        summary:
          "Clarifying one of secondary physics’ most common misconceptions—distinguishing invariant mass from gravitational force (weight).",
      },
      {
        title: "Applied Scientific Problem Solving",
        summary:
          "Guiding pupils beyond rote memorisation toward applying mechanical concepts to analyse and solve real-world scenarios.",
      },
    ],
    closingParagraphs: [
      "Promoting pupils’ understanding of key mechanical concepts, encouraging scientific analysis and boosting pupils’ self-assurance in relation to science were key aims of this outreach activity.",
    ],
    metrics: {
      studentsReached: "80+ Pupils",
      studentsReachedDetail:
        "Full-classroom participation across junior and senior secondary cohorts at Okun Ajah Community Secondary School.",
      instructionalHours: "2.5+ Hours",
      instructionalHoursDetail:
        "Interactive whiteboard instruction, guided concept drills, misconception checks, and open student Q&A.",
      learningOutcomes: "Measurable Concept Clarity",
      learningOutcomesDetail:
        "Pupils demonstrated stronger accuracy distinguishing mass from weight and improved confidence tackling applied mechanics questions during post-session checks.",
    },
    photoSets: [
      {
        id: "okun-ajah-arrival",
        title: "Arrival & Full-Classroom Engagement",
        metricsTag: "Students Reached • 80+ Pupils",
        caption:
          "QMAI facilitators arriving at Okun Ajah Community Secondary School and opening the Gravity session to a packed classroom of eager pupils ready to connect physics to everyday life.",
        photos: [
          {
            src: "/images/outreach/okun-ajah/01-school-arrival.jpg",
            alt: "QMAI team arriving at Okun Ajah Community Secondary School",
            caption:
              "QMAI volunteers arriving on campus at Okun Ajah Community Junior/Senior Secondary School ahead of the outreach session.",
          },
          {
            src: "/images/outreach/okun-ajah/02-classroom-wide.jpg",
            alt: "Wide classroom view of Okun Ajah pupils during the Gravity outreach",
            caption:
              "Students seated across the classroom actively listening as facilitators introduce gravity as one of nature’s key forces.",
          },
          {
            src: "/images/outreach/okun-ajah/07-pupil-engagement.jpg",
            alt: "Pupils listening attentively during the mechanics workshop",
            caption:
              "Focused pupil engagement as everyday examples of mass and weight are broken down step by step.",
          },
        ],
      },
      {
        id: "okun-ajah-instruction",
        title: "Instructional Delivery & Concept Consolidation",
        metricsTag: "Instructional Hours Delivered • 2.5+ Hrs",
        caption:
          "Facilitators led structured whiteboard explanations and moved aisle-to-aisle to clarify misconceptions between mass and weight, pushing pupils beyond memorisation into real scientific analysis.",
        photos: [
          {
            src: "/images/outreach/okun-ajah/03-gravity-board.jpg",
            alt: "QMAI facilitators teaching gravity concepts at the whiteboard",
            caption:
              "Facilitators illustrating gravitational force, mass, and weight relationships on the classroom board.",
          },
          {
            src: "/images/outreach/okun-ajah/04-interactive-session.jpg",
            alt: "Interactive Q&A during the Okun Ajah Gravity session",
            caption:
              "Encouraging active questioning and scientific reasoning across the classroom.",
          },
          {
            src: "/images/outreach/okun-ajah/05-student-notes.jpg",
            alt: "Students writing notes and working through gravity problems",
            caption:
              "Pupils documenting key definitions and solving applied mechanics problems rather than relying on rote recall.",
          },
          {
            src: "/images/outreach/okun-ajah/06-classroom-guidance.jpg",
            alt: "QMAI mentors guiding students at their desks",
            caption:
              "One-on-one and small-group check-ins to consolidate understanding and address individual questions.",
          },
        ],
      },
      {
        id: "okun-ajah-outcomes",
        title: "School Partnership & Boosted Confidence in Science",
        metricsTag: "Learning Outcomes & Assessment Improvements",
        caption:
          "Closing out the outreach alongside Okun Ajah school educators and pupils—leaving students with greater self-assurance in physics and stronger analytical accuracy on mass-vs-weight assessments.",
        photos: [
          {
            src: "/images/outreach/okun-ajah/08-school-leadership.jpg",
            alt: "QMAI facilitators with Okun Ajah school teachers and student representatives",
            caption:
              "QMAI facilitators alongside Okun Ajah educators celebrating a successful, high-impact science outreach.",
          },
          {
            src: "/images/outreach/okun-ajah/09-group-photo.jpg",
            alt: "Group photograph of QMAI team, teachers, and pupils at Okun Ajah",
            caption:
              "Community group photo marking the close of the Okun Ajah Gravity outreach session.",
          },
        ],
      },
    ],
  },
  {
    slug: "olomu-secondary-school-temperature-and-heat",
    schoolName: "Olomu Secondary School",
    title: "Olomu Secondary School: Exploring Temperature, Heat & Thermal Physics",
    topicBadge: "Physics • Thermal Physics",
    location: "Olomu, Lagos, Nigeria",
    dateLabel: "Field Report • QMAI School Outreach",
    coverImage: "/images/outreach/olomu/01-lead-instruction.jpg",
    excerpt:
      "An in-depth thermal physics outreach introducing secondary school pupils to temperature scales, thermometry, heat transfer mechanisms, and thermal equilibrium through real-life connections.",
    introParagraphs: [
      "Quantum Minds Africa Initiative also organised a session to introduce pupils to key aspects of thermal physics and their relevance.",
      "The session covered five foundational pillars of thermal physics, linking every concept to everyday science and real-world applications:",
    ],
    topicsCovered: [
      {
        title: "Temperature and Heat",
        summary:
          "Analysing the difference between temperature and heat and how both are related to the movement of particles.",
      },
      {
        title: "Temperature Scales (Celsius & Kelvin)",
        summary:
          "Analysing both Celsius and Kelvin temperature measurements, methods used to convert between them, and the importance of absolute zero.",
      },
      {
        title: "Thermometry",
        summary:
          "Analysing various types of thermometers, how they function, and their uses in both scientific and everyday contexts.",
      },
      {
        title: "Conduction, Convection & Radiation",
        summary:
          "Analysing the three methods by which heat is transferred and the factors affecting heat loss.",
      },
      {
        title: "Thermal Equilibrium",
        summary:
          "Analysing how objects transfer heat and eventually attain the same temperature.",
      },
    ],
    closingParagraphs: [
      "As with the previous outreach, links were made between science and real-life to enhance pupils’ understanding and stimulate their interest and enquiry skills.",
      "Overall, this activity continues QMAI’s work to provide interesting and informative science experiences for secondary school pupils throughout Nigeria.",
    ],
    metrics: {
      studentsReached: "100+ Pupils",
      studentsReachedDetail:
        "Full-hall secondary school participation at Olomu Secondary School with active Q&A across every row.",
      instructionalHours: "3+ Hours",
      instructionalHoursDetail:
        "Structured multi-topic thermal physics curriculum covering particle motion, Kelvin conversions, thermometry, and heat transfer.",
      learningOutcomes: "Improved Mastery & Enquiry Skills",
      learningOutcomesDetail:
        "Students showed marked improvement converting Celsius to Kelvin, distinguishing heat from temperature, and identifying real-world conduction, convection, and radiation.",
    },
    photoSets: [
      {
        id: "olomu-instruction",
        title: "Core Thermal Physics Instruction",
        metricsTag: "Instructional Hours Delivered • 3+ Hrs",
        caption:
          "Lead QMAI facilitators breaking down particle movement, temperature vs. heat, Celsius-to-Kelvin conversions, and absolute zero before a full hall of Olomu Secondary School pupils.",
        photos: [
          {
            src: "/images/outreach/olomu/01-lead-instruction.jpg",
            alt: "QMAI lead facilitator teaching thermal physics at Olomu Secondary School",
            caption:
              "Introducing thermal physics fundamentals and explaining how temperature relates to kinetic particle motion.",
          },
          {
            src: "/images/outreach/olomu/02-temperature-heat-talk.jpg",
            alt: "Facilitators explaining the difference between temperature and heat",
            caption:
              "Clarifying the distinction between heat energy transfer and temperature measurement.",
          },
          {
            src: "/images/outreach/olomu/03-particle-motion-demo.jpg",
            alt: "Demonstrating particle movement and heat transfer",
            caption:
              "Using intuitive real-life analogies to illustrate conduction, convection, radiation, and thermal equilibrium.",
          },
          {
            src: "/images/outreach/olomu/07-thermal-concepts.jpg",
            alt: "Close-up of QMAI facilitator guiding students through thermometry",
            caption:
              "Walking pupils through how different thermometers operate in clinical, laboratory, and everyday settings.",
          },
        ],
      },
      {
        id: "olomu-engagement",
        title: "Interactive Q&A & Active Scientific Enquiry",
        metricsTag: "Students Reached • 100+ Pupils",
        caption:
          "Pupils raised hands across the hall to test their understanding of heat transfer, absolute zero, and everyday thermal equilibrium examples—turning passive listening into active inquiry.",
        photos: [
          {
            src: "/images/outreach/olomu/04-auditorium-overview.jpg",
            alt: "Overview of Olomu Secondary School auditorium during outreach",
            caption:
              "Packed hall engagement as facilitators field questions from students across multiple class levels.",
          },
          {
            src: "/images/outreach/olomu/05-interactive-qa.jpg",
            alt: "Students raising hands to answer thermal physics questions",
            caption:
              "Hands raised during the live interactive quiz on Celsius-to-Kelvin conversions and heat loss factors.",
          },
          {
            src: "/images/outreach/olomu/06-hall-session.jpg",
            alt: "Full-hall physics session at Olomu Secondary School",
            caption:
              "Connecting textbook thermal physics directly to familiar Nigerian everyday environments.",
          },
          {
            src: "/images/outreach/olomu/08-student-focus.jpg",
            alt: "Olomu Secondary School students listening intently",
            caption:
              "Sustained student attention throughout the multi-hour thermal physics curriculum.",
          },
        ],
      },
      {
        id: "olomu-outcomes",
        title: "Learning Materials, Assessments & QMAI Team",
        metricsTag: "Learning Outcomes & Assessment Improvements",
        caption:
          "Students recorded structured notes, discussed problems with peers, and received QMAI learning materials—reinforcing measurable assessment gains in thermal physics.",
        photos: [
          {
            src: "/images/outreach/olomu/09-assessment-notes.jpg",
            alt: "Student writing thermal physics notes and solving conversion exercises",
            caption:
              "Pupils working through Celsius–Kelvin conversion exercises and recording structured physics notes.",
          },
          {
            src: "/images/outreach/olomu/10-peer-discussion.jpg",
            alt: "Students collaborating on thermal physics concepts",
            caption:
              "Peer-to-peer discussion strengthening retention of heat transfer mechanisms.",
          },
          {
            src: "/images/outreach/olomu/11-learning-materials.jpg",
            alt: "QMAI team and students with green science learning folders",
            caption:
              "Distributing structured QMAI science learning folders to support continued study after the outreach.",
          },
          {
            src: "/images/outreach/olomu/12-qmai-team.jpg",
            alt: "QMAI volunteer facilitators and school educators at Olomu Secondary School",
            caption:
              "The Quantum Minds Africa Initiative facilitation team alongside Olomu Secondary School educators.",
          },
        ],
      },
    ],
  },
];

export function getOutreachBySlug(slug: string): OutreachStory | undefined {
  return OUTREACH_STORIES.find((story) => story.slug === slug);
}
