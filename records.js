const storageKey = "storyTarotReadings";
const list = document.querySelector("#recordsList");
const clearBtn = document.querySelector("#clearRecords");
const cardsById = new Map((window.STORY_TAROT_CARDS || []).map((card) => [card.id, card]));

function formatDate(value) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function getRecords() {
  return JSON.parse(localStorage.getItem(storageKey) || "[]");
}

function renderRecords() {
  const records = getRecords();
  list.innerHTML = "";

  if (!records.length) {
    list.innerHTML = `
      <article class="empty-state">
        <p class="kicker">No Records</p>
        <h2>还没有占卜记录</h2>
        <p>回到抽卡页完成一次三牌阵后，这里会自动保存您的灵感线索。</p>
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
      const source = cardsById.get(snapshot.id) || snapshot;
      const card = document.createElement("section");
      card.className = "record-card";
      card.innerHTML = `
        <p class="position-label">${snapshot.position}</p>
        <h3>${source.title}</h3>
        <p class="source">${source.source}</p>
        <div class="record-story">${source.story}</div>
        <div class="keywords">${source.keywords.map((keyword) => `<span>${keyword}</span>`).join("")}</div>
      `;
      cardWrap.appendChild(card);
    });

    list.appendChild(item);
  });
}

clearBtn.addEventListener("click", () => {
  localStorage.removeItem(storageKey);
  renderRecords();
});

renderRecords();
