// 倒计时
const examDate = new Date("2025-06-14");
function updateCountdown() {
  const now = new Date();
  const diff = examDate - now;
  const day = Math.floor(diff / (1000*60*60*24));
  document.getElementById("countdown").textContent = `距离考试：${day} 天`;
}
updateCountdown();

// 单词库（带例句 + 中文翻译）
const wordList = [
  {
    word: "abandon",
    phonetic: "/əˈbændən/",
    meaning: "v. 放弃，抛弃",
    sentence: "He abandoned his plan due to lack of money.",
    sentenceCn: "由于资金不足，他放弃了计划。"
  },
  {
    word: "access",
    phonetic: "/ˈækses/",
    meaning: "n. 通道；机会 v. 访问",
    sentence: "You can access the website with this link.",
    sentenceCn: "你可以用这个链接访问该网站。"
  },
  {
    word: "analyse",
    phonetic: "/ˈænəlaɪz/",
    meaning: "v. 分析，研究",
    sentence: "We need to analyse the results carefully.",
    sentenceCn: "我们需要仔细分析结果。"
  }
];

let currentIndex = 0;

function showWord() {
  const w = wordList[currentIndex];
  document.getElementById("word").textContent = w.word;
  document.getElementById("phonetic").textContent = w.phonetic;
  document.getElementById("meaning").textContent = w.meaning;
  document.getElementById("sentence").textContent = w.sentence;
  document.getElementById("sentenceCn").textContent = w.sentenceCn;
}

// 下一个单词
function nextWord() {
  currentIndex = (currentIndex + 1) % wordList.length;
  showWord();
}

// 认识
document.getElementById("know").addEventListener("click", nextWord);
// 不认识
document.getElementById("unknown").addEventListener("click", nextWord);

// 加入生词本
document.getElementById("addMark").addEventListener("click", () => {
  const w = wordList[currentIndex];
  let mark = JSON.parse(localStorage.getItem("cet4_mark") || "[]");
  const has = mark.some(item => item.word === w.word);
  if (!has) {
    mark.push(w);
    localStorage.setItem("cet4_mark", JSON.stringify(mark));
    alert("已加入生词本");
    renderMark();
  } else {
    alert("已在生词本中");
  }
});

// 渲染生词本
function renderMark() {
  const list = JSON.parse(localStorage.getItem("cet4_mark") || "[]");
  const dom = document.getElementById("markList");
  if (list.length === 0) {
    dom.innerHTML = "暂无生词";
    return;
  }
  dom.innerHTML = list.map(w => `
    <div style="background:white; padding:16px; border-radius:12px; margin-bottom:10px;">
      <div>${w.word}</div>
      <div style="color:#666;">${w.meaning}</div>
      <div style="font-size:14px; color:#999;">${w.sentenceCn}</div>
    </div>
  `).join("");
}

// 切换标签
const tabs = document.querySelectorAll(".tab-btn");
const panes = document.querySelectorAll(".tab-pane");
tabs.forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;
    tabs.forEach(b => b.classList.remove("active"));
    panes.forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(target).classList.add("active");
    if (target === "mark") renderMark();
  });
});

showWord();
renderMark();

// 注册ServiceWorker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js');
  });
}