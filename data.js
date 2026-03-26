// ─── Themes ─────────────────────────────────────────────────────────────────
const themes = [
  { id: "hope",         label: "Hope",         emoji: "🌱" },
  { id: "love",         label: "Love",         emoji: "❤️" },
  { id: "courage",      label: "Courage",      emoji: "🦁" },
  { id: "wisdom",       label: "Wisdom",       emoji: "🦉" },
  { id: "grief",        label: "Grief",        emoji: "🕊️" },
  { id: "friendship",   label: "Friendship",   emoji: "🤝" },
  { id: "faith",        label: "Faith",        emoji: "✨" },
  { id: "perseverance", label: "Perseverance", emoji: "⚡" },
  { id: "peace",        label: "Peace",        emoji: "☮️" },
  { id: "forgiveness",  label: "Forgiveness",  emoji: "🌸" },
  { id: "fear",         label: "Fear",         emoji: "🌙" },
  { id: "light",        label: "Light",        emoji: "💫" },
];

// ─── Quotes Data ─────────────────────────────────────────────────────────────
const quotesData = {
  bible: [
    {
      text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",
      reference: "Jeremiah 29:11",
      themes: ["hope", "faith"],
    },
    {
      text: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
      reference: "Isaiah 40:31",
      themes: ["hope", "perseverance", "faith"],
    },
    {
      text: "May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.",
      reference: "Romans 15:13",
      themes: ["hope", "peace", "faith"],
    },
    {
      text: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud.",
      reference: "1 Corinthians 13:4",
      themes: ["love"],
    },
    {
      text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
      reference: "John 3:16",
      themes: ["love", "faith"],
    },
    {
      text: "Greater love has no one than this: to lay down one's life for one's friends.",
      reference: "John 15:13",
      themes: ["love", "friendship"],
    },
    {
      text: "And now these three remain: faith, hope and love. But the greatest of these is love.",
      reference: "1 Corinthians 13:13",
      themes: ["love", "hope", "faith"],
    },
    {
      text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
      reference: "Joshua 1:9",
      themes: ["courage", "fear", "faith"],
    },
    {
      text: "I can do all this through him who gives me strength.",
      reference: "Philippians 4:13",
      themes: ["courage", "perseverance", "faith"],
    },
    {
      text: "The Lord is my strength and my shield; my heart trusts in him, and he helps me.",
      reference: "Psalm 28:7",
      themes: ["courage", "faith"],
    },
    {
      text: "The fear of the Lord is the beginning of wisdom, and knowledge of the Holy One is understanding.",
      reference: "Proverbs 9:10",
      themes: ["wisdom", "faith"],
    },
    {
      text: "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you.",
      reference: "James 1:5",
      themes: ["wisdom", "faith"],
    },
    {
      text: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
      reference: "Proverbs 3:5-6",
      themes: ["wisdom", "faith"],
    },
    {
      text: "He heals the brokenhearted and binds up their wounds.",
      reference: "Psalm 147:3",
      themes: ["grief", "hope"],
    },
    {
      text: "Blessed are those who mourn, for they will be comforted.",
      reference: "Matthew 5:4",
      themes: ["grief", "hope"],
    },
    {
      text: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.",
      reference: "Psalm 34:18",
      themes: ["grief", "hope", "faith"],
    },
    {
      text: "Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.",
      reference: "Psalm 23:4",
      themes: ["grief", "fear", "faith"],
    },
    {
      text: "A friend loves at all times, and a brother is born for a time of adversity.",
      reference: "Proverbs 17:17",
      themes: ["friendship"],
    },
    {
      text: "Two are better than one, because they have a good return for their labor: if either of them falls down, one can help the other up.",
      reference: "Ecclesiastes 4:9-10",
      themes: ["friendship"],
    },
    {
      text: "As iron sharpens iron, so one person sharpens another.",
      reference: "Proverbs 27:17",
      themes: ["friendship", "wisdom"],
    },
    {
      text: "Now faith is confidence in what we hope for and assurance about what we do not see.",
      reference: "Hebrews 11:1",
      themes: ["faith", "hope"],
    },
    {
      text: "For we live by faith, not by sight.",
      reference: "2 Corinthians 5:7",
      themes: ["faith"],
    },
    {
      text: "And without faith it is impossible to please God, because anyone who comes to him must believe that he exists and that he rewards those who earnestly seek him.",
      reference: "Hebrews 11:6",
      themes: ["faith"],
    },
    {
      text: "Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.",
      reference: "Galatians 6:9",
      themes: ["perseverance", "hope"],
    },
    {
      text: "Consider it pure joy, my brothers and sisters, whenever you face trials of many kinds, because you know that the testing of your faith produces perseverance.",
      reference: "James 1:2-3",
      themes: ["perseverance", "faith"],
    },
    {
      text: "I press on toward the goal to win the prize for which God has called me heavenward in Christ Jesus.",
      reference: "Philippians 3:14",
      themes: ["perseverance", "faith"],
    },
    {
      text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",
      reference: "Philippians 4:6-7",
      themes: ["peace", "faith"],
    },
    {
      text: "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.",
      reference: "John 14:27",
      themes: ["peace", "fear"],
    },
    {
      text: "The Lord gives strength to his people; the Lord blesses his people with peace.",
      reference: "Psalm 29:11",
      themes: ["peace", "faith"],
    },
    {
      text: "Bear with each other and forgive one another if any of you has a grievance against someone. Forgive as the Lord forgave you.",
      reference: "Colossians 3:13",
      themes: ["forgiveness"],
    },
    {
      text: "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.",
      reference: "1 John 1:9",
      themes: ["forgiveness", "faith"],
    },
    {
      text: "For if you forgive other people when they sin against you, your heavenly Father will also forgive you.",
      reference: "Matthew 6:14",
      themes: ["forgiveness"],
    },
    {
      text: "Fear not, for I am with you; be not dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
      reference: "Isaiah 41:10",
      themes: ["fear", "faith", "courage"],
    },
    {
      text: "For God has not given us a spirit of fear, but of power and of love and of a sound mind.",
      reference: "2 Timothy 1:7",
      themes: ["fear", "courage"],
    },
    {
      text: "Your word is a lamp for my feet, a light on my path.",
      reference: "Psalm 119:105",
      themes: ["light", "wisdom"],
    },
    {
      text: "The Lord is my light and my salvation — whom shall I fear? The Lord is the stronghold of my life — of whom shall I be afraid?",
      reference: "Psalm 27:1",
      themes: ["light", "fear", "faith"],
    },
    {
      text: "In him was life, and that life was the light of all mankind. The light shines in the darkness, and the darkness has not overcome it.",
      reference: "John 1:4-5",
      themes: ["light", "hope"],
    },
    {
      text: "You are the light of the world. A town built on a hill cannot be hidden.",
      reference: "Matthew 5:14",
      themes: ["light"],
    },
  ],

  "harry-potter": [
    {
      text: "Happiness can be found even in the darkest of times, if one only remembers to turn on the light.",
      reference: "Albus Dumbledore — Harry Potter and the Prisoner of Azkaban",
      themes: ["hope", "light", "grief", "fear"],
    },
    {
      text: "Things we lose have a way of coming back to us in the end, if not always in the way we expect.",
      reference: "Luna Lovegood — Harry Potter and the Order of the Phoenix",
      themes: ["hope", "grief"],
    },
    {
      text: "We are only as strong as we are united, as weak as we are divided.",
      reference: "Albus Dumbledore — Harry Potter and the Goblet of Fire",
      themes: ["hope", "friendship", "perseverance"],
    },
    {
      text: "Do not pity the dead, Harry. Pity the living, and, above all, those who live without love.",
      reference: "Albus Dumbledore — Harry Potter and the Deathly Hallows",
      themes: ["love", "grief"],
    },
    {
      text: "Love as powerful as your mother's for you leaves its own mark. To have been loved so deeply, even though the person who loved us is gone, will give us some protection forever.",
      reference: "Albus Dumbledore — Harry Potter and the Philosopher's Stone",
      themes: ["love", "grief", "hope"],
    },
    {
      text: "After all this time? Always.",
      reference: "Severus Snape — Harry Potter and the Deathly Hallows",
      themes: ["love", "grief", "perseverance"],
    },
    {
      text: "The ones that love us never really leave us. You can always find them, in here.",
      reference: "Sirius Black — Harry Potter and the Prisoner of Azkaban",
      themes: ["love", "grief"],
    },
    {
      text: "It takes a great deal of bravery to stand up to our enemies, but just as much to stand up to our friends.",
      reference: "Albus Dumbledore — Harry Potter and the Philosopher's Stone",
      themes: ["courage", "friendship"],
    },
    {
      text: "It is our choices, Harry, that show what we truly are, far more than our abilities.",
      reference: "Albus Dumbledore — Harry Potter and the Chamber of Secrets",
      themes: ["courage", "wisdom", "perseverance"],
    },
    {
      text: "Dark times lie ahead of us and there will be a time when we must choose between what is easy and what is right.",
      reference: "Albus Dumbledore — Harry Potter and the Goblet of Fire",
      themes: ["courage", "wisdom"],
    },
    {
      text: "We've all got both light and dark inside us. What matters is the part we choose to act on. That's who we really are.",
      reference: "Sirius Black — Harry Potter and the Order of the Phoenix",
      themes: ["courage", "light"],
    },
    {
      text: "It does not do to dwell on dreams and forget to live.",
      reference: "Albus Dumbledore — Harry Potter and the Philosopher's Stone",
      themes: ["wisdom", "hope"],
    },
    {
      text: "Of course it is happening inside your head, Harry, but why on earth should that mean that it is not real?",
      reference: "Albus Dumbledore — Harry Potter and the Deathly Hallows",
      themes: ["wisdom", "faith"],
    },
    {
      text: "Words are, in my not-so-humble opinion, our most inexhaustible source of magic — capable of both inflicting injury and remedying it.",
      reference: "Albus Dumbledore — Harry Potter and the Deathly Hallows",
      themes: ["wisdom", "forgiveness"],
    },
    {
      text: "It matters not what someone is born, but what they grow to be.",
      reference: "Albus Dumbledore — Harry Potter and the Goblet of Fire",
      themes: ["wisdom", "perseverance"],
    },
    {
      text: "You think the dead we love ever truly leave us? You think that we don't recall them more clearly than ever in times of great trouble?",
      reference: "Albus Dumbledore — Harry Potter and the Prisoner of Azkaban",
      themes: ["grief", "love"],
    },
    {
      text: "There are some things you can't share without ending up liking each other, and knocking out a twelve-foot mountain troll is one of them.",
      reference: "Narrator — Harry Potter and the Philosopher's Stone",
      themes: ["friendship"],
    },
    {
      text: "We're with you whatever happens.",
      reference: "Ron Weasley — Harry Potter and the Deathly Hallows",
      themes: ["friendship", "courage"],
    },
    {
      text: "Differences of habit and language are nothing at all if our aims are identical and our hearts are open.",
      reference: "Albus Dumbledore — Harry Potter and the Goblet of Fire",
      themes: ["friendship", "wisdom"],
    },
    {
      text: "I am not worried, Harry. I am with you.",
      reference: "Albus Dumbledore — Harry Potter and the Half-Blood Prince",
      themes: ["faith", "courage", "friendship"],
    },
    {
      text: "Help will always be given at Hogwarts to those who ask for it.",
      reference: "Albus Dumbledore — Harry Potter and the Chamber of Secrets",
      themes: ["faith", "hope"],
    },
    {
      text: "After all, to the well-organized mind, death is but the next great adventure.",
      reference: "Albus Dumbledore — Harry Potter and the Philosopher's Stone",
      themes: ["peace", "faith"],
    },
    {
      text: "I open at the close.",
      reference: "The Golden Snitch inscription — Harry Potter and the Deathly Hallows",
      themes: ["peace", "faith"],
    },
    {
      text: "People find it far easier to forgive others for being wrong than being right.",
      reference: "Hermione Granger — Harry Potter and the Half-Blood Prince",
      themes: ["forgiveness", "wisdom"],
    },
    {
      text: "Fear of a name increases fear of the thing itself.",
      reference: "Hermione Granger — Harry Potter and the Philosopher's Stone",
      themes: ["fear", "wisdom", "courage"],
    },
    {
      text: "It is the unknown we fear when we look upon death and darkness, nothing more.",
      reference: "Albus Dumbledore — Harry Potter and the Half-Blood Prince",
      themes: ["fear", "wisdom"],
    },
    {
      text: "Numbing the pain for a while will make it worse when you finally feel it.",
      reference: "Albus Dumbledore — Harry Potter and the Goblet of Fire",
      themes: ["fear", "grief", "wisdom"],
    },
  ],
};
