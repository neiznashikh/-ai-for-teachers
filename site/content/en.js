// English text. Same ids as ru.js.
window.CONTENT = window.CONTENT || {};
window.CONTENT.en = {
  ui: {
    langName: 'English',
    siteTitle: 'AI for Teachers',
    siteTagline: 'A guide to Claude: short steps, ready-made prompts, practice',
    navRoute: 'Route',
    navPrompts: 'Prompts',
    navWeek: 'Task of the week',
    routeIntro: 'Go through the steps in order. Each step takes 5–10 minutes: a short explanation, practice in Claude and a quick self-check.',
    progress: '{done} of {total} completed',
    minutes: '{n} min',
    soon: 'coming soon',
    stepLabel: 'Step {n}',
    tryIt: 'Try it yourself',
    tryItHint: 'Copy the prompt, open Claude, paste it and send. Then compare with the example below.',
    openClaude: 'Open Claude',
    copy: 'Copy',
    copied: 'Copied ✓',
    copyFallback: 'Text selected — press Ctrl+C (on a phone: “Copy”)',
    showExample: 'Show example answer',
    hideExample: 'Hide example',
    quiz: 'Self-check',
    correct: 'Correct!',
    wrong: 'Not quite. The right answer is highlighted.',
    markDone: 'Mark as completed',
    done: 'Completed ✓',
    prev: '← Back',
    next: 'Next →',
    backToRoute: 'To the route',
    source: 'Source',
    promptsIntro: 'Ready-made prompts for Claude. Copy one, replace the text in [square brackets] with your own, and send it.',
    allCategories: 'All',
    weekLabel: 'Task of the week',
    footer: 'Made by the school AI coordinator. Learn at your own pace.',
    navGoogle: 'Google certificates',
    navKosh: '🎒 Қош бол, Рутина!',
    gEyebrow: 'Members-only course',
    gLockLead: 'Preparation for three free Google certificates for teachers: Gemini Certified Educator, Google Certified Educator Level 1 and Level 2. This section is open to course members only.',
    gLockTitle: 'Enter your access code',
    gCodeLabel: 'Your personal code',
    gCodeHelp: 'The school AI coordinator gives out codes. A code looks like this: GOOG-XXXX-XXXX. This device will remember it.',
    gUnlock: 'Open the course',
    gOpening: 'Opening…',
    gWrongCode: 'This code did not work. Check it or ask the AI coordinator for a new one.',
    gNoCrypto: 'This browser cannot open the course. Please use an up-to-date Chrome, Edge or Safari.',
    gMissing: 'This section is not available yet.',
    gRuOnly: 'Course materials are in Russian for now.',
    gAllModules: 'All modules',
    gModule: 'Module',
    gLesson: 'Lesson {n}',
    gPractice: 'Practice',
    gTest: 'Practice test',
    gTestMeta: '{n} questions with explanations',
    gTestLead: 'The questions follow the exam style, but they are not real Google exam questions. Each answer comes with an explanation.',
    gScore: 'Correct: {right} of {answered} (total questions: {total})',
    gResult: 'Score: {pct}%',
    gReady: 'Great! If you answer this confidently without hints, you are ready to register for the exam.',
    gNotReady: 'Not yet. Reread the lessons where you made mistakes and take the test again.',
    gWrongShort: 'Incorrect.',
    gLogout: 'Sign out and forget the code on this device',
  },

  announce: {
    id: 'kosh-bol-rutina-1',
    cta: 'Sign up for the course',
    materials: 'Course materials',
    materialsUrl: 'kosh-bol-rutina/',
    ctaUrl: 'https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=oHDdKZOqME66PWyT7OU01JKaqgcggfJFohJTFnleu6xURU9GMzFIR005VzFISVZVWDU4MlZOVVdPUy4u',
    label: 'New course',
    title: '“Қош бол, Рутина!” (Goodbye, Routine!)',
    subtitle: 'A 4-hour course: build an AI agent that takes over a teacher’s routine work.',
    items: [
      'For teachers of “Элиталық қазақ мектебі Zaman”',
      'Mon 14 and Tue 15 December, 14:30–16:30 — two 2-hour sessions',
      'Group of no more than 10 people',
      'Sign up this week: use the button below or come to room 303В',
      'Required: a Claude subscription and a laptop',
    ],
    solvesTitle: 'What routine AI will take off your plate',
    solves: [
      'Short-term lesson plans (ҚМЖ, order No. 130): minutes instead of an hour per lesson',
      'Tests, three-level tasks and answer keys',
      'Marking work and feedback to students',
      'BilimClass: grades, homework, attendance marks',
      'Letters to parents and reports',
    ],
    resultTitle: 'What you will have by the end of the course',
    result: [
      'Your own AI agent in Claude, set up for your subject and the school’s templates',
      'Ready-made materials for next week, created during the course',
      'Your own prompt library',
      'A clear estimate of how many hours a week it saves',
    ],
    close: 'Close',
    reopen: 'Course “Қош бол, Рутина!”',
  },

  steps: [
    {
      id: 'what-is-ai',
      title: 'What AI is and how Claude helps teachers',
      minutes: 5,
      status: 'ready',
      body: `
<p><strong>Claude</strong> is an AI assistant made by Anthropic. You write to it in plain language, like to a colleague, and it replies in text: it explains, drafts, checks and translates.</p>
<p>Imagine a very fast assistant who has read an enormous number of books and texts. It never gets tired and is ready to help at 11 pm the night before an open lesson.</p>
<h3>What Claude does well</h3>
<ul>
  <li>Drafts a lesson plan in a couple of minutes.</li>
  <li>Creates tasks, tests and problems at different levels of difficulty.</li>
  <li>Explains a topic in simple words — “as if for Grade 7”.</li>
  <li>Helps with letters to parents and reports.</li>
  <li>Translates between Kazakh, Russian and English.</li>
</ul>
<h3>What to keep in mind</h3>
<ul>
  <li><strong>Claude can make mistakes.</strong> It sounds confident even when it is wrong. Check facts, numbers and formulas.</li>
  <li><strong>You are the teacher; Claude is the assistant.</strong> It drafts, you decide.</li>
  <li><strong>Never enter students’ personal data</strong>: names, grades, medical information, addresses.</li>
</ul>
<figure class="shot"><a href="img/claude-answer.png" target="_blank" rel="noopener"><img src="img/claude-answer.png" alt="Claude’s answer to a teacher’s prompt" loading="lazy"></a><figcaption>A real answer from Claude. In point 3 it says friction depends on the contact area — in school physics it does not. That is why you check the answers.</figcaption></figure>
<h3>Where to find Claude</h3>
<p>Open <a href="https://claude.ai" target="_blank" rel="noopener">claude.ai</a> or install the Claude app on your phone. You can sign in with a Google account. The free plan is enough to get started.</p>
<figure class="shot"><a href="img/claude-home.png" target="_blank" rel="noopener"><img src="img/claude-home.png" alt="Claude home screen" loading="lazy"></a><figcaption>Claude’s home screen: the menu on the left, the box for your prompt in the middle. (The interface in the screenshot is in Russian.)</figcaption></figure>`,
      tryIt: {
        prompt: 'Hi! I teach [your subject] to Grade [grade]. Name 5 specific ways you can save me time this week. Keep it short: one sentence per idea.',
        example: '1. I can draft a lesson plan on your topic in a couple of minutes.\n2. I can write 10 quick questions to check understanding at the start of a lesson.\n3. I can make tasks at three levels of difficulty for different students.\n4. I can help you write a polite message to parents.\n5. I can explain a difficult topic in simple words with real-life examples.',
      },
      quiz: [
        {
          q: 'Claude confidently gave you the date of a historical event. What should you do?',
          options: ['Put it straight into the lesson — AI doesn’t make mistakes', 'Check it in a textbook or another reliable source', 'Ask again — if it repeats the date, it must be right'],
          answer: 1,
        },
        {
          q: 'Which of these should you NOT enter into Claude?',
          options: ['The lesson topic and grade', 'A list of students with their names and grades', 'A paragraph from the textbook'],
          answer: 1,
        },
        {
          q: 'Who makes the final decision about lesson materials?',
          options: ['Claude', 'The teacher', 'Whoever wrote the prompt first'],
          answer: 1,
        },
      ],
    },
    {
      id: 'first-prompt',
      title: 'Your first prompt: how to talk to Claude',
      minutes: 8,
      status: 'ready',
      body: `
<p>A <strong>prompt</strong> is your request to Claude — whatever you type into the box. How useful the answer is depends on how you ask.</p>
<h3>A weak prompt and a strong one</h3>
<p>❌ <em>“Make a physics test”</em> — Claude doesn’t know the grade, the topic, how many questions or what level.</p>
<p>✅ <em>“Make an 8-question multiple-choice test on ‘Friction’ for Grade 7. Medium level. Add an answer key at the end.”</em></p>
<h3>The formula for a good prompt: C-T-F</h3>
<ul>
  <li><strong>C — Context:</strong> who you are, which grade, what topic.</li>
  <li><strong>T — Task:</strong> exactly what needs to be done.</li>
  <li><strong>F — Format:</strong> what the result should look like (list, table, how many points, how long).</li>
</ul>
<figure class="shot"><a href="img/claude-prompt.png" target="_blank" rel="noopener"><img src="img/claude-prompt.png" alt="A prompt in Claude’s message box" loading="lazy"></a><figcaption>A prompt written with the C-T-F formula. Send it with the arrow button on the right or press Enter.</figcaption></figure>
<h3>A conversation, not a single question</h3>
<p>The first answer is a draft. Keep the conversation going: <em>“Make it simpler”</em>, <em>“Add 2 harder tasks”</em>, <em>“Translate into Kazakh”</em>. Claude remembers what you discussed in this chat.</p>`,
      tryIt: {
        prompt: 'I teach [subject], Grade [grade]. Lesson topic: [topic]. Come up with 3 interesting questions to open the lesson and spark students’ curiosity. Format: a numbered list, with one sentence for each question explaining why it works.',
        example: '(Physics, Grade 7, “Friction”)\n1. Why do we put sand on roads in winter? — Connects the topic to everyday life.\n2. Could we walk at all if there were no friction? — Makes students imagine a world without friction.\n3. Why do sneakers have ridged soles? — Leads to the idea that friction can be increased.\n\nNow try continuing the conversation: “Make question 2 funnier.”',
      },
      quiz: [
        {
          q: 'Which prompt will give the best result?',
          options: ['“Write a lesson plan”', '“A lesson plan on ‘Fractions’, Grade 5, 40 minutes, with pair work, as a table”', '“Maths lesson, urgent”'],
          answer: 1,
        },
        {
          q: 'What does “F” stand for in the C-T-F formula?',
          options: ['Facts', 'Format of the result', 'First name of the teacher'],
          answer: 1,
        },
        {
          q: 'Claude’s answer turned out too complicated. What is the best thing to do?',
          options: ['Close the chat and start over', 'Write in the same chat: “Make it simpler, for Grade 6”', 'Decide that AI is not for you'],
          answer: 1,
        },
      ],
    },
    {
      id: 'lesson-plan',
      title: 'A lesson plan (ҚМЖ) in 10 minutes',
      minutes: 10,
      status: 'ready',
      source: 'https://academy.claude.com/tutorials/claude-for-teachers-in-action',
      body: `
<p>The more Claude knows about <em>your</em> lesson, the better the plan. The main secret: don’t describe everything in words — <strong>give it your materials</strong>.</p>
<h3>1. Attach files</h3>
<p>Click <strong>“+”</strong> (or the paperclip) next to the message box and upload the curriculum page with learning objectives, the textbook section, and your lesson plan template. Claude will read them and build on them instead of guessing.</p>
<figure class="shot"><a href="img/claude-attach.png" target="_blank" rel="noopener"><img src="img/claude-attach.png" alt="The attach-file menu" loading="lazy"></a><figcaption>The “+” button → “Upload or add file”: this is how Claude gets your curriculum, textbook section or plan template.</figcaption></figure>
<h3>2. Create a Project for your subject</h3>
<p>A <strong>Project</strong> is a folder in Claude with its own files and instructions. Upload the curriculum, your plan template and one good example plan once — and every new chat in that project already knows them. No need to explain everything again each day.</p>
<ul>
  <li>Give files clear names: “Physics Grade 7 curriculum”, “School lesson plan template”.</li>
  <li>Not sure what to upload? Ask Claude: “What materials would help you plan my lessons better?”</li>
</ul>
<h3>3. Ask for a specific format</h3>
<p>Name the stages, timings and the shape of the result: “table: stage — time — teacher actions — student actions — assessment — resources”. Claude often opens a finished document in a separate panel on the right (an <strong>artifact</strong>), which is easy to edit and download.</p>
<h3>Always check</h3>
<ul>
  <li>The learning objectives match the curriculum — Claude may paraphrase them inaccurately.</li>
  <li>The timings really fit into 40 minutes.</li>
  <li>The tasks suit <em>your</em> class. Claude’s plan is a draft; you are the author of the lesson.</li>
</ul>`,
      tryIt: {
        prompt: 'Write a short-term lesson plan for [subject], Grade [grade]. Topic: [topic]. Learning objectives: [paste objectives from the curriculum]. Lesson length: 40 minutes. Use the attached textbook section (if attached). Format as a table: lesson stage — time — teacher actions — student actions — assessment — resources. At the end, suggest one way to differentiate for stronger and for weaker students.',
        example: '(Physics, Grade 7, “Friction”)\n| Stage | Time | Teacher | Students | Assessment | Resources |\n| Start | 5 min | Asks: “Why do we put sand on icy roads?” | Suggest hypotheses | Verbal feedback | Slide with a photo |\n| Middle | 25 min | Sets up an experiment with a spring scale and a block on different surfaces | Measure friction, fill in a table | Descriptors for the table | Spring scales, blocks |\n| End | 10 min | Sums up, leads reflection | “Two stars and a wish” | Self-assessment | Sticky notes |\n\nDifferentiation: stronger students explain why rolling friction is smaller; weaker students get a table with the first row filled in.',
      },
      quiz: [
        {
          q: 'What is the fastest way to get a plan that looks like your real lesson?',
          options: ['Type one word: “lesson plan”', 'Attach the curriculum, the textbook section and your plan template', 'Ask Claude to guess the topic'],
          answer: 1,
        },
        {
          q: 'What is a Project in Claude for?',
          options: ['Uploading materials once so you don’t have to explain them again in every chat', 'Letting Claude teach the lesson itself', 'Letting students see your chats'],
          answer: 0,
        },
        {
          q: 'Claude has written a lesson plan. What should you check first?',
          options: ['Whether the font looks nice', 'That the objectives match the curriculum and the timings fit 40 minutes', 'Nothing — the plan is ready'],
          answer: 1,
        },
      ],
    },
    {
      id: 'tasks-tests',
      title: 'Tests, tasks and differentiated materials',
      minutes: 10,
      status: 'ready',
      source: 'https://info.lse.ac.uk/current-students/digital-skills-lab/Assets/documents/Claude-Quickstart-Prompting-Guide-for-Edu-2.pdf',
      body: `
<p>Making a test or tasks at three levels is one of the jobs where Claude saves the most time — but only if you tell it <em>what kind</em> of questions you need.</p>
<h3>Ask for questions of different depth</h3>
<ul>
  <li><strong>Recall</strong> — definitions, facts.</li>
  <li><strong>Apply</strong> — solve a problem, use a rule.</li>
  <li><strong>Analyse</strong> — compare, explain a cause, find a mistake.</li>
</ul>
<p>Ask Claude to <strong>label the level</strong> of each question and to <strong>explain each answer</strong> — this makes the test easier to check and to go over in class.</p>
<h3>One text — three levels</h3>
<p>Attach a textbook section and ask: “Rewrite this text at three levels of difficulty, keeping the meaning and the key terms.” The whole class works on the same topic, each student at their own level.</p>
<h3>You can “take” the test inside Claude</h3>
<p>Ask: “Make an interactive quiz.” Claude can build it in a separate panel (an artifact) where you click the answers — a handy way to try the test yourself before the lesson.</p>
<figure class="shot"><a href="img/claude-quiz.png" target="_blank" rel="noopener"><img src="img/claude-quiz.png" alt="Interactive quiz in Claude" loading="lazy"></a><figcaption>An interactive quiz right in the chat: the question level is labelled, and after you answer you see “Correct” and an explanation.</figcaption></figure>
<h3>Always check</h3>
<ul>
  <li><strong>The answer key.</strong> Claude sometimes marks the wrong answer or writes two correct options. Take the test yourself.</li>
  <li>Wrong options are plausible but definitely wrong.</li>
  <li>The tasks match your class’s curriculum.</li>
</ul>`,
      tryIt: {
        prompt: 'On the topic [topic], Grade [grade], write 6 multiple-choice questions (4 options each): 2 “recall”, 2 “apply”, 2 “analyse”. Label the level of each question. After the questions, give an answer key with a one-sentence explanation of why each answer is correct.',
        example: '(Geography, Grade 8, “The climate of Kazakhstan”)\n1. [Recall] Which climate type dominates in Kazakhstan? A) maritime B) sharply continental C) monsoon D) tropical\n...\n5. [Analyse] Why does Almaty get more precipitation than Karaganda? A) it is closer to the sea B) mountains hold back moist air masses C) it is further south D) it has more rivers\n...\nKey: 1 — B: Kazakhstan is far from the oceans, so temperatures vary a lot. 5 — B: the Trans-Ili Alatau mountains force air to rise and release moisture.',
      },
      quiz: [
        {
          q: 'Why ask Claude to label the level of each question?',
          options: ['To make the test longer', 'To see the balance of easy and hard questions and match them to your students', 'It makes no difference'],
          answer: 1,
        },
        {
          q: 'What must you always check in a test from Claude?',
          options: ['The answer key — take the test yourself', 'The number of words in each question', 'Nothing, Claude’s tests are always right'],
          answer: 0,
        },
        {
          q: 'How can the whole class work on one topic at different levels?',
          options: ['Give stronger students a different textbook', 'Ask Claude to rewrite the section at three levels, keeping the key terms', 'Let weaker students skip the task'],
          answer: 1,
        },
      ],
    },
    {
      id: 'feedback',
      title: 'Marking work and giving feedback to students',
      minutes: 10,
      status: 'ready',
      body: `
<p>Claude can help you get through a pile of work faster and write each student a clear comment. But <strong>you give the grade</strong> — Claude is only an assistant.</p>
<h3>Step 1. Criteria first</h3>
<p>Give Claude your assessment criteria and descriptors (or ask it to draft them — see the “Assessment criteria” prompt in the library). Without criteria it will judge “by eye” rather than the way you do.</p>
<h3>Step 2. Remove names</h3>
<p>Before pasting a piece of work, <strong>delete the student’s name and any personal details</strong>. Label it simply “Work 1”, “Work 2”. Claude needs the text of the work, not the student’s name.</p>
<h3>Step 3. Ask for feedback, not a grade</h3>
<p>A good formula is <strong>“two stars and a wish”</strong>: two things that went well and one specific next step. Ask for a friendly, short tone addressed to the student — the way you would say it.</p>
<figure class="shot"><a href="img/claude-feedback.png" target="_blank" rel="noopener"><img src="img/claude-feedback.png" alt="Feedback from Claude" loading="lazy"></a><figcaption>Claude checked the answer against the criteria and wrote “two stars and a wish” feedback. It gave no grade — that is the teacher’s decision.</figcaption></figure>
<h3>Always check</h3>
<ul>
  <li>Claude may misread handwriting in a scan or miss a mistake. Look through the work yourself.</li>
  <li>The comment sounds human and fits this particular student.</li>
  <li>The decision about the grade always belongs to the teacher.</li>
</ul>`,
      tryIt: {
        prompt: 'Here are the assessment criteria: [paste criteria and descriptors]. Here is a student’s work (no name): [paste the work]. For each criterion, briefly note what is achieved and what is not, pointing to the place in the work. Then write feedback to the student in the “two stars and a wish” format: friendly, addressed to the student, no more than 5 sentences. Do not give a grade.',
        example: '(Essay, Grade 9, “Should schools have uniforms?”)\nCriterion 1 “Thesis” — achieved: the position is clear in the first paragraph.\nCriterion 2 “Arguments” — partly: two arguments, but the second has no example.\nCriterion 3 “Conclusion” — achieved.\n\n⭐ Your thesis is clear from the first line — the reader knows your position straight away.\n⭐ Your conclusion ties everything together well.\n💡 Add an example to your second argument about the cost of uniforms — for instance, compare prices. That will make the essay more convincing.',
      },
      quiz: [
        {
          q: 'What should you do with a student’s work before pasting it into Claude?',
          options: ['Remove the name and personal details', 'Nothing, Claude won’t tell anyone anyway', 'Add their grade from last term'],
          answer: 0,
        },
        {
          q: 'Why give Claude the assessment criteria first?',
          options: ['So it checks against your requirements, not “by eye”', 'So the answer is longer', 'Criteria are not needed'],
          answer: 0,
        },
        {
          q: 'Who gives the final grade?',
          options: ['Claude', 'The teacher', 'The student'],
          answer: 1,
        },
      ],
    },
    { id: 'presentations', title: 'Presentations and visuals', minutes: 10, status: 'soon' },
    { id: 'safety', title: 'Safety: personal data and fact-checking', minutes: 7, status: 'soon' },
  ],

  prompts: [
    {
      id: 'kmzh-draft', category: 'Planning',
      title: 'Short-term lesson plan (ҚМЖ) draft',
      text: 'Write a short-term lesson plan for [subject], Grade [grade]. Topic: [topic]. Learning objectives: [objectives from the curriculum]. Length: 40 minutes. Structure: beginning, middle and end of the lesson; for each stage include teacher actions, student actions, assessment and resources. Present it as a table.',
    },
    {
      id: 'lesson-hook', category: 'Planning',
      title: 'An engaging lesson opener',
      text: 'Lesson topic: [topic], Grade [grade]. Suggest 3 ways to open the lesson so that students get interested within the first 3 minutes: a question, a short story, and a mini-experiment or puzzle.',
    },
    {
      id: 'test-mcq', category: 'Tasks and tests',
      title: 'Multiple-choice test',
      text: 'Make a test of [number] questions with 4 answer options each on [topic] for Grade [grade]. Level: [basic / intermediate / advanced]. Wrong options should be plausible. Add an answer key at the end.',
    },
    {
      id: 'differentiated', category: 'Tasks and tests',
      title: 'Tasks at three levels',
      text: 'On the topic [topic] for Grade [grade], create tasks at three levels: A — basic (understanding), B — intermediate (application), C — advanced (analysis). 3 tasks per level, with answers.',
    },
    {
      id: 'rubric', category: 'Assessment',
      title: 'Assessment criteria (rubric)',
      text: 'Create assessment criteria and descriptors for this task: [task description], Grade [grade]. Maximum [number] points. Present as a table: criterion — descriptor — points.',
    },
    {
      id: 'feedback-comment', category: 'Assessment',
      title: 'Feedback on student work',
      text: 'Here is a student’s work (no name): [paste the work]. The task was: [task]. Write kind, constructive feedback in the “two stars and a wish” format: what went well and one specific thing to improve.',
    },
    {
      id: 'parents-letter', category: 'Parents',
      title: 'Message to parents',
      text: 'Help me write a short, polite message to the parents of Grade [grade] about [event / request]. Tone: friendly and respectful. Length: up to 6 sentences. Give a version in English and one in Kazakh.',
    },
    {
      id: 'explain-simple', category: 'Explaining',
      title: 'Explain it simply',
      text: 'Explain [topic] so that a Grade [grade] student can understand it. Use one everyday example and one analogy. Finish with 2 questions to check understanding.',
    },
  ],

  week: {
    title: 'Save 15 minutes of preparation',
    body: '<p>This week, pick <strong>one</strong> lesson you haven’t prepared yet. Ask Claude for 3 questions to open it (the “An engaging lesson opener” prompt in the library). Use at least one of the questions in class.</p><p>At the meeting, share: which question worked and which didn’t?</p>',
    tryPrompt: 'Lesson topic: [topic], Grade [grade]. Suggest 3 ways to open the lesson so that students get interested within the first 3 minutes: a question, a short story, and a mini-experiment or puzzle.',
  },
};
