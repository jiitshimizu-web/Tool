const fields = [
  "systemName", "purpose", "background", "owner", "users", "scope", "outOfScope",
  "customFunctions", "availability", "concurrentUsers", "responseTime",
  "securityLevel", "dataItems", "constraints", "systemType", "operation",
  "frontend", "backend", "database", "devices", "network", "backup",
  "architectureNote"
];

const form = document.getElementById("systemForm");

function getValue(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}

function displayValue(id) {
  const value = getValue(id);
  const unselectedIds = [
    "availability", "concurrentUsers", "responseTime", "securityLevel",
    "systemType", "operation", "frontend", "backend", "database",
    "devices", "network", "backup"
  ];
  return value || (unselectedIds.includes(id) ? "未選択" : "未入力");
}

function updateDocuments() {
  fields.forEach(id => {
    document.querySelectorAll(`[data-field="${id}"]`).forEach(el => {
      el.textContent = displayValue(id);
    });
  });

  const systemName = getValue("systemName");
  document.querySelectorAll(".doc-system-name").forEach(el => {
    el.textContent = systemName || "システム名未入力";
  });

  updateFunctionList();
  updateProgress();
  saveLocal();
}

function updateFunctionList() {
  const selected = [...document.querySelectorAll('input[name="functions"]:checked')]
    .map(input => input.value);

  const custom = getValue("customFunctions")
    .split(/\r?\n/)
    .map(v => v.trim())
    .filter(Boolean);

  const functions = [...selected, ...custom];
  const preview = document.getElementById("functionPreview");
  preview.innerHTML = "";

  if (functions.length === 0) {
    preview.innerHTML = "<li>未選択</li>";
    return;
  }

  functions.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item}を提供する。`;
    preview.appendChild(li);
  });
}

function updateProgress() {
  const targets = [
    "systemName", "purpose", "background", "owner", "users", "scope",
    "availability", "concurrentUsers", "securityLevel", "dataItems",
    "systemType", "operation", "frontend", "backend", "database",
    "devices", "network", "backup"
  ];

  let completed = targets.filter(id => getValue(id)).length;
  const hasFunction = document.querySelector('input[name="functions"]:checked') || getValue("customFunctions");
  if (hasFunction) completed += 1;

  const total = targets.length + 1;
  const percent = Math.round((completed / total) * 100);
  document.getElementById("progressText").textContent = `${percent}%`;
  document.getElementById("progressFill").style.width = `${percent}%`;
}

function setToday() {
  const now = new Date();
  const text = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
  document.querySelectorAll(".doc-date").forEach(el => el.textContent = text);
}

function saveLocal() {
  const data = {};
  fields.forEach(id => data[id] = getValue(id));
  data.functions = [...document.querySelectorAll('input[name="functions"]:checked')]
    .map(input => input.value);
  localStorage.setItem("systemDocumentToolData", JSON.stringify(data));
}

function loadLocal() {
  const raw = localStorage.getItem("systemDocumentToolData");
  if (!raw) return;
  try {
    const data = JSON.parse(raw);
    fields.forEach(id => {
      if (document.getElementById(id) && data[id] !== undefined) {
        document.getElementById(id).value = data[id];
      }
    });
    document.querySelectorAll('input[name="functions"]').forEach(input => {
      input.checked = (data.functions || []).includes(input.value);
    });
  } catch (error) {
    console.warn("保存データを読み込めませんでした。", error);
  }
}

function loadSample() {
  const sample = {
    systemName: "学生出席管理システム",
    purpose: "出席情報の記録と集計を効率化し、教員と事務職員の作業時間を削減する。",
    background: "現在は紙とExcelで管理しているため、転記ミスや集計作業の負担が発生している。",
    owner: "教務部",
    users: "教員、学生、事務職員",
    scope: "学生の出席登録、出席状況の確認、授業別・学生別の集計、CSV出力を対象とする。",
    outOfScope: "成績評価、学費管理、保護者への自動連絡は今回の対象外とする。",
    customFunctions: "欠席が一定回数を超えた学生の表示\n授業別の出席率表示",
    availability: "毎日 6:00～23:00",
    concurrentUsers: "101～300人",
    responseTime: "通常操作は3秒以内",
    securityLevel: "標準：権限管理・通信暗号化",
    dataItems: "学籍番号、氏名、クラス、授業名、出席日時、出席区分、担当教員",
    constraints: "学校内LANで利用する。既存のWindowsパソコンとタブレットを使用する。開発期間は3か月とする。",
    systemType: "Webシステム",
    operation: "校内・社内サーバー",
    frontend: "HTML・CSS・JavaScript",
    backend: "Node.js・Express",
    database: "SQLite",
    devices: "パソコン・タブレット",
    network: "校内・社内LANのみ",
    backup: "サーバー保存と利用者PC保存を併用",
    architectureNote: "授業中の同時利用を考慮し、シンプルな画面構成とする。将来はスマートフォン対応も検討する。"
  };

  Object.entries(sample).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el) el.value = value;
  });

  const checks = [
    "ログイン・利用者認証", "データの登録", "データの検索・一覧表示",
    "データの編集・削除", "集計・グラフ表示", "CSV・Excel出力", "PDF・印刷"
  ];
  document.querySelectorAll('input[name="functions"]').forEach(input => {
    input.checked = checks.includes(input.value);
  });

  updateDocuments();
}

function clearAll() {
  if (!confirm("入力内容をすべてクリアしますか？")) return;
  form.reset();
  localStorage.removeItem("systemDocumentToolData");
  updateDocuments();
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

document.querySelectorAll(".preview-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".preview-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".document").forEach(d => d.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.doc).classList.add("active");
  });
});

form.addEventListener("input", updateDocuments);
form.addEventListener("change", updateDocuments);

document.getElementById("sampleBtn").addEventListener("click", loadSample);
document.getElementById("clearBtn").addEventListener("click", clearAll);
document.getElementById("printBtn").addEventListener("click", () => window.print());

setToday();
loadLocal();
updateDocuments();
