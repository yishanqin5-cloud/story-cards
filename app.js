const positions = ["【起】人物处境", "【承】核心冲突", "【转】结局反转"];
const storageKey = "storyTarotReadings";

const cards = window.STORY_TAROT_CARDS || [];
const drawBtn = document.querySelector("#drawBtn");
const spread = document.querySelector("#spread");
const intentionInput = document.querySelector("#intention");
const template = document.querySelector("#cardTemplate");
const logBtn = document.querySelector("#logBtn");
const recordsView = document.querySelector("#recordsView");
const recordsList = document.querySelector("#recordsList");
const closeRecordsBtn = document.querySelector("#closeRecords");
const clearRecordsBtn = document.querySelector("#clearRecords");
const drawBtnLabel = drawBtn?.querySelector("span");

let hasDrawn = false;

const backMotifs = [
  `
    <g class="ornate-frame">${frameSvg()}</g>
    <g class="ray-burst">${raysSvg(110, 170, 46, 132, 40)}</g>
    <g class="motif hourglass">
      <rect x="78" y="72" width="64" height="196" rx="7"/>
      <path d="M76 92h68M76 248h68M88 92c8 33 32 43 44 78-12 35-36 45-44 78M132 92c-8 33-32 43-44 78 12 35 36 45 44 78"/>
      <path d="M97 123c9 18 18 28 26 47-8 18-17 28-26 47h26c-8-19-17-29-26-47 9-19 18-29 26-47H97Z"/>
      <circle cx="110" cy="54" r="7"/><circle cx="110" cy="286" r="7"/>
    </g>
  `,
  `
    <g class="ornate-frame">${frameSvg()}</g>
    <g class="ray-burst">${raysSvg(110, 166, 48, 128, 44)}</g>
    <g class="motif crescent">
      <path d="M68 190c21 24 63 24 84 0-33 12-68-23-42-76-43 18-57 58-42 76Z"/>
      <path d="M152 190c-21 24-63 24-84 0 33 12 68-23 42-76 43 18 57 58 42 76Z"/>
      <path d="M110 104 120 132 148 142 120 152 110 180 100 152 72 142 100 132 110 104Z"/>
      <path d="M63 213c15-18 33-18 47 0 15-18 33-18 47 0M54 229c18-15 34-13 47 3 17-18 38-18 56 0"/>
    </g>
  `,
  `
    <g class="ornate-frame">${frameSvg()}</g>
    <g class="ray-burst">${raysSvg(110, 174, 32, 126, 52)}</g>
    <g class="motif pyramid">
      <path d="M110 75 166 222H54L110 75Z"/>
      <path d="M83 147h54M73 174h74M63 201h94M95 120h30M76 174l-9 27M102 147l-9 27M128 147l9 27M93 201l-9 21M127 201l9 21"/>
      <path d="M78 181c18-29 46-29 64 0-18 29-46 29-64 0Z"/>
      <circle cx="110" cy="181" r="15"/>
    </g>
  `,
  `
    <g class="ornate-frame">${frameSvg()}</g>
    <g class="ray-burst">${raysSvg(110, 166, 38, 132, 56)}</g>
    <g class="motif sun-eye">
      <path d="M110 56c10 25 10 25 0 50-10-25-10-25 0-50ZM110 226c10 25 10 25 0 50-10-25-10-25 0-50ZM30 166c25-10 25-10 50 0-25 10-25 10-50 0ZM140 166c25-10 25-10 50 0-25 10-25 10-50 0Z"/>
      <path d="M56 91c25 10 25 10 35 35-25-10-25-10-35-35ZM164 91c-25 10-25 10-35 35 25-10 25-10 35-35ZM56 241c25-10 25-10 35-35-25 10-25 10-35 35ZM164 241c-25-10-25-10-35-35 25 10 25 10 35 35Z"/>
      <circle cx="110" cy="166" r="50"/>
      <path d="M67 166c22-35 64-35 86 0-22 35-64 35-86 0Z"/>
      <circle cx="110" cy="166" r="16"/>
    </g>
  `,
  `
    <g class="ornate-frame">${frameSvg()}</g>
    <g class="ray-burst">${raysSvg(110, 155, 48, 123, 42)}</g>
    <g class="motif owl-key">
      <path d="M74 134c6-48 66-48 72 0 20 18 20 58 0 82-20 24-52 24-72 0-20-24-20-64 0-82Z"/>
      <path d="M78 113c22-7 38 3 32 31-17-7-27-17-32-31ZM142 113c-22-7-38 3-32 31 17-7 27-17 32-31Z"/>
      <circle cx="92" cy="166" r="10"/><circle cx="128" cy="166" r="10"/>
      <path d="M104 188h12l-6 13-6-13ZM84 222c16 12 36 12 52 0"/>
      <path d="M52 246h66m0 0a15 15 0 1 0 0-30 15 15 0 0 0 0 30Zm-66 0v-24m0 12H35m17 0h-8"/>
    </g>
  `,
  `
    <g class="ornate-frame">${frameSvg()}</g>
    <g class="ray-burst">${raysSvg(110, 158, 40, 124, 48)}</g>
    <g class="motif tower">
      <path d="M86 254h48M92 254V120h36v134M84 120h52l-8-28H92l-8 28Z"/>
      <path d="M94 144h32M94 168h32M94 192h32M94 216h32M102 120v134M118 120v134"/>
      <path d="M101 92V67h18v25M92 67h36M108 67V49"/>
      <path d="M61 268c20-28 43-28 63 0 15-17 28-17 43 0"/>
    </g>
  `,
  `
    <g class="ornate-frame">${frameSvg()}</g>
    <g class="ray-burst">${raysSvg(110, 166, 46, 126, 44)}</g>
    <g class="motif mask">
      <path d="M63 112c29-16 69-3 94 0 2 76-19 108-47 123-28-15-49-47-47-123Z"/>
      <path d="M74 142c20-13 42-7 55 9-20 9-38 7-55-9ZM146 142c-20-13-42-7-55 9 20 9 38 7 55-9Z"/>
      <path d="M94 196c10 8 22 8 32 0M110 155v31"/>
      <path d="M52 86c22 7 36 20 44 40M168 86c-22 7-36 20-44 40"/>
    </g>
  `,
  `
    <g class="ornate-frame">${frameSvg()}</g>
    <g class="ray-burst">${raysSvg(110, 166, 46, 124, 44)}</g>
    <g class="motif moon-orb">
      <circle cx="110" cy="166" r="72"/>
      <path d="M78 151c10-48 59-70 88-35-35-12-71 29-55 75-20-4-33-18-33-40Z"/>
      <path d="M62 166c24-37 72-37 96 0-24 37-72 37-96 0Z"/>
      <circle cx="110" cy="166" r="19"/>
      <circle cx="85" cy="104" r="5"/><circle cx="149" cy="223" r="5"/>
      <path d="M110 54 118 75 139 83 118 91 110 112 102 91 81 83 102 75 110 54Z"/>
    </g>
  `,
];

const referenceBackMotifs = [
  `
    <g class="ref-frame">${referenceFrameSvg()}</g>
    <g class="ref-stars">${starFieldSvg()}</g>
    <g class="ref-rays">${raysSvg(110, 170, 34, 122, 72)}</g>
    <g class="ref-main hourglass-main">
      <path d="M82 74h56M82 266h56"/>
      <path d="M92 74h36c-5 38-29 54-29 96s24 58 29 96H92c5-38 29-54 29-96S97 112 92 74Z"/>
      <path d="M98 110c6 20 23 31 23 60s-17 40-23 60h24c-6-20-23-31-23-60s17-40 23-60H98Z" class="gold-fill"/>
      <rect x="76" y="96" width="68" height="148" rx="4"/>
      <path d="M87 96v148M133 96v148"/>
      <circle cx="88" cy="74" r="6"/><circle cx="132" cy="74" r="6"/>
      <circle cx="88" cy="266" r="6"/><circle cx="132" cy="266" r="6"/>
      <path d="M70 116h80M70 224h80"/>
      <circle cx="110" cy="55" r="5"/><circle cx="49" cy="116" r="4"/><circle cx="174" cy="142" r="5"/>
    </g>
  `,
  `
    <g class="ref-frame">${referenceFrameSvg()}</g>
    <g class="ref-rays">${raysSvg(110, 148, 34, 128, 96)}</g>
    <g class="ref-main crescent-main">
      <path d="M50 208c31 33 89 33 120 0-31 15-67 1-60-68-28 12-52 39-60 68Z" class="gold-fill"/>
      <path d="M170 208c-31 33-89 33-120 0 31 15 67 1 60-68 28 12 52 39 60 68Z"/>
      <path d="M110 104 120 133 149 144 120 155 110 184 100 155 71 144 100 133 110 104Z" class="gold-fill"/>
      <path d="M54 218c12-15 27-18 42-8 12 8 20 8 28 0 14-13 32-10 45 8"/>
      <path d="M42 234c15-18 34-21 53-8 13 9 22 9 32 0 17-16 39-12 55 8"/>
      <path d="M54 249c12-12 27-13 42-3 12 7 21 7 31-1 14-12 31-10 43 4"/>
      <circle cx="64" cy="231" r="8"/><circle cx="89" cy="219" r="7"/><circle cx="134" cy="221" r="7"/><circle cx="158" cy="235" r="8"/>
    </g>
  `,
  `
    <g class="ref-frame">${referenceFrameSvg()}</g>
    <g class="ref-rays">${raysSvg(110, 150, 34, 126, 88)}</g>
    <g class="ref-main tower-main">
      <path d="M78 267h64M86 267V122h48v145Z" class="gold-fill"/>
      <path d="M82 122h56l-8-35H90l-8 35Z" class="gold-fill"/>
      <path d="M95 87V60h30v27M89 60h42M110 60V42"/>
      <path d="M94 142h32M94 162h32M94 182h32M94 202h32M94 222h32M94 242h32"/>
      <path d="M102 122v145M118 122v145"/>
      <path d="M106 139h8v14h-8zM106 180h8v14h-8zM106 220h8v14h-8z" class="dark-fill"/>
      <path d="M70 267c17-22 36-23 57-2 15-18 31-17 47 2M50 285c22-27 48-28 76-2 20-23 40-22 60 2"/>
      <path d="M74 284h72"/>
    </g>
  `,
];

function frameSvg() {
  return `
    <rect x="16" y="18" width="188" height="304" rx="10"/>
    <rect x="24" y="28" width="172" height="284" rx="6"/>
    <path d="M39 45h142M39 295h142M37 64v212M183 64v212"/>
    <path d="M37 45c0-13 11-18 22-10-12 0-18 5-22 10Zm146 0c0-13-11-18-22-10 12 0 18 5 22 10ZM37 295c0 13 11 18 22 10-12 0-18-5-22-10Zm146 0c0 13-11 18-22 10 12 0 18-5 22-10Z"/>
    <circle cx="110" cy="36" r="5"/><circle cx="110" cy="304" r="5"/>
    <path d="M55 44c-10 8-18 8-25 0M165 44c10 8 18 8 25 0M55 296c-10-8-18-8-25 0M165 296c10-8 18-8 25 0"/>
  `;
}

function referenceFrameSvg() {
  return `
    <rect x="12" y="12" width="196" height="316" rx="11"/>
    <rect x="19" y="20" width="182" height="300" rx="7"/>
    <rect x="28" y="34" width="164" height="272" rx="3"/>
    <path d="M38 49h144M38 291h144M38 66v208M182 66v208"/>
    <path d="M52 34c-9 10-19 12-28 5 11-2 18-8 20-18 9 3 13 7 8 13Zm116 0c9 10 19 12 28 5-11-2-18-8-20-18-9 3-13 7-8 13ZM52 306c-9-10-19-12-28-5 11 2 18 8 20 18 9-3 13-7 8-13Zm116 0c9-10 19-12 28-5-11 2-18 8-20 18-9-3-13-7-8-13Z"/>
    <path d="M33 40c10 5 18 2 25-8M187 40c-10 5-18 2-25-8M33 300c10-5 18-2 25 8M187 300c-10-5-18-2-25 8"/>
    <path d="M31 58h158M31 282h158"/>
    <circle cx="110" cy="29" r="5"/><circle cx="110" cy="311" r="5"/>
    <path d="M101 29h-50M119 29h50M101 311h-50M119 311h50"/>
  `;
}

function starFieldSvg() {
  const points = [
    [54, 82], [71, 64], [154, 74], [176, 104], [48, 151], [166, 202], [70, 236],
    [151, 253], [61, 281], [180, 276], [39, 219], [188, 159], [92, 52], [132, 65],
    [42, 98], [155, 116], [71, 184], [146, 229],
  ];
  return points.map(([x, y], index) => {
    const r = index % 5 === 0 ? 2.5 : 1.4;
    return `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  }).join("");
}

function raysSvg(cx, cy, inner, outer, count) {
  return Array.from({ length: count }, (_, index) => {
    const angle = (Math.PI * 2 * index) / count;
    const x1 = cx + Math.cos(angle) * inner;
    const y1 = cy + Math.sin(angle) * inner;
    const x2 = cx + Math.cos(angle) * outer;
    const y2 = cy + Math.sin(angle) * outer;
    return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;
  }).join("");
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function saveReading(reading) {
  const records = JSON.parse(localStorage.getItem(storageKey) || "[]");
  records.unshift(reading);
  localStorage.setItem(storageKey, JSON.stringify(records.slice(0, 80)));
}

function formatDate(value) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function renderRecords() {
  if (!recordsList) return;

  const records = JSON.parse(localStorage.getItem(storageKey) || "[]");
  recordsList.innerHTML = "";

  if (!records.length) {
    recordsList.innerHTML = `
      <article class="empty-state">
        <p class="kicker">No Records</p>
        <h2>还没有占卜记录</h2>
        <p>完成一次三牌阵后，这里会自动保存您的灵感线索。</p>
      </article>
    `;
    return;
  }

  records.forEach((record) => {
    const item = document.createElement("article");
    item.className = "record-item";
    item.innerHTML = `
      <header class="record-header">
        <time>${formatDate(record.createdAt)}</time>
        <h2>${record.intention || "未填写具体问题"}</h2>
      </header>
      <div class="record-cards"></div>
    `;

    const cardWrap = item.querySelector(".record-cards");
    record.cards.forEach((snapshot) => {
      const card = document.createElement("section");
      card.className = "record-card";
      card.innerHTML = `
        <p class="position-label">${snapshot.position}</p>
        <h3>${snapshot.title}</h3>
        <p class="source">${snapshot.source}</p>
        <div class="record-story">${snapshot.story}</div>
        <div class="keywords">${snapshot.keywords.map((keyword) => `<span>${keyword}</span>`).join("")}</div>
      `;
      cardWrap.appendChild(card);
    });

    recordsList.appendChild(item);
  });
}

function showRecords() {
  renderRecords();
  recordsView?.removeAttribute("hidden");
  document.body.classList.add("showing-records");
}

function hideRecords() {
  recordsView?.setAttribute("hidden", "");
  document.body.classList.remove("showing-records");
  if (location.hash === "#records") {
    history.replaceState(null, "", location.pathname + location.search);
  }
}

function renderCard(card, index) {
  const node = template.content.firstElementChild.cloneNode(true);
  node.style.setProperty("--delay", `${index * 140}ms`);
  node.querySelector(".back-art").innerHTML = referenceBackMotifs[index % referenceBackMotifs.length];
  node.querySelectorAll(".position-label").forEach((label) => {
    label.textContent = positions[index];
  });
  node.querySelector("h2").textContent = card.title;
  node.querySelector(".source").textContent = `${card.deckName || "故事牌组"} · ${card.source}`;
  node.querySelector(".story").innerHTML = card.story
    .split("\n\n")
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("");
  node.querySelector(".keywords").innerHTML = card.keywords
    .map((keyword) => `<span>${keyword}</span>`)
    .join("");

  const flip = () => {
    node.classList.toggle("is-flipped");
    node.setAttribute("aria-label", node.classList.contains("is-flipped") ? "已翻开，点击可盖回" : "点击翻开塔罗牌");
  };

  node.addEventListener("click", flip);
  node.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      flip();
    }
  });

  return node;
}

function drawReading() {
  if (!cards.length || drawBtn.disabled) return;

  drawBtn.disabled = true;
  if (drawBtnLabel) drawBtnLabel.textContent = hasDrawn ? "再次占卜中" : "抽牌中";
  spread.classList.remove("is-ready");
  spread.innerHTML = "";

  const selected = shuffle(cards).slice(0, 3);
  const intention = intentionInput.value.trim();

  window.setTimeout(() => {
    selected.forEach((card, index) => {
      spread.appendChild(renderCard(card, index));
    });
    spread.classList.add("is-ready");

    saveReading({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      createdAt: new Date().toISOString(),
      intention,
      cards: selected.map((card, index) => ({
        position: positions[index],
        id: card.id,
        deckName: card.deckName,
        title: card.title,
        source: `${card.deckName || "故事牌组"} · ${card.source}`,
        story: card.story,
        keywords: card.keywords,
      })),
    });

    hasDrawn = true;
    if (drawBtnLabel) drawBtnLabel.textContent = "再次占卜";
    drawBtn.disabled = false;
  }, 220);
}

drawBtn.addEventListener("click", drawReading);
logBtn?.addEventListener("click", (event) => {
  event.preventDefault();
  history.replaceState(null, "", "#records");
  showRecords();
});
closeRecordsBtn?.addEventListener("click", hideRecords);
clearRecordsBtn?.addEventListener("click", () => {
  localStorage.removeItem(storageKey);
  renderRecords();
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !recordsView?.hasAttribute("hidden")) hideRecords();
});
window.addEventListener("hashchange", () => {
  if (location.hash === "#records") showRecords();
});
if (drawBtnLabel) drawBtnLabel.textContent = "点击抽牌";
if (location.hash === "#records") showRecords();
