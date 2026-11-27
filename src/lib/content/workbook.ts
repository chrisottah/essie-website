import type { Activity, Chapter, Field } from "../types";

// Chapter and activity titles are taken from the supplied manuscript
// ("Autism Self-Help Guide Chapter Worksheets Activities.docx").
// Activities with `placeholder: true` have a generic reflective structure for the
// prototype and must be replaced with the approved manuscript wording.
// Titles ending in "…" were truncated in the supplied document.

const reflect = (id: string, prompts: string[]): Field[] =>
  prompts.map((p, i) => ({ id: `${id}-p${i}`, type: "longtext", label: p }));

const placeholder = (id: string, title: string, prompts: string[] = ["What stands out to you as you think about this?", "What would you like to remember or return to?"]): Activity => ({
  id, title, placeholder: true,
  intro: "Prototype structure — the final fields will follow the approved manuscript wording.",
  fields: reflect(id, prompts),
});

const ABC_COLUMNS = [
  { id: "when", label: "Date / time", type: "date" as const },
  { id: "a", label: "A — Antecedent (What happened just before?)", type: "longtext" as const },
  { id: "b", label: "B — Behaviour (Exactly what did your child do?)", type: "longtext" as const },
  { id: "c", label: "C — Consequence (What happened after?)", type: "longtext" as const },
];

export const chapters: Chapter[] = [
  {
    number: 1, slug: "understanding-autism-spectrum-disorder", title: "Understanding Autism Spectrum Disorder",
    summary: "Build a living picture of your child — in your own words, not clinical language.",
    activities: [
      {
        id: "c1-a1", title: "My Child's Autism Profile",
        intro: "This activity helps you build a picture of your child's specific profile — not as a clinical document, but as a living record of what you know about your child. Complete it in your own words, as a parent who knows this child better than anyone else.",
        fields: [
          { id: "age", type: "text", label: "Current age" },
          { id: "features", type: "repeater", label: "What I observe in my child", help: "Looking at the eight features described in this chapter, note what you observe for each one.",
            columns: [{ id: "feature", label: "Feature" }, { id: "obs", label: "What I observe in my child", type: "longtext" }], addLabel: "Add observation" },
          { id: "strengths", type: "longtext", label: "My child's three greatest strengths right now" },
        ],
      },
      {
        id: "c1-a2", title: "What I Know That No Report Can Tell You",
        intro: "The things only you know about your child.",
        fields: reflect("c1-a2", ["What makes my child laugh, settle or feel safe?", "What do I wish professionals understood about my child?"]),
        placeholder: true,
      },
    ],
  },
  {
    number: 2, slug: "diagnosis-and-early-intervention", title: "Diagnosis and Early Intervention",
    summary: "Map where you are in the process and identify your most important next step.",
    activities: [
      {
        id: "c2-a1", title: "Where We Are Right Now",
        intro: "This activity helps you map your current position clearly — before, during, or after diagnosis — and identify the most important next steps.",
        fields: [
          { id: "stage", type: "single", label: "Our current stage", options: [
            "Noticing signs — not yet sought assessment", "We have raised concerns with a professional but not yet been referred",
            "Waiting for a specialist assessment", "Assessment is underway", "Diagnosis recently received", "Diagnosis received some time ago — now navigating support"] },
          { id: "feeling", type: "longtext", label: "In one or two sentences, write how you are feeling right now as you think about your child's situation" },
          { id: "concerns", type: "longtext", label: "The signs or behaviours I have noticed in my child that concern me most" },
          { id: "next", type: "longtext", label: "The most important next step I need to take" },
          { id: "who", type: "text", label: "The one person or organisation I most need to contact" },
        ],
      },
      placeholder("c2-a2", "My Child, My Hopes, My Support", ["My hopes for my child are…", "The support I most need right now is…"]),
    ],
  },
  {
    number: 3, slug: "emotional-wellbeing-and-self-care", title: "Emotional Wellbeing and Self-Care",
    summary: "Gentle checklists, an honest stress check-in and a private space for what you carry.",
    activities: [
      {
        id: "c3-w1", title: "Self-Care Checklists",
        intro: "Use these checklists as gentle daily, weekly and monthly prompts — not as a standard to meet perfectly, but as a way of noticing what you are and are not giving yourself.",
        fields: [
          { id: "checks", type: "checklist", groups: [
            { title: "Daily Self-Care Checklist", items: ["I took at least one calming breath before starting my day", "I ate something nourishing", "I drank enough water", "I stepped outside or opened a window for fresh air", "I took a 5–10 minute pause break (breathing, stretching, stillness)", "I spoke kindly to myself at least once today", "I connected with my child in a small, meaningful way", "I connected with another adult (friend, partner, family member)", "I allowed myself to rest, even briefly", "I did one thing simply because it brings me joy"] },
            { title: "Weekly Self-Care Checklist", items: ["I planned something relaxing or enjoyable", "I asked for help with at least one task", "I connected with a supportive parent or community group", "I reviewed what went well this week", "I released something that did not go as planned", "I did an activity that supports my physical health (walk, skipping, dancing, stretching)", "I had uninterrupted time to myself, even if brief", "I checked in with my emotions and wrote down what I felt"] },
            { title: "Monthly Self-Care Checklist", items: ["I celebrated at least one of my child's achievements", "I celebrated at least one of my own achievements", "I reviewed whether I need more support", "I booked or attended one appointment for my own wellbeing", "I reflected on what is working and what needs adjusting"] },
          ] },
        ],
      },
      {
        id: "c3-w2", title: "Parental Stress Questionnaire",
        intro: "For each statement, choose the number that best describes your experience over the past two weeks. Your score is for your own reflection only, and is never visible to anyone else.",
        fields: [
          { id: "stress", type: "scaleset", scaleLabels: ["Never", "Rarely", "Sometimes", "Often", "Always"],
            groups: [
              { title: "Emotional Wellbeing", items: ["I feel overwhelmed by my responsibilities.", "I feel anxious about my child's future.", "I feel guilty about not doing enough.", "I have trouble relaxing or switching off.", "I worry about making the wrong decisions for my child."] },
              { title: "Physical Wellbeing", items: ["I often feel physically exhausted.", "I am not sleeping well or wake up feeling tired.", "I experience headaches, tension, or body aches.", "I struggle to find time to eat properly.", "I feel run down more than usual."] },
              { title: "Daily Functioning and Support", items: ["I find it hard to keep up with appointments and tasks.", "I feel like I am doing everything alone.", "I rarely have time for myself.", "I feel unsupported by family or services.", "Small setbacks feel overwhelming."] },
            ],
            scoreBands: [
              { min: 15, max: 25, label: "Low stress", text: "You are managing well but still benefit from regular self-care." },
              { min: 26, max: 40, label: "Moderate stress", text: "Consider adding small daily supports or talking to someone you trust." },
              { min: 41, max: 60, label: "High stress", text: "You may be experiencing burnout. Seeking professional or community support may bring real relief and clarity." },
              { min: 61, max: 75, label: "Very high stress", text: "This is a sign that you need immediate support and rest. Please reach out to your GP, a therapist, or a trusted support network." },
            ] },
        ],
      },
      placeholder("c3-w3", "My Emotional Map", ["The emotions I carry most often", "Where am I carrying this?", "The emotion I find hardest to admit", "What refills me"]),
      placeholder("c3-w4", "Letters I Never Sent", ["Dear…"]),
    ],
  },
  {
    number: 4, slug: "building-supportive-networks", title: "Building Supportive Networks",
    summary: "Map who is around you and plan the conversations that matter.",
    activities: [
      placeholder("c4-a1", "Mapping Your Circle of Support"),
      placeholder("c4-a2", "Preparing to Talk to Family and Friends"),
      placeholder("c4-a3", "Reviewing Your Professional Support"),
    ],
  },
  {
    number: 5, slug: "creating-a-supportive-home-environment", title: "Creating a Supportive Home Environment",
    summary: "Notice what your home feels like to your child — and shape it gently.",
    activities: [
      placeholder("c5-a1", "Home Sensory Audit"),
      placeholder("c5-a2", "Getting Started with Visual Supports"),
      placeholder("c5-a3", "Planning My Child's Calm Corner"),
    ],
  },
  {
    number: 6, slug: "nutrition-movement-and-well-being", title: "Nutrition, Movement and Well-Being",
    summary: "Building inner strength through food, movement and celebration of strengths.",
    activities: [
      placeholder("c6-a1", "My Child's Nutrition Profile"),
      placeholder("c6-a2", "My Child's Movement Profile"),
      placeholder("c6-a3", "Celebrating My Child's Strengths"),
      placeholder("c6-a4", "Your…"),
      {
        id: "c6-a5", title: "Chapter Reflection",
        intro: "Take a few quiet minutes to reflect on this chapter as a whole.",
        fields: reflect("c6-a5", ["The most important thing I have learned or been reminded of in this chapter", "One thing I am already doing well that I want to acknowledge", "One commitment I am making — to my child, or to myself — as a result of reading this chapter"]),
      },
    ],
  },
  {
    number: 7, slug: "effective-communication", title: "Effective Communication",
    summary: "Understand how your child communicates now, and plan small, practical next steps.",
    activities: [
      {
        id: "c7-a1", title: "Building Social Communication and Interaction Skills",
        intro: "Reflect on how your child communicates right now, identify their strengths, and plan practical next steps.",
        fields: [
          { id: "best", type: "multi", label: "My child communicates best by", options: ["Speaking", "Short phrases or single words", "Gestures or pointing", "Pictures or visual supports", "Writing or typing", "Sounds or vocalisations", "Eye gaze", "Other"] },
          { id: "difficult", type: "multi", label: "My child finds it difficult to", options: ["Start conversations", "Keep conversations going", "Take turns when speaking", "Understand body language", "Understand tone of voice", "Express feelings", "Understand how others are feeling", "Communicate when anxious or overwhelmed"] },
          { id: "good", type: "multi", label: "Section 2 — My child is good at", help: "Focus entirely on what your child can do.", options: ["Greeting familiar people", "Talking or communicating about favourite interests", "Answering direct questions", "Following familiar routines", "Showing kindness in their own way", "Listening — for short periods", "Making someone laugh", "Expressing when they are happy or comfortable"] },
          { id: "interests", type: "longtext", label: "My child's strongest interests (use these to build communication opportunities)" },
          { id: "situation", type: "single", label: "Section 3 — Situation I am focusing on", options: ["Greeting someone", "Asking for help", "Playing alongside or with others", "Communicating at school", "Communicating at home", "Communicating in the community"] },
          { id: "where", type: "single", label: "This will be practised at", options: ["Home", "School", "Playground", "A shop or other community setting", "Other"] },
          { id: "greeting", type: "text", label: "A greeting" },
          { id: "starter", type: "text", label: "A conversation starter" },
        ],
      },
    ],
  },
  {
    number: 8, slug: "positive-behaviour-support-and-aba", title: "Positive Behaviour Support and Applied Behaviour Analysis",
    summary: "Observe, record and look for patterns — without needing to be an expert.",
    activities: [
      {
        id: "c8-a1", title: "Understanding Behaviour Through FBA and ABC",
        intro: "This activity is approach-neutral — it does not require you to be working with PBS or ABA formally. You need patience, a notepad (or this worksheet), and the willingness to look without immediately reacting.",
        fields: [
          { id: "def-h", type: "info", label: "Step 1 — Define the Behaviour Clearly", help: "Avoid interpretations (‘has a meltdown’) and stick to what you can actually see. Not ‘loses it at dinner’ but ‘pushes the plate off the table and screams when presented with mixed-texture food.’" },
          { id: "behaviour", type: "longtext", label: "The behaviour I am observing" },
          { id: "freq", type: "text", label: "How often does it occur?" },
          { id: "dur", type: "text", label: "How long does it typically last?" },
          { id: "int", type: "single", label: "How intense is it?", options: ["Mild", "Moderate", "Severe"] },
          { id: "abc-h", type: "info", label: "Step 2 — ABC Data Collection", help: "For one week, complete one row each time the behaviour occurs. Be specific and factual." },
          { id: "abc", type: "repeater", columns: ABC_COLUMNS, addLabel: "Add observation" },
          { id: "pat-h", type: "info", label: "Step 3 — Looking for Patterns", help: "After a week of recording, review your entries and look for what repeats." },
          { id: "where", type: "longtext", label: "Where does the behaviour most often occur?" },
          { id: "when", type: "longtext", label: "When does it most often occur (time of day, transitions, after specific activities)?" },
        ],
      },
    ],
  },
  {
    number: 9, slug: "supporting-independence", title: "Preparing for the Future — Supporting Independence",
    summary: "A working tool to return to every few months, as skills grow and change.",
    activities: [
      {
        id: "c9-a1", title: "Independence Skills Checklist",
        intro: "This worksheet is a working tool, not a one-time exercise. Return to it regularly — every few months — to review progress and celebrate how far your child has come. Tick the boxes that apply today.",
        fields: [
          { id: "skills", type: "checklist", groups: [
            { title: "Daily Living Skills", items: ["Dresses and grooms with minimal help", "Prepares simple meals or snacks independently", "Manages hygiene (brushing teeth, bathing, washing hands)", "Completes household tasks (tidying, laundry, washing up)", "Packs their own bag for school or an outing", "Practises basic home safety"] },
            { title: "Communication and Self-Advocacy", items: ["Expresses likes, dislikes, and preferences", "Asks for help or clarification when needed", "Uses greetings and basic social interaction", "Uses words, signs, pictures, or a device to communicate needs", "Can advocate for themselves in familiar settings (‘I need a break’)", "Sets a limit or says no to something uncomfortable"] },
            { title: "Emotional Awareness and Regulation", items: ["Recognises emotions in themselves", "Uses a calming strategy independently (breathing, sensory break, movement)", "Copes with transition and change with preparation", "Knows when and how to ask for a break", "Uses emotional vocabulary to express how they feel"] },
            { title: "Planning, Routines, and Organisation", items: ["Follows a daily routine with increasing independence", "Completes simple tasks in sequence", "Uses a checklist, calendar, or visual schedule", "Understands time concepts (before/after, morning/evening)"] },
          ] },
          { id: "snap", type: "repeater", label: "Progress snapshots", help: "Add a note each time you return to this worksheet.", columns: [{ id: "date", label: "Date", type: "date" }, { id: "note", label: "What has changed?", type: "longtext" }], addLabel: "Add snapshot" },
        ],
      },
    ],
  },
  {
    number: 10, slug: "inclusive-education", title: "Inclusive Education",
    summary: "Evaluate the school setting, audit collaboration and understand formal plans.",
    activities: [
      placeholder("c10-a1", "Evaluating Your Child's Current…"),
      placeholder("c10-a2", "Collaboration Audit"),
      placeholder("c10-a3", "Understanding My Child's Formal Plan"),
      placeholder("c10-a4", "Reflective Prompts for Parents"),
    ],
  },
  {
    number: 11, slug: "sibling-and-family-dynamics", title: "Sibling and Family Dynamics",
    summary: "Check in with siblings and map how the whole family feels.",
    activities: [
      placeholder("c11-a1", "Understanding How Autism Has Affected Your…"),
      placeholder("c11-a2", "The Sibling Check-In"),
      placeholder("c11-a3", "Family Feelings Map"),
      placeholder("c11-a4", "Building a Family Support…"),
      placeholder("c11-a5", "Reflecting on…"),
      placeholder("c11-a6", "Extending Understanding to the Wider Family"),
    ],
  },
  {
    number: 12, slug: "advocating-for-your-child", title: "Advocating for Your Child and Building Their Voice",
    summary: "Prepare for meetings and nurture your child's own self-advocacy.",
    activities: [
      placeholder("c12-a1", "Your Advocacy Preparation"),
      placeholder("c12-a2", "Building Your Child's Self-Advocacy"),
    ],
  },
  {
    number: 13, slug: "reflections", title: "Reflections",
    summary: "Chapter heading present in the manuscript; activities to be confirmed.",
    activities: [], awaitingManuscript: true,
  },
  {
    number: 14, slug: "life-beyond-childhood", title: "Life Beyond Childhood",
    summary: "A transition readiness profile and a vision for adult life.",
    activities: [
      placeholder("c14-a1", "Your Child's Transition Readiness Profile"),
      placeholder("c14-a2", "My Vision for My Child's Adult Life"),
    ],
  },
  {
    number: 15, slug: "celebrating-achievements", title: "Celebrating the Journey",
    summary: "A milestone log, strengths and joys, and a letter to your child.",
    activities: [
      {
        id: "c15-a1", title: "Our Milestone Celebration Log",
        intro: "Use this log to capture your child's milestones — past and present. There is no minimum size for what counts. If it mattered, it belongs here.",
        fields: [
          { id: "log", type: "repeater", label: "Milestones", help: "For each one, note the approximate age or date, what the milestone was, and — most importantly — what it meant.",
            columns: [{ id: "when", label: "Age / date" }, { id: "what", label: "The milestone", type: "longtext" }, { id: "meant", label: "What it meant", type: "longtext" }], addLabel: "Add milestone" },
          { id: "early", type: "longtext", label: "A milestone from the early years I have never properly celebrated" },
          { id: "now", type: "longtext", label: "A milestone from this year that deserves to be named right now" },
        ],
      },
      {
        id: "c15-a2", title: "Strengths, Joys, and What Matters Most",
        intro: "Complete it in whatever way feels natural — writing, drawing, talking through it.",
        fields: reflect("c15-a2", ["My child's greatest strengths — the things they do with genuine ease or passion", "The achievement I am most proud of — theirs"]),
        placeholder: true,
      },
      placeholder("c15-a3", "A Letter to Your Child", ["Dear…"]),
    ],
  },
];

export const allActivities = chapters.flatMap((c) => c.activities.map((a) => ({ ...a, chapter: c })));
export const findChapter = (slug: string) => chapters.find((c) => c.slug === slug);
