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
<h3>Where to find Claude</h3>
<p>Open <a href="https://claude.ai" target="_blank" rel="noopener">claude.ai</a> or install the Claude app on your phone. You can sign in with a Google account. The free plan is enough to get started.</p>`,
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
    { id: 'lesson-plan', title: 'A lesson plan (ҚМЖ) in 10 minutes', minutes: 10, status: 'soon' },
    { id: 'tasks-tests', title: 'Tests, tasks and differentiated materials', minutes: 10, status: 'soon' },
    { id: 'feedback', title: 'Marking work and giving feedback to students', minutes: 10, status: 'soon' },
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
