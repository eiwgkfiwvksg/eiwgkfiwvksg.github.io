const translations = {
  zh: {
    brand: "張睿恩",
    navAbout: "關於",
    navStories: "紀錄",
    navLab: "日常",
    navContact: "聯絡",
    eyebrow: "學生 / 日文學習者 / 動漫與日音愛好者",
    heroName: "張睿恩",
    heroLead: "曾在日本生活兩年，喜歡動漫、日音，也正在練習把自己的興趣做成網站。",
    tagOne: "動漫",
    tagTwo: "日音",
    tagThree: "日文 N2",
    tagFour: "網頁練習",
    ctaContact: "聯絡我",
    ctaStory: "看看紀錄",
    chipOne: "年日本生活",
    chipTwo: "日文能力",
    aboutEyebrow: "關於我",
    aboutTitle: "普通學生，也有一點和日本有關的生活經驗。",
    bioText: "睿恩是一位普通學生，曾經在日本生活過兩年，因此對日文、動漫和日本音樂特別有興趣。目前具備日文 N2 程度，也正在學習用 HTML、CSS 和 JavaScript 做出更有個人風格的網站。",
    metricYears: "年日本生活",
    metricProjects: "日文能力",
    metricAwards: "想看的作品",
    storyEyebrow: "紀錄",
    storyTitle: "把生活經驗和興趣整理成自己的介紹。",
    storyOneTitle: "在日本生活過兩年",
    storyOneText: "曾經接觸日本的生活環境與文化，讓我對語言、日常習慣和流行文化更有感覺。",
    storyTwoTitle: "日文能力 N2",
    storyTwoText: "能閱讀一般日文文章，也能理解不少動漫、音樂歌詞和日常對話內容。",
    storyThreeTitle: "用網站整理自己",
    storyThreeText: "正在把興趣、學習紀錄和個人特色做成一個會動的自我介紹網站。",
    labEyebrow: "我的日常",
    labTitle: "目前最常出現在生活裡的幾件事。",
    labSound: "動漫",
    labInterface: "日音",
    labCoffee: "日文",
    labDisplayTitle: "喜歡從動漫裡認識不同故事",
    labDisplayText: "平常會看動漫，也喜歡注意角色、世界觀、配樂和畫面風格，之後也想做一個自己的作品清單。",
    contactEyebrow: "聯絡我",
    contactTitle: "想聊動漫、日音、日文學習，或一起做作業都可以。",
    contactText: "下面先放假資料，之後可以換成真正的信箱、IG 或其他社群連結。",
    footerText: "用 HTML、CSS、JavaScript 做出來的一張自我介紹卡。"
  },
  en: {
    brand: "Ryan Chang",
    navAbout: "About",
    navStories: "Notes",
    navLab: "Daily",
    navContact: "Contact",
    eyebrow: "Student / Japanese Learner / Anime and J-Music Fan",
    heroName: "Ryan Chang",
    heroLead: "I lived in Japan for two years, enjoy anime and Japanese music, and am learning to turn my interests into a website.",
    tagOne: "Anime",
    tagTwo: "J-Music",
    tagThree: "JLPT N2",
    tagFour: "Web Practice",
    ctaContact: "Contact Me",
    ctaStory: "View Notes",
    chipOne: "years in Japan",
    chipTwo: "Japanese level",
    aboutEyebrow: "About",
    aboutTitle: "An ordinary student with a bit of life experience connected to Japan.",
    bioText: "Ryan is a regular student who lived in Japan for two years, which made him interested in Japanese, anime, and Japanese music. He has JLPT N2 level Japanese and is learning HTML, CSS, and JavaScript to build a more personal website.",
    metricYears: "years in Japan",
    metricProjects: "Japanese level",
    metricAwards: "shows to watch",
    storyEyebrow: "Notes",
    storyTitle: "Turning life experience and interests into a self-introduction.",
    storyOneTitle: "Lived in Japan for two years",
    storyOneText: "Experienced everyday life and culture in Japan, which made language, daily habits, and pop culture feel closer.",
    storyTwoTitle: "JLPT N2 Japanese",
    storyTwoText: "Can read general Japanese articles and understand many anime scenes, song lyrics, and daily conversations.",
    storyThreeTitle: "Organizing myself through a website",
    storyThreeText: "I am turning my interests, study notes, and personal traits into an animated self-introduction site.",
    labEyebrow: "Daily Life",
    labTitle: "A few things that show up often in my life.",
    labSound: "Anime",
    labInterface: "J-Music",
    labCoffee: "Japanese",
    labDisplayTitle: "Discovering different stories through anime",
    labDisplayText: "I watch anime and enjoy noticing characters, worlds, soundtracks, and visual styles. Later, I want to make my own watchlist.",
    contactEyebrow: "Contact",
    contactTitle: "Feel free to talk about anime, J-music, Japanese study, or homework.",
    contactText: "These are placeholder links for now. They can be replaced with a real email, Instagram, or other social links later.",
    footerText: "A self-introduction card made with HTML, CSS, and JavaScript."
  }
};

const labTopics = {
  zh: {
    sound: ["喜歡從動漫裡認識不同故事", "平常會看動漫，也喜歡注意角色、世界觀、配樂和畫面風格，之後也想做一個自己的作品清單。"],
    interface: ["日音是日常裡很重要的背景音", "會聽 J-Pop、動畫歌曲和樂團作品，也想把喜歡的歌整理成自己的播放清單區塊。"],
    coffee: ["日文 N2 是目前的專長之一", "因為在日本生活過兩年，所以對日文有比較多接觸；接下來想讓閱讀和口說更自然。"]
  },
  en: {
    sound: ["Discovering different stories through anime", "I watch anime and enjoy noticing characters, worlds, soundtracks, and visual styles. Later, I want to make my own watchlist."],
    interface: ["J-music is an important background sound in my daily life", "I listen to J-Pop, anime songs, and band music, and I want to add a favorite playlist section someday."],
    coffee: ["JLPT N2 is one of my current strengths", "After living in Japan for two years, I had more chances to use Japanese. Next, I want reading and speaking to feel more natural."]
  }
};

let currentLang = "zh";
let activeTopic = "sound";

const html = document.documentElement;
const langToggle = document.querySelector("#langToggle");
const themeToggle = document.querySelector("#themeToggle");
const labButtons = document.querySelectorAll(".lab-item");
const labTitle = document.querySelector("#labTitle");
const labText = document.querySelector("#labText");

function setLanguage(lang) {
  currentLang = lang;
  html.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = translations[lang][node.dataset.i18n];
    if (value) node.textContent = value;
  });
  langToggle.querySelector(".toggle-text").textContent = lang === "zh" ? "EN" : "中";
  updateLab(activeTopic, false);
  document.title = lang === "zh" ? "張睿恩 Ryan Chang | Digital Card" : "Ryan Chang | Digital Card";
}

function setTheme(theme) {
  html.dataset.theme = theme;
  localStorage.setItem("ryan-theme", theme);
}

function updateLab(topic, animate = true) {
  activeTopic = topic;
  labButtons.forEach((button) => button.classList.toggle("active", button.dataset.topic === topic));
  const [title, text] = labTopics[currentLang][topic];

  if (animate && window.gsap) {
    gsap.to(".lab-display", {
      opacity: 0,
      y: 16,
      duration: 0.18,
      onComplete: () => {
        labTitle.textContent = title;
        labText.textContent = text;
        gsap.to(".lab-display", { opacity: 1, y: 0, duration: 0.36, ease: "power3.out" });
      }
    });
    return;
  }

  labTitle.textContent = title;
  labText.textContent = text;
}

langToggle.addEventListener("click", () => setLanguage(currentLang === "zh" ? "en" : "zh"));
themeToggle.addEventListener("click", () => setTheme(html.dataset.theme === "dark" ? "light" : "dark"));
labButtons.forEach((button) => button.addEventListener("click", () => updateLab(button.dataset.topic)));

setTheme(localStorage.getItem("ryan-theme") || "dark");
setLanguage("zh");

function bootAnimations() {
  if (!window.gsap) return;

  gsap.registerPlugin(ScrollTrigger);
  gsap.from("[data-animate='drop']", { y: -40, opacity: 0, duration: 0.8, ease: "power3.out" });
  gsap.from(".hero-copy > *", { y: 42, opacity: 0, duration: 0.9, stagger: 0.08, ease: "power4.out" });
  gsap.from(".portrait-img", { scale: 0.82, rotate: -5, opacity: 0, duration: 1.2, ease: "elastic.out(1, 0.65)" });
  gsap.from(".stat-chip", { y: 28, opacity: 0, duration: 0.85, stagger: 0.14, delay: 0.35, ease: "back.out(1.8)" });

  document.querySelectorAll("[data-animate='rise']").forEach((element) => {
    gsap.from(element, {
      scrollTrigger: { trigger: element, start: "top 82%" },
      y: 46,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    });
  });

  gsap.utils.toArray("[data-animate='flip']").forEach((card, index) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: "top 86%" },
      rotateX: 22,
      y: 60,
      opacity: 0,
      duration: 0.8,
      delay: index * 0.08,
      ease: "power3.out"
    });
  });

  gsap.to(".portrait-img", { y: -18, duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
}

function bootCanvas() {
  const canvas = document.querySelector("#auraCanvas");
  const ctx = canvas.getContext("2d");
  const particles = [];
  const count = 74;

  function resize() {
    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }

  function seed() {
    particles.length = 0;
    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 2.8 + 0.8,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        hue: Math.random() > 0.5 ? 178 : 226
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach((p, index) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -20) p.x = window.innerWidth + 20;
      if (p.x > window.innerWidth + 20) p.x = -20;
      if (p.y < -20) p.y = window.innerHeight + 20;
      if (p.y > window.innerHeight + 20) p.y = -20;

      ctx.beginPath();
      ctx.fillStyle = `hsla(${p.hue}, 92%, 68%, 0.62)`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      for (let j = index + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const distance = Math.hypot(p.x - q.x, p.y - q.y);
        if (distance < 135) {
          ctx.strokeStyle = `hsla(${p.hue}, 92%, 68%, ${0.16 * (1 - distance / 135)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => {
    resize();
    seed();
  });

  resize();
  seed();
  draw();
}

bootAnimations();
bootCanvas();
