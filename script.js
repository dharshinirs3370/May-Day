let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matches = 0;

const memoryImages = [
  "assets/images/games/m1.jpeg",
  "assets/images/games/m2.jpeg",
  "assets/images/games/m3.jpeg",
  "assets/images/games/m4.jpeg",
  "assets/images/games/m5.jpeg",
  "assets/images/games/m6.jpeg"
];
let currentPuzzleIndex = 0;
const correctSound = new Audio("assets/audio/correct.mp3");
const wrongSound = new Audio("assets/audio/wrong.mp3");

function switchScreen(id) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}

function openSection(section) {
  switchScreen(section);
}

setTimeout(() => {
  switchScreen('profiles');
}, 2500);

function openGame(game) {
  if (game === "quiz") {
    switchScreen("quiz");
    loadQuestion();
  } else if (game === "jigsaw") {
    currentPuzzleIndex = 0;
    switchScreen("jigsaw");
    startJigsaw();
  } else if (game === "memory") {
    switchScreen("memory");
    startMemoryGame();
  } else {
    alert("Coming soon: " + game);
  }
}

let pieces = [];
let dragged = null;

const puzzleImages = [
  "assets/images/games/puzzle1.jpg",
  "assets/images/games/puzzle2.jpeg",
  "assets/images/games/puzzle3.jpeg"
];

function startJigsaw() {
  const puzzle = document.getElementById("puzzle");
  puzzle.innerHTML = "";
  const img = puzzleImages[currentPuzzleIndex];
  pieces = [];
  for (let i = 0; i < 9; i++) { pieces.push(i); }
  pieces.sort(() => Math.random() - 0.5);
  pieces.forEach((pieceValue, position) => {
    const div = document.createElement("div");
    div.classList.add("piece");
    const x = pieceValue % 3;
    const y = Math.floor(pieceValue / 3);
    div.style.backgroundImage = `url('${img}')`;
    div.style.backgroundPosition = `-${x * 100}px -${y * 100}px`;
    div.dataset.correctIndex = pieceValue;
    div.dataset.currentIndex = position;
    div.setAttribute("draggable", true);
    div.addEventListener("dragstart", () => dragged = div);
    div.addEventListener("dragend", () => dragged = null);
    div.addEventListener("dragover", e => e.preventDefault());
    div.addEventListener("drop", () => swapPieces(div));
    puzzle.appendChild(div);
  });
}

function swapPieces(target) {
  if (!dragged) return;
  const tempBg = dragged.style.backgroundPosition;
  dragged.style.backgroundPosition = target.style.backgroundPosition;
  target.style.backgroundPosition = tempBg;
  const tempCorrect = dragged.dataset.correctIndex;
  dragged.dataset.correctIndex = target.dataset.correctIndex;
  target.dataset.correctIndex = tempCorrect;
  checkWin();
}

function checkWin() {
  const pieces = document.querySelectorAll(".piece");
  let correct = true;
  pieces.forEach(piece => {
    if (piece.dataset.currentIndex !== piece.dataset.correctIndex) { correct = false; }
  });
  if (correct) {
    correctSound.currentTime = 0;
    correctSound.play();
    launchConfetti();
    const puzzle = document.getElementById("puzzle");
    puzzle.innerHTML = `<div class="complete-msg"><h2>Completed 🎉</h2></div>`;
    setTimeout(() => {
      currentPuzzleIndex++;
      if (currentPuzzleIndex < puzzleImages.length) { startJigsaw(); }
      else { showFinalCongrats(); }
    }, 2000);
  }
}

function showFinalCongrats() {
  const puzzle = document.getElementById("puzzle");
  launchConfetti();
  puzzle.innerHTML = `
    <div class="final-screen">
      <h2>🎉 All Puzzles Completed! 🎉</h2>
      <p>You did amazing 💖</p>
      <button onclick="restartJigsaw()">Play Again</button>
      <button onclick="switchScreen('games')">Back</button>
    </div>
  `;
}

function restartJigsaw() {
  currentPuzzleIndex = 0;
  startJigsaw();
}

function flipCard(card) {
  if (lockBoard) return;
  if (card === firstCard) return;
  card.classList.add("flip");
  if (!firstCard) { firstCard = card; return; }
  secondCard = card;
  checkMatch();
}

function checkMatch() {
  const isMatch = firstCard.dataset.image === secondCard.dataset.image;
  if (isMatch) {
    correctSound.currentTime = 0;
    correctSound.play();
    matches++;
    resetTurn();
    if (matches === memoryImages.length) { setTimeout(showMemoryWin, 500); }
  } else {
    wrongSound.currentTime = 0;
    wrongSound.play();
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flip");
      secondCard.classList.remove("flip");
      resetTurn();
    }, 800);
  }
}

function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function showMemoryWin() {
  launchConfetti();
  const board = document.getElementById("memoryBoard");
  board.innerHTML = `
    <div class="memory-win">
      <h2>🎉 You matched everything! 🎉</h2>
      <button onclick="startMemoryGame()">Play Again</button>
      <button onclick="switchScreen('games')">Back</button>
    </div>
  `;
}

function startMemoryGame() {
  const board = document.getElementById("memoryBoard");
  board.innerHTML = "";
  matches = 0;
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  let cards = [...memoryImages, ...memoryImages];
  cards.sort(() => Math.random() - 0.5);
  cards.forEach(src => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-front"></div>
        <div class="card-back" style="background-image:url('${src}')"></div>
      </div>
    `;
    card.dataset.image = src;
    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
  });
}

const quizData = [
  {
    question: "What was the name u called me by?",
    options: ["Penguin", "penguin kun", "penguin sama", "penguin dono"],
    correct: 3
  },
  {
    question: "When did i text u for the first time?",
    options: ["10 nov", "16 nov", "20 nov", "None of them"],
    correct: 1
  },
  {
    question: "what are u?",
    options: ["Kid", "Sensible Kid", "Grown-ass kid", "ALL of em"],
    correct: 3
  },
  {
    question: "How old are you now",
    options: ["17", "18", "19", "20"],
    correct: 3
  },
  {
    question: "Which is the most important thing for you",
    options: ["getting a job", "making parents proud", "staying in gud health", "all of em"],
    correct: 3
  },
  {
    question: "What is also more important?",
    options: ["taking care of urself", "not wrecking or beating yourself over stuff", "being happy", "all of em"],
    correct: 3
  },
  {
    question: "Which event did we participate in and won?",
    options: ["hackathon", "ideathon", "paper presentation", "none of em"],
    correct: 1
  }
];

let currentQ = 0;
let score = 0;
let selected = null;

function loadQuestion() {
  const q = quizData[currentQ];
  document.querySelector(".next-btn").disabled = false;
  document.getElementById("question").innerText = q.question;
  document.getElementById("leftMemes").innerHTML = "";
  document.getElementById("rightMemes").innerHTML = "";
  q.options.forEach((opt, i) => {
    document.getElementById("opt" + i).innerText = opt;
  });
  document.querySelectorAll('.options button').forEach(btn => {
    btn.classList.remove("selected");
  });
  selected = null;
}

function selectAnswer(index) {
  selected = index;
  document.querySelectorAll('.options button').forEach((btn, i) => {
    btn.classList.remove("selected");
  });
  document.getElementById("opt" + index).classList.add("selected");
}

function nextQuestion() {
  if (selected === null) { alert("Select an answer!"); return; }
  const isCorrect = selected === quizData[currentQ].correct;
  if (isCorrect) {
    score++;
    correctSound.currentTime = 0;
    correctSound.play();
    launchConfetti();
  } else {
    wrongSound.currentTime = 0;
    wrongSound.play();
  }
  showMemes(isCorrect);
  document.querySelector(".next-btn").disabled = true;
  const scoreEl = document.getElementById("score");
  if (scoreEl) { scoreEl.innerText = "Score: " + score; }
  currentQ++;
  if (currentQ < quizData.length) { setTimeout(loadQuestion, 4000); }
  else { setTimeout(showResult, 1000); }
}

function launchConfetti() {
  confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } });
}

function showResult() {
  document.querySelector(".quiz-container").innerHTML = `
    <h2>Quiz Completed 🎉</h2>
    <p>Your Score: ${score}/${quizData.length}</p>
    <button onclick="restartQuiz()">Play Again</button>
    <button onclick="switchScreen('games')">Back</button>
  `;
}

function restartQuiz() {
  currentQ = 0;
  score = 0;
  document.getElementById("leftMemes").innerHTML = "";
  document.getElementById("rightMemes").innerHTML = "";
  document.querySelector(".quiz-container").innerHTML = `
    <h2 id="question"></h2>
    <div class="options">
      <button onclick="selectAnswer(0)" id="opt0"></button>
      <button onclick="selectAnswer(1)" id="opt1"></button>
      <button onclick="selectAnswer(2)" id="opt2"></button>
      <button onclick="selectAnswer(3)" id="opt3"></button>
    </div>
    <p id="score">Score: 0</p>
    <button class="next-btn" onclick="nextQuestion()">Next</button>
  `;
  loadQuestion();
}

function showMemes(isCorrect) {
  const left = document.getElementById("leftMemes");
  const right = document.getElementById("rightMemes");
  left.innerHTML = "";
  right.innerHTML = "";
  const folder = isCorrect ? "correct" : "wrong";
  const pool = [1,2,3,4,5,6].sort(() => Math.random() - 0.5);
  const [r1, r2, r3, r4] = pool;
  [r1, r2].forEach(n => {
    const img = document.createElement("img");
    img.src = `assets/images/memes/${folder}/${folder}${n}.jpeg`;
    left.appendChild(img);
  });
  [r3, r4].forEach(n => {
    const img = document.createElement("img");
    img.src = `assets/images/memes/${folder}/${folder}${n}.jpeg`;
    right.appendChild(img);
  });
}

function openNostalgia(type) {
  if (type === "carousel") {
    switchScreen("carousel");
    startCarousel();
  } else if (type === "music") {
    window.open("https://mewtru.com/mixtape/playback?v=Dy1BSnAZiDk%2CoTJ-oqwxdZY&to=BAKA", "_blank");
  } else if (type === "constellation") {
    switchScreen("constellation");
    renderConstellation();
  } else if (type === "corkboard") {
    switchScreen("corkboard");
    buildCorkboard();
  } else if (type === "friendshipos") {
    switchScreen("friendshipos");
    buildFriendshipOS();
  }
}

/* ── CONSTELLATION MAP ── */
const starMemories = [
  { name: "31st May 🎂", note: "Your birthday — happy 20 kiddo!" },
  { name: "Ideathon win 🏆", note: "Nice experience, 15th Sept. We actually did it." },
  { name: "Penguin dono 🐧", note: "Funny the way I walk tho" },
  { name: "Grown-ass kid 😂", note: "You know exactly what this means" },
  { name: "SKCET 🏫", note: "Not a great place but still something to remember by" },
  { name: "May Day 🎉", note: "I did what I could" },
  { name: "Best friend 💛", note: "No debate needed" },
  { name: "Mixtape 🎵", note: "Songs that say what words can't" },
  { name: "Bouquet 🌸", note: "Digital flowers for ya" },
  { name: "The letters ✉️", note: "Open when you need them most" },
  { name: "Always here ⭐", note: "No matter what, always" },
  { name: "Gayathreeee 💛", note: "lol" }
];

function renderConstellation() {
  const canvas = document.getElementById("starCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = Math.min(window.innerWidth - 32, 860);
  canvas.height = Math.min(window.innerHeight * 0.62, 480);
 
  const dateVal = document.getElementById("constellationDate").value || "2026-05-31";
  const seed = dateVal.replace(/-/g,"").split("").reduce((a,c)=>a+c.charCodeAt(0),0);
  const rng = (s=>()=>(s=s*16807%2147483647,((s-1)/2147483646)))(seed+1);
 
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = "#050510";
  ctx.fillRect(0,0,canvas.width,canvas.height);
 
  for(let i=0;i<200;i++){
    const x=rng()*canvas.width, y=rng()*canvas.height, r=rng()*1.2;
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fillStyle=`rgba(255,255,255,${0.15+rng()*0.35})`; ctx.fill();
  }
 
  const stars = starMemories.map((_,i) => ({
    x: 40 + rng()*(canvas.width-80),
    y: 40 + rng()*(canvas.height-80),
    r: 4 + rng()*3,
    ...starMemories[i]
  }));
 
  ctx.strokeStyle = "rgba(201,168,76,0.18)";
  ctx.lineWidth = 1;
  for(let i=0;i<stars.length-1;i++){
    if(rng()>0.45) {
      ctx.beginPath();
      ctx.moveTo(stars[i].x,stars[i].y);
      ctx.lineTo(stars[(i+2)%stars.length].x,stars[(i+2)%stars.length].y);
      ctx.stroke();
    }
  }
 
  stars.forEach(s => {
    const grd = ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r*4);
    grd.addColorStop(0,"rgba(201,168,76,0.5)");
    grd.addColorStop(1,"transparent");
    ctx.beginPath(); ctx.arc(s.x,s.y,s.r*4,0,Math.PI*2);
    ctx.fillStyle=grd; ctx.fill();
    ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    ctx.fillStyle="#fff"; ctx.fill();
    ctx.fillStyle="rgba(240,236,228,0.7)";
    ctx.font="11px 'DM Sans',sans-serif";
    ctx.fillText(s.name, s.x+s.r+4, s.y+4);
  });
 
  canvas._stars = stars;
window._constellationStars = stars;
attachConstellationHover(canvas);
}

function attachConstellationHover(canvas) {
  const tip = document.getElementById("starTooltip");

  function handlePointer(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const mx = (clientX - rect.left) * scaleX;
    const my = (clientY - rect.top) * scaleY;
    const stars = window._constellationStars || [];
    const hit = stars.find(s => Math.hypot(mx - s.x, my - s.y) < s.r + 18);
    if (hit) {
      tip.textContent = hit.note;
      tip.style.display = "block";
      tip.style.left = (clientX + 16) + "px";
      tip.style.top = (clientY - 44) + "px";
    } else {
      tip.style.display = "none";
    }
  }

  canvas.addEventListener("mousemove", e => handlePointer(e.clientX, e.clientY));
  canvas.addEventListener("mouseleave", () => { tip.style.display = "none"; });
  canvas.addEventListener("touchmove", e => {
    e.preventDefault();
    const t = e.touches[0];
    handlePointer(t.clientX, t.clientY);
  }, { passive: false });
  canvas.addEventListener("touchend", () => {
    setTimeout(() => { tip.style.display = "none"; }, 1400);
  });
}
 
/* ── EVIDENCE CORKBOARD ── */
const corkItems = [
  { type:"sticky", color:"#f9e04b", text:"EXHIBIT A: The Arc 🎌\n'Baka.' — him, probably every day\n(yes we know what it means)" },
  { type:"sticky", color:"#ffc8dd", text:"SUSPECT: Kid. Kiddo. THE kid.\nYounger than me by 2 months.\nStill acts like it 😤" },
  { type:"sticky", color:"#b5ead7", text:"EVIDENCE: Watches anime 📺\nFirst mention: Classroom of the Elite\nSuspected fave: Tokyo Revengers (Mikey?? idk why but i feel it)" },
  { type:"sticky", color:"#a0c4ff", text:"FILED UNDER: Weird guyyyy" },
  { type:"photo", img:"assets/images/nostalgia/c1.jpeg", caption:"Exhibit C1 📸" },
  { type:"sticky", color:"#f7a65a", text:"CONFIRMED:\n✅ Hits the gym 💪\n✅ Does household chores\n✅ Failed the driving test 😭\nVerdict: ideal person (mostly)" },
  { type:"sticky", color:"#ffc8dd", text:"MUSIC TASTE:\n🎵 Tharame tharame\n🙏 likes Rudhra \n(appreciates the good stuff)" },
  { type:"photo", img:"assets/images/nostalgia/c2.jpeg", caption:"Exhibit C2 📸" },
  { type:"sticky", color:"#f9e04b", text:"PODCAST HOST: me 🎙️\nPodcast listener: him\nHe hears me yap. Every time.\nPatience level: insane" },
  { type:"sticky", color:"#b5ead7", text:"FUN FACTS:\n😨 Afraid of heights (same tbh)\n💙 Likes Geto - JJK\n🖤 Looked cool in that black turtleneck\n👥 Has a Annoying-but-close cousin his age" },
  { type:"sticky", color:"#a0c4ff", text:"TRAVEL COMPANION 🚌\nKeeps me company when I travel.\nActually very appreciated." },
  { type:"sticky", color:"#f7a65a", text:"CORE VALUES:\n💛 Take care of parents\n💰WIshes to be Financially independent\n😰 Afraid of disappointing them\nVERDICT: the good ones" },
];
 
function buildCorkboard() {
  const board = document.getElementById("corkBoard");
  board.innerHTML="";
  const rng = (s=>()=>(s=s*16807%2147483647,((s-1)/2147483646)))(42);
  corkItems.forEach((item,i) => {
    const el = document.createElement("div");
    const rot = (rng()-0.5)*14;
    if(item.type==="sticky"){
      el.className="cork-sticky";
      el.style.background=item.color;
      el.style.transform=`rotate(${rot}deg)`;
      el.textContent=item.text;
    } else {
      el.className="cork-photo";
      el.style.transform=`rotate(${rot}deg)`;
      el.innerHTML=`<img src="${item.img}" /><p>${item.caption}</p>`;
    }
    const pin = document.createElement("div");
    pin.className="cork-pin";
    el.appendChild(pin);
    board.appendChild(el);
  });
 
  setTimeout(()=>{
    const existing = board.querySelector(".cork-strings");
    if(existing) existing.remove();
    const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.classList.add("cork-strings");
    svg.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;";
    const items = board.querySelectorAll(".cork-sticky,.cork-photo");
    const pairs = [[0,2],[1,3],[4,6],[5,8],[7,9],[2,5],[10,11]];
    pairs.forEach(([a,b])=>{
      if(!items[a]||!items[b]) return;
      const ra=items[a].getBoundingClientRect(), rb=items[b].getBoundingClientRect();
      const br=board.getBoundingClientRect();
      const x1=ra.left-br.left+ra.width/2, y1=ra.top-br.top+ra.height/2;
      const x2=rb.left-br.left+rb.width/2, y2=rb.top-br.top+rb.height/2;
      const line=document.createElementNS("http://www.w3.org/2000/svg","line");
      line.setAttribute("x1",x1);line.setAttribute("y1",y1);
      line.setAttribute("x2",x2);line.setAttribute("y2",y2);
      line.setAttribute("stroke","rgba(200,30,30,0.55)");
      line.setAttribute("stroke-width","1.5");
      svg.appendChild(line);
    });
    board.style.position="relative";
    board.insertBefore(svg,board.firstChild);
  },100);
}
 
/* ── FRIENDSHIP OS ── */
const fosFiles = [
  { icon:"📁", label:"Us.folder", content:"<h3>Us.folder</h3><p>One ideathon win. Was gud working with you. Zero regrets.</p><p>Sept 2023 🐧</p>" },
  { icon:"📝", label:"evidence.txt", content:"<h3>evidence.txt</h3><pre>Name: Penguin kun (later: sama, dono)\nFirst contact: 16 Nov\nStatus: best friend\nVerdict: certified grown-ass kid\nThreat level: dangerous (too wholesome)</pre>" },
  { icon:"🎵", label:"playlist.mp3", content:"<h3>playlist.mp3</h3><p>Read the song names top to bottom 🎵</p><p>That's the message.</p><button onclick=\"openGoodie('https://open.spotify.com/playlist/5CEA8beUAw3ikfAZTjeg5m')\">Open Spotify ↗</button>" },
  { icon:"🎂", label:"birthday.bat", content:"<h3>birthday.bat</h3><pre>echo Happy Birthday!!!!\necho You are now 20\necho Still a kid though\npause</pre><p style='color:#FFD700'>C:\\> _ </p>" },
  { icon:"💛", label:"README.txt", content:"<h3>README.txt</h3><p>This OS was built by one person, for one person.</p><p>No install required. Already running in your mind.</p><p>Version: forever.1</p>" },
];
 
function buildFriendshipOS() {
  const iconsEl = document.getElementById("fosIcons");
  iconsEl.innerHTML="";
  fosFiles.forEach((f,i)=>{
    const ic = document.createElement("div");
    ic.className="fos-icon";
    ic.innerHTML=`<span class="fos-icon-img">${f.icon}</span><span class="fos-icon-label">${f.label}</span>`;
    ic.ondblclick=()=>openFosFile(i);
    ic.onclick=()=>{
      document.querySelectorAll(".fos-icon").forEach(x=>x.classList.remove("fos-selected"));
      ic.classList.add("fos-selected");
    };
    iconsEl.appendChild(ic);
  });
}
 
function openFosFile(i) {
  const area = document.getElementById("fosWindowArea");
  const existing = area.querySelector(".fos-window");
  if(existing) existing.remove();
  const win = document.createElement("div");
  win.className="fos-window";
  win.innerHTML=`
    <div class="fos-titlebar">
      <span>${fosFiles[i].label}</span>
      <button onclick="this.closest('.fos-window').remove()">✕</button>
    </div>
    <div class="fos-body">${fosFiles[i].content}</div>
  `;
  area.appendChild(win);
}
 
/* ── NASA GOODIE ── */
function openNasaGoodie() {
  window.open("https://science.nasa.gov/specials/your-name-in-landsat/?img1=a_1&img2=h_0&img3=i_1&img4=l_1", "_blank");
}
 
const carouselImages = [
  "assets/images/nostalgia/c1.jpeg",
  "assets/images/nostalgia/c2.jpeg",
  "assets/images/nostalgia/c3.jpeg",
  "assets/images/nostalgia/c4.jpeg",
  "assets/images/nostalgia/c5.jpeg",
  "assets/images/nostalgia/c6.jpeg"
];
 
function startCarousel() {
  const container = document.getElementById("carousel3d");
  container.innerHTML = "";
  const total = carouselImages.length;
  const angle = 360 / total;
  carouselImages.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    const rotate = angle * i;
    img.style.transform = `rotateY(${rotate}deg) translateZ(350px)`;
    container.appendChild(img);
  });
}
 
function openGoodie(link) {
  window.open(link, "_blank");
}