// 1. Falling Flowers Effect
const flowerIcons = ['🌸', '🌺', '🌼', '🌷', '🌻', '🌹', '💮', '🪷'];
const flowerBg = document.getElementById('flowerBg');
for (let i = 0; i < 24; i++) {
  const petal = document.createElement('div');
  petal.className = 'petal';
  petal.textContent = flowerIcons[i % flowerIcons.length];
  petal.style.left = Math.random() * 100 + 'vw';
  petal.style.animationDuration = (6 + Math.random() * 7) + 's';
  petal.style.animationDelay = (Math.random() * 6) + 's';
  petal.style.fontSize = (18 + Math.random() * 14) + 'px';
  flowerBg.appendChild(petal);
}

// 2. Gem & Bad Sounds
let soundEnabled = true;
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx;

function initAudio() {
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}

function playGemSound() {
  if (!soundEnabled) return;
  initAudio();
  const chimeNotes = [1046.50, 1318.51, 1567.98, 2093.00];
  chimeNotes.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.06);
    gain.gain.setValueAtTime(0.18, audioCtx.currentTime + i * 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.06 + 0.35);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(audioCtx.currentTime + i * 0.06);
    osc.stop(audioCtx.currentTime + i * 0.06 + 0.36);
  });
}

function playBadSound() {
  if (!soundEnabled) return;
  initAudio();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(155, audioCtx.currentTime);
  osc.frequency.linearRampToValueAtTime(95, audioCtx.currentTime + 0.38);
  gain.gain.setValueAtTime(0.22, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.4);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.41);
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  document.getElementById('soundToggleBtn').textContent = soundEnabled ? '🔊 Sound: ON' : '🔇 Sound: OFF';
}

// 3. Subjects & Completed Chapters Database
const examData = {
  sst: {
    title: "🌍 SST Completed Chapters",
    chapters: [
      {
        id: "sst_ch12",
        name: "Chapter 12: Arrival of the British",
        questions: [
          { q: "1. Who discovered the sea route to India in 1498?", opts: ["Christopher Columbus", "Vasco da Gama", "Ferdinand Magellan", "Marco Polo"], ans: 1 },
          { q: "2. Which company did the British form in 1600 to trade with India?", opts: ["Dutch East India Company", "British East India Company", "French Trade Company", "Royal India Company"], ans: 1 }
        ]
      }
    ]
  },
  science: {
    title: "🔬 Science Completed Chapters",
    chapters: [
      {
        id: "sci_ch6_nervous",
        name: "Chapter 6: Nervous System",
        questions: [
          { q: "1. Which part of the nervous system is called the 'human computer'?", opts: ["Spinal cord", "Brain", "Nerves", "Vertebral column"], ans: 1 },
          { q: "2. What is the approximate weight of a human brain?", opts: ["0.5 kg", "1.3 kg (3 pounds)", "2.5 kg", "3.5 kg"], ans: 1 },
          { q: "3. Which bony structure protects the brain?", opts: ["Ribcage", "Vertebral column", "Skull", "Pelvis"], ans: 2 },
          { q: "4. Which is the biggest part of the brain situated in the top half?", opts: ["Cerebellum", "Medulla Oblongata", "Cerebrum", "Spinal cord"], ans: 2 },
          { q: "5. Which part of the brain do we use when solving math problems and learning lessons?", opts: ["Cerebrum", "Cerebellum", "Brain stem", "Optic nerve"], ans: 0 },
          { q: "6. About how many neurons does the human brain consist of?", opts: ["86 million", "86 billion", "10 billion", "500 million"], ans: 1 },
          { q: "7. Which hemisphere of the brain controls logic, math, and analysis?", opts: ["Right hemisphere", "Left hemisphere", "Lower hemisphere", "Back hemisphere"], ans: 1 },
          { q: "8. Which hemisphere of the brain controls creativity, arts, and imagination?", opts: ["Left hemisphere", "Right hemisphere", "Central hemisphere", "Cerebellum"], ans: 1 },
          { q: "9. Which part of the brain is also called the 'little brain'?", opts: ["Cerebrum", "Medulla", "Cerebellum", "Cornea"], ans: 2 },
          { q: "10. Which part of the brain maintains upright posture and balance of the body?", opts: ["Cerebellum", "Cerebrum", "Medulla Oblongata", "Iris"], ans: 0 },
          { q: "11. Which part connects the brain to the spinal cord and controls breathing and swallowing?", opts: ["Cerebrum", "Cerebellum", "Medulla Oblongata (Brain Stem)", "Retina"], ans: 2 },
          { q: "12. Roughly what percentage of the body's total energy does the brain use?", opts: ["5%", "10%", "20%", "50%"], ans: 2 },
          { q: "13. What are nerve cells called?", opts: ["Nephrons", "Neurons", "Rods", "Cones"], ans: 1 },
          { q: "14. Which nerves carry messages from sense organs to the brain?", opts: ["Motor nerves", "Mixed nerves", "Sensory nerves", "Optic muscles"], ans: 2 },
          { q: "15. Which nerves carry messages from the brain downward to muscles?", opts: ["Sensory nerves", "Motor nerves", "Mixed nerves", "Auditory nerves"], ans: 1 },
          { q: "16. Which nerves carry messages in both directions?", opts: ["Sensory nerves", "Motor nerves", "Mixed nerves", "Rods"], ans: 2 },
          { q: "17. Why is recovery from a brain or spinal cord injury difficult?", opts: ["They have no blood", "Central nervous system cells cannot divide to make new cells", "They are made of bone", "They shrink quickly"], ans: 1 },
          { q: "18. Which structure is called the 'information highway of the body'?", opts: ["Cerebrum", "Spinal cord", "Optic nerve", "Outer ear"], ans: 1 },
          { q: "19. What protects the spinal cord?", opts: ["Skull", "Ribcage", "Vertebral column (backbone)", "Sclera"], ans: 2 },
          { q: "20. Sudden automatic responses like pulling your hand away from a hot object are called:", opts: ["Voluntary actions", "Reflex actions", "Memory actions", "Sclera actions"], ans: 1 },
          { q: "21. Which organ controls reflex actions directly for an immediate response?", opts: ["Cerebrum", "Spinal cord", "Heart", "Middle ear"], ans: 1 },
          { q: "22. What is the clear, glass-like layer covering the front of the eye?", opts: ["Sclera", "Iris", "Cornea", "Retina"], ans: 2 },
          { q: "23. What is the tough 'white' part of the eye called?", opts: ["Pupil", "Sclera", "Lens", "Cornea"], ans: 1 },
          { q: "24. Which colored part of the eye controls the amount of light entering it?", opts: ["Iris", "Retina", "Lens", "Optic nerve"], ans: 0 },
          { q: "25. What happens to the pupil in bright light?", opts: ["It gets bigger", "It gets very small", "It turns white", "It disappears"], ans: 1 },
          { q: "26. Which part of the eye acts like a camera sensor where the upside-down image forms?", opts: ["Cornea", "Iris", "Retina", "Sclera"], ans: 2 },
          { q: "27. Which photoreceptor cells in the retina help us see colours in bright light?", opts: ["Rods", "Cones", "Neurons", "Pupils"], ans: 1 },
          { q: "28. Which part of the ear helps maintain the body's balance?", opts: ["Outer ear", "Middle ear", "Eardrum only", "Earlobe"], ans: 1 },
          { q: "29. Why should you never clean your ears with a matchstick or hairpin?", opts: ["It causes water buildup", "It may damage the eardrum", "It blocks the optic nerve", "It shrinks the brain"], ans: 1 },
          { q: "30. What is a person who can use both hands equally well called?", opts: ["Logical", "Ambidextrous", "Reflexive", "Sensory"], ans: 1 }
        ]
      }
    ]
  },
  math: {
    title: "📐 Math Completed Chapters",
    chapters: [
      {
        id: "math_ch1",
        name: "Chapter 1: Large Numbers & Fractions",
        questions: [
          { q: "1. What is the place value of 7 in 4,72,510?", opts: ["700", "7,000", "70,000", "7,00,000"], ans: 2 },
          { q: "2. How many zeros are there in 1 Crore?", opts: ["5", "6", "7", "8"], ans: 2 }
        ]
      }
    ]
  }
};

document.getElementById('sstCount').textContent = `${examData.sst.chapters.length} Chapter(s) Ready`;
document.getElementById('scienceCount').textContent = `${examData.science.chapters.length} Chapter(s) Ready`;
document.getElementById('mathCount').textContent = `${examData.math.chapters.length} Chapter(s) Ready`;

// 4. Navigation & Exam Engine
let activeSubjectKey = null;
let activeChapter = null;
let currentScore = 0;
let answeredCount = 0;

function showOnly(screenId) {
  ['homeScreen', 'chapterScreen', 'examScreen'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
  document.getElementById(screenId).classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  showOnly('homeScreen');
}

function openSubject(subKey) {
  activeSubjectKey = subKey;
  const subject = examData[subKey];
  document.getElementById('subjectHeading').textContent = subject.title;

  const listContainer = document.getElementById('chapterListContainer');
  listContainer.innerHTML = '';

  subject.chapters.forEach((chap) => {
    const savedPerm = localStorage.getItem('perm_' + chap.id);
    const badgeText = savedPerm
      ? `🔒 1st Mark: ${JSON.parse(savedPerm).score}/${chap.questions.length}`
      : `🌸 Tap to Start (${chap.questions.length} Qs)`;

    const card = document.createElement('div');
    card.className = 'chapter-card';
    card.onclick = () => startChapterExam(chap);
    card.innerHTML = `<div class="chap-info"><h3>${chap.name}</h3><span>${chap.questions.length} Questions • Touch Exam</span></div><div class="chap-badge">${badgeText}</div>`;
