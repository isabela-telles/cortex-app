import type { Data } from "./types"

/**
 * Dados de exemplo carregados no primeiro acesso.
 *
 * Existe por um motivo de UX: um app vazio na primeira abertura parece quebrado.
 * Com dados dentro, dá pra ver as telas funcionando de verdade. E dá pra
 * testar com uma pessoa, que é o que o briefing vai pedir.
 *
 * Há um botão em Configurações para limpar tudo e ver os estados vazios.
 */
export const SEED: Data = {
  careerPaths: [
    {
      id: "cp-ux",
      name: "UX & Product Design",
      summary: "Shaping how digital products look, feel, and work for the people who use them.",
      whatYoullLearn: "User research, wireframing, prototyping, and how design decisions get made on a real team.",
    },
    {
      id: "cp-data",
      name: "Data Analytics",
      summary: "Turning raw numbers into decisions a team can act on.",
      whatYoullLearn: "Reading datasets, building simple dashboards, and telling a clear story with evidence.",
    },
    {
      id: "cp-instructional",
      name: "Instructional Design",
      summary: "Designing learning experiences for adults, in classrooms and outside them.",
      whatYoullLearn: "How adults actually learn, storyboarding a lesson, and measuring whether training worked.",
    },
    {
      id: "cp-swe",
      name: "Software Engineering",
      summary: "Building and testing the software other people rely on every day.",
      whatYoullLearn: "How the web works under the hood, and what a junior developer or QA tester does day to day.",
    },
  ],

  topics: [
    {
      id: "top-ux-research",
      title: "What User Research Actually Looks Like",
      careerPathId: "cp-ux",
      level: "easy",
      summary: "Talking to five people teaches you more than guessing ever will.",
      content:
        "User research is not a survey blasted to a thousand strangers. Most of it is watching five to eight real people try to use something, and writing down where they get stuck. A twenty-minute conversation, done well, can save a team months of building the wrong thing. The skill isn't asking clever questions. It's staying quiet long enough for the honest answer to show up.",
      reviewFormats: ["video", "flashcard", "scenario"],
      videoNote: "A 4-minute walkthrough of a real usability test, narrated so you can follow along without sound.",
      photoNote: "",
      videoUrl: "/videos/learn/top-ux-research.mp4",
      flashcards: [
        { front: "How many people do you need for a useful usability test?", back: "5 to 8. More than that mostly repeats what you already learned." },
        { front: "What's the researcher's main job during the session?", back: "Stay quiet and let the person struggle a little. Jumping in to help hides the real problem." },
      ],
      scenario:
        "A colleague hands you a new sign-up form and asks, \"does this make sense?\" Instead of answering, you ask them to fill it out while thinking out loud. Where do they pause? That pause is the finding.",
    },
    {
      id: "top-ux-wireframes",
      title: "Wireframes vs. Prototypes",
      careerPathId: "cp-ux",
      level: "medium",
      summary: "One is a sketch of the idea. The other is something you can click through.",
      content:
        "A wireframe is a rough box-and-line sketch: it shows what goes where, not what it looks like. A prototype is further along, sometimes clickable, built to test whether a flow actually works before anyone writes real code. Teams skip straight to polished screens all the time, and it costs them: a wireframe takes ten minutes to change, a finished screen takes an afternoon.",
      reviewFormats: ["photo", "flashcard"],
      videoNote: "",
      photoNote: "Side-by-side photo of a paper wireframe next to the finished screen it became.",
      photoUrl: "/images/learn/top-ux-wireframes.jpg",
      flashcards: [
        { front: "Which comes first, the wireframe or the prototype?", back: "The wireframe. It's the cheap, rough pass before anything gets built out." },
        { front: "What's the point of a prototype?", back: "To test whether a flow works, before real code gets written for it." },
      ],
      scenario:
        "Your team is arguing about whether the checkout button should be at the top or bottom of the page. Instead of debating, you sketch both as wireframes in five minutes and show three people. The argument ends fast.",
    },
    {
      id: "top-data-reading",
      title: "Reading a Dataset Without Fear",
      careerPathId: "cp-data",
      level: "easy",
      summary: "Rows are things. Columns are facts about those things. That's most of it.",
      content:
        "A spreadsheet looks intimidating until you name what you're looking at: each row is one thing (a student, a sale, a visit), and each column is one fact about it. Once you can say that sentence out loud about any dataset, you can start asking real questions of it: which rows are highest, which are missing, which don't match the others.",
      reviewFormats: ["video", "flashcard"],
      videoNote: "A 3-minute tour of one real spreadsheet, pointing out what each row and column actually means.",
      photoNote: "",
      videoUrl: "/videos/learn/top-data-reading.mp4",
      flashcards: [
        { front: "What does a row usually represent in a dataset?", back: "One single thing: one person, one order, one event." },
        { front: "What does a column represent?", back: "One fact that's true about every row: a name, a date, a score." },
      ],
      scenario:
        "You're handed a spreadsheet of quiz scores with no explanation. Before touching a formula, you find the row and column that answer: who took it, and when.",
    },
    {
      id: "top-data-dashboards",
      title: "What a Dashboard Is For",
      careerPathId: "cp-data",
      level: "medium",
      summary: "A good dashboard answers one question. A bad one shows off.",
      content:
        "The point of a dashboard isn't to display every number you have. It's to answer one specific question fast, for someone who has thirty seconds to look at it. Before building one, the real work is asking: what decision will this number change? If nobody can answer that, the number is decoration, not data.",
      reviewFormats: ["flashcard", "scenario"],
      videoNote: "",
      photoNote: "",
      flashcards: [
        { front: "Before building a dashboard number, what should you ask first?", back: "\"What decision does this number change?\" If there's no answer, leave it out." },
        { front: "Who is a dashboard usually built for?", back: "Someone with very little time, who needs the answer fast, not a full report." },
      ],
      scenario:
        "Your manager asks for \"a dashboard with everything.\" You ask back: what's the one question you need answered every Monday morning? That question becomes the whole dashboard.",
    },
    {
      id: "top-instr-adults",
      title: "How Adults Actually Learn",
      careerPathId: "cp-instructional",
      level: "easy",
      summary: "Adults learn what they can immediately use. Everything else slides off.",
      content:
        "Adult learners are different from kids in one big way: they need to know why something matters before they'll invest attention in it. Training that opens with theory loses the room. Training that opens with a real problem the learner already has keeps it. This is the whole idea behind andragogy, and it's the reason a good workshop starts with a scenario, not a definition.",
      reviewFormats: ["video", "flashcard"],
      videoNote: "A 5-minute explainer on andragogy versus how kids are taught in school.",
      photoNote: "",
      videoUrl: "/videos/learn/top-instr-adults.mp4",
      flashcards: [
        { front: "What do adult learners need before they'll engage with new material?", back: "A clear reason it matters to a problem they already have." },
        { front: "What's the word for the study of how adults learn?", back: "Andragogy." },
      ],
      scenario:
        "You're designing a training on a new tool. Instead of starting with \"here are the menus,\" you open with the exact task people are struggling with today, then show the tool solving it.",
    },
    {
      id: "top-instr-storyboard",
      title: "Storyboarding a Lesson",
      careerPathId: "cp-instructional",
      level: "medium",
      summary: "Plan the lesson on paper before you build a single slide.",
      content:
        "A storyboard is a scene-by-scene sketch of a lesson: what the learner sees, what they do, and what happens next, laid out before any slide or video gets built. It catches pacing problems early, when fixing them costs nothing. Skipping straight to slides is how you end up with forty minutes of lecture and two minutes of practice.",
      reviewFormats: ["photo", "flashcard"],
      videoNote: "",
      photoNote: "Photo of a real storyboard, sticky notes on a wall, scene by scene.",
      photoUrl: "/images/learn/top-instr-storyboard.jpg",
      flashcards: [
        { front: "What does a storyboard catch early that's expensive to fix later?", back: "Pacing problems, like too much lecture and not enough practice." },
        { front: "What should you build first: the storyboard or the slides?", back: "The storyboard, always." },
      ],
      scenario:
        "Halfway through building slides, you realize the lesson has no practice activity. A ten-minute storyboard at the start would have caught that before you built anything.",
    },
    {
      id: "top-swe-web",
      title: "How the Web Actually Works",
      careerPathId: "cp-swe",
      level: "easy",
      summary: "Your browser asks a server for a page. That's most of the internet.",
      content:
        "Type an address, and your browser sends a request to a server somewhere, asking for a page. The server sends back the ingredients (HTML, CSS, JavaScript), and your browser assembles them into what you see. Nearly everything else in web development is a variation on that one exchange: request, response, render.",
      reviewFormats: ["video", "flashcard"],
      videoNote: "A 4-minute animated diagram of a request leaving your browser and a response coming back.",
      photoNote: "",
      videoUrl: "/videos/learn/top-swe-web.mp4",
      flashcards: [
        { front: "What does your browser send when you type a web address?", back: "A request, asking a server for a page." },
        { front: "What three ingredients does the server usually send back?", back: "HTML, CSS, and JavaScript." },
      ],
      scenario:
        "A page loads slowly. Before assuming your computer is broken, you check: is the delay in the request going out, or the response coming back?",
    },
    {
      id: "top-swe-qa",
      title: "What QA Testers Do All Day",
      careerPathId: "cp-swe",
      level: "medium",
      summary: "Breaking things on purpose, before a customer breaks them by accident.",
      content:
        "A QA tester's job is to try the paths a developer didn't think of: the wrong button order, the empty form, the huge input, the slow connection. Good testers write down exactly how to reproduce what went wrong, because a bug nobody can reproduce is a bug nobody can fix. It's a role built on curiosity and patience, not on knowing how to code.",
      reviewFormats: ["flashcard", "scenario"],
      videoNote: "",
      photoNote: "",
      flashcards: [
        { front: "What's the most useful thing a tester can write down about a bug?", back: "The exact steps to make it happen again." },
        { front: "Does QA testing require knowing how to code?", back: "No. Curiosity and patience matter more than programming skill." },
      ],
      scenario:
        "You're testing a sign-up form. Instead of filling it out normally, you try submitting it empty, then with a name a thousand characters long. One of those breaks the page.",
    },
  ],

  quizzes: [
    {
      id: "qz-ux-research",
      title: "User Research Basics",
      topicId: "top-ux-research",
      level: "easy",
      questions: [
        {
          id: "q1",
          prompt: "How many people do you usually need for a useful usability test?",
          choices: ["1 to 2", "5 to 8", "50 or more", "It doesn't matter"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "During a usability test, the researcher should mostly:",
          choices: ["Explain how to use the product", "Stay quiet and observe", "Fix problems as they appear", "Take a survey instead"],
          correctIndex: 1,
        },
        {
          id: "q3",
          prompt: "What's the biggest risk of skipping user research?",
          choices: ["It takes too long", "You build the wrong thing", "It costs money", "Nothing, it's optional"],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "qz-ux-wireframes",
      title: "Wireframes and Prototypes",
      topicId: "top-ux-wireframes",
      level: "medium",
      questions: [
        {
          id: "q1",
          prompt: "A wireframe is best described as:",
          choices: ["A finished screen", "A rough box-and-line sketch", "A written report", "A user interview"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "What's the main advantage of a wireframe over a finished screen?",
          choices: ["It looks more professional", "It's cheap and fast to change", "It requires no explanation", "It replaces user research"],
          correctIndex: 1,
        },
        {
          id: "q3",
          prompt: "A prototype is typically used to:",
          choices: ["Decide on brand colors", "Test whether a flow works", "Replace the whole design team", "Write the final code"],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "qz-data-reading",
      title: "Reading Data Basics",
      topicId: "top-data-reading",
      level: "easy",
      questions: [
        {
          id: "q1",
          prompt: "In a spreadsheet, what does a single row usually represent?",
          choices: ["A formula", "One single thing, like a person or order", "A column header", "A chart"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "What does a column usually represent?",
          choices: ["A random number", "One fact true of every row", "A different dataset", "A chart title"],
          correctIndex: 1,
        },
        {
          id: "q3",
          prompt: "Before analyzing an unfamiliar dataset, it helps most to first:",
          choices: ["Delete empty rows", "Understand what each row and column means", "Build a chart immediately", "Sort it alphabetically"],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "qz-data-dashboards",
      title: "Dashboards That Work",
      topicId: "top-data-dashboards",
      level: "medium",
      questions: [
        {
          id: "q1",
          prompt: "Before adding a number to a dashboard, the most useful question is:",
          choices: ["Does it look impressive?", "What decision does it change?", "Is it a big number?", "Will it fit on one screen?"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "A dashboard is usually built for someone who:",
          choices: ["Has an hour to read a full report", "Has thirty seconds and needs the answer fast", "Wants to see raw data only", "Never checks it"],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "qz-instr-adults",
      title: "How Adults Learn",
      topicId: "top-instr-adults",
      level: "easy",
      questions: [
        {
          id: "q1",
          prompt: "Adult learners engage most when training:",
          choices: ["Opens with theory first", "Opens with a problem they already have", "Has no practice activities", "Is as long as possible"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "The study of how adults learn is called:",
          choices: ["Pedagogy", "Andragogy", "Ergonomics", "Sociology"],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "qz-instr-storyboard",
      title: "Storyboarding a Lesson",
      topicId: "top-instr-storyboard",
      level: "medium",
      questions: [
        {
          id: "q1",
          prompt: "A storyboard should usually be built:",
          choices: ["After the slides are finished", "Before any slide gets built", "Only for video training", "Never, it wastes time"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "One thing a storyboard catches early is:",
          choices: ["Font choices", "Pacing problems, like too much lecture", "Server costs", "Room booking conflicts"],
          correctIndex: 1,
        },
      ],
    },
    {
      id: "qz-swe-web",
      title: "How the Web Works",
      topicId: "top-swe-web",
      level: "easy",
      questions: [
        {
          id: "q1",
          prompt: "When you type a web address, your browser first:",
          choices: ["Downloads an app", "Sends a request to a server", "Deletes your cache", "Asks for a password"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "Which three things does a server typically send back?",
          choices: ["HTML, CSS, and JavaScript", "A phone number", "Only images", "A PDF file"],
          correctIndex: 0,
        },
      ],
    },
    {
      id: "qz-swe-qa",
      title: "What QA Testers Do",
      topicId: "top-swe-qa",
      level: "advanced",
      questions: [
        {
          id: "q1",
          prompt: "The most useful thing a tester can record about a bug is:",
          choices: ["A guess at the cause", "The exact steps to reproduce it", "A screenshot only", "Nothing, developers will find it"],
          correctIndex: 1,
        },
        {
          id: "q2",
          prompt: "Does QA testing require knowing how to write code?",
          choices: ["Yes, always", "No, curiosity and patience matter more", "Only for mobile apps", "Only on weekends"],
          correctIndex: 1,
        },
        {
          id: "q3",
          prompt: "A good habit when testing a form is to try:",
          choices: ["Only the happy path", "Empty fields and huge inputs, on purpose", "Filling it out once and moving on", "Skipping it if it looks fine"],
          correctIndex: 1,
        },
      ],
    },
  ],

  quizAttempts: [
    { id: "qa-1", quizId: "qz-ux-research", mode: "weekly", score: 100, selfRating: "easy", opponentName: "", creditsEarned: 15, completedAt: "2026-08-10T07:45:00.000Z" },
    { id: "qa-2", quizId: "qz-data-reading", mode: "practice", score: 67, selfRating: "okay", opponentName: "", creditsEarned: 10, completedAt: "2026-08-13T12:05:00.000Z" },
    { id: "qa-3", quizId: "qz-instr-adults", mode: "practice", score: 100, selfRating: "easy", opponentName: "", creditsEarned: 10, completedAt: "2026-08-16T06:50:00.000Z" },
    { id: "qa-4", quizId: "qz-swe-qa", mode: "game", score: 33, selfRating: "tough", opponentName: "Priya", creditsEarned: 20, completedAt: "2026-08-19T13:20:00.000Z" },
    { id: "qa-5", quizId: "qz-ux-wireframes", mode: "weekly", score: 67, selfRating: "okay", opponentName: "", creditsEarned: 15, completedAt: "2026-08-20T07:10:00.000Z" },
  ],

  // Vazio de propósito: com um resultado já aqui, ninguém nunca via o quiz de
  // carreira ao entrar, porque `latestCareerResult` nunca voltava nulo. O
  // fluxo Login > quiz > opções de carreira > dashboard depende de a pessoa
  // chegar sem plano nenhum.
  careerQuizResults: [],

  topicProgress: [
    { id: "tp-1", topicId: "top-ux-research", completedAt: "2026-08-09T07:15:00.000Z" },
    { id: "tp-2", topicId: "top-data-reading", completedAt: "2026-08-12T18:40:00.000Z" },
    { id: "tp-3", topicId: "top-instr-adults", completedAt: "2026-08-15T07:05:00.000Z" },
  ],

  articles: [
    {
      id: "art-1",
      title: "Four Career Paths You Can Start Exploring This Month",
      category: "path",
      excerpt: "You don't need a new degree to find out if a field is for you. You need a month and a little curiosity.",
      body:
        "Switching fields feels like it requires going back to school. Most of the time, it doesn't. What it requires is a month of honest exploring: reading what the work actually involves, trying a small version of the tasks, and talking to one person who already does it. UX design, data analytics, instructional design, and software testing all have low-cost ways in: a free wireframing tool, a public dataset, a lesson you storyboard for fun, a bug you find and write up properly. None of that needs tuition. It needs the month.",
      author: "Cortex Team",
      publishedAt: "2026-07-28T09:00:00.000Z",
      imageUrl: "/images/blog-hero.png",
    },
    {
      id: "art-2",
      title: "From Classroom to Product Team: An Interview",
      category: "interview",
      excerpt: "\"The thing nobody tells you is that explaining a confusing concept to a room of teenagers is basically UX writing.\"",
      body:
        "We spoke with a former high school teacher, now two years into a UX role, about what actually transferred. \"Classroom management is stakeholder management with worse snacks,\" she said. \"You're reading a room, adjusting your plan in real time, and explaining the same idea four different ways until it lands. That's the whole job, just with a Figma file instead of a whiteboard.\" Her advice for anyone starting out: keep a small portfolio of practice projects, even unpaid ones, and stop waiting to feel ready before applying.",
      author: "Cortex Team",
      publishedAt: "2026-08-02T09:00:00.000Z",
      imageUrl: "/images/blog-1.png",
    },
    {
      id: "art-3",
      title: "I Used My Fifteen-Minute Breaks for Three Months. Here's What Changed.",
      category: "story",
      excerpt: "I didn't have evenings free. I had the gap between fourth and fifth period.",
      body:
        "I'm a full-time teacher, and I was not going to find two free hours a night to study something new. What I had was the ten or fifteen minutes between classes, and I decided that was enough if I stopped wasting it. One topic, one quiz, most days. Three months in, I'd finished a career assessment, learned the basics of two different fields, and actually enjoyed the weekly quiz more than I expected to. I still don't know exactly where I'm headed. But I know a lot more about what I don't want, and that turned out to be just as useful.",
      author: "A Cortex user",
      publishedAt: "2026-08-14T09:00:00.000Z",
      imageUrl: "/images/blog-2.png",
    },
    {
      id: "art-4",
      title: "What a Junior Data Analyst Actually Does in Their First Month",
      category: "path",
      excerpt: "Less machine learning than you'd think. More \"can you double check this number\" than you'd think.",
      body:
        "The job postings mention Python and machine learning. The first month usually looks like: cleaning up a messy spreadsheet, checking why two reports disagree, and building one dashboard nobody asked for twice. It's less glamorous and more useful than the postings suggest. If you can already read a dataset without panicking and ask \"what decision does this number change,\" you're closer to ready than you think.",
      author: "Cortex Team",
      publishedAt: "2026-08-18T09:00:00.000Z",
      imageUrl: "/images/blog-hero.png",
    },
  ],

  mentors: [
    {
      id: "men-1",
      name: "Renata Souza",
      role: "Senior Product Designer & Career Mentor",
      bio: "\"I switched from marketing into product design eight years ago. We'll build a first portfolio that doesn't need a design degree behind it.\"",
      rating: "4.9 · 112 reviews",
      price: "$80",
      credits: 800,
      focusPathIds: ["cp-ux"],
      avatarUrl: "/images/mentor-renata.png",
    },
    {
      id: "men-2",
      name: "Marcus Webb",
      role: "Technical Recruiter",
      bio: "\"I review resumes and LinkedIn profiles for a living. We'll translate your teaching or service experience into language hiring managers actually recognize.\"",
      rating: "4.8 · 94 reviews",
      price: "$70",
      credits: 700,
      focusPathIds: ["cp-swe", "cp-data"],
      avatarUrl: "/images/mentor-marcus.png",
    },
    {
      id: "men-3",
      name: "Ana Beatriz Lima",
      role: "Learning & Development Lead",
      bio: "\"I made this exact transition from teaching six years ago. Now I run instructional design for a mid-size company, and I'll coach you through the same jump.\"",
      rating: "5.0 · 58 reviews",
      price: "$75",
      credits: 750,
      focusPathIds: ["cp-instructional"],
      avatarUrl: "/images/mentor-ana.png",
    },
  ],

  events: [
    {
      id: "ev-1",
      title: "Portfolio Reviews Live",
      description:
        "Bring one project — a wireframe, a dataset writeup, a lesson storyboard, anything from your learning topics — and get it looked at live by a mentor. No polish required; half-finished is normal here.",
      location: "Online · Zoom link sent on registration",
      startsAt: "2026-09-12T15:00:00.000Z",
      seats: 40,
      imageUrl: "/images/event-1.png",
      hostMentorId: "men-1",
    },
    {
      id: "ev-2",
      title: "Ask a Recruiter: Office Hours",
      description:
        "Marcus takes questions for an hour, unscripted: how to read a job posting, what actually gets a resume looked at, what to say about a career change in an interview.",
      location: "Online · Zoom link sent on registration",
      startsAt: "2026-09-19T17:30:00.000Z",
      seats: 30,
      imageUrl: "/images/event-2.png",
      hostMentorId: "men-2",
    },
    {
      id: "ev-3",
      title: "Career-Change Meetup",
      description:
        "An informal call for anyone mid-transition: what's working, what isn't, and a chance to hear from a couple of people who made the jump a year or two ago.",
      location: "Online · Zoom link sent on registration",
      startsAt: "2026-09-26T23:00:00.000Z",
      seats: 60,
      imageUrl: "/images/event-3.png",
      hostMentorId: "men-3",
    },
  ],

  eventRegistrations: [],

  creditPurchases: [],

  mentorBookings: [],
}
