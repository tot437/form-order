let loginForm = document.getElementById("loginForm");
let username = document.getElementById("name");
let phoneNumber = document.getElementById("phone");
let Address = document.getElementById("message");
let products = document.getElementById("order");
let shopingPrice = document.getElementById("price");

const STORAGE_KEY = "orders_csv_data";
let orders = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

function getNow() {
  return new Date().toLocaleString("ar-EG");
}

function saveOrders() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

// إنشاء زر تحميل CSV تلقائياً أسفل الفورم
function addDownloadButton() {
  if (!loginForm || document.getElementById("downloadCsvBtn")) return;
  const btn = document.createElement("button");
  btn.id = "downloadCsvBtn";
  btn.type = "button";
  btn.textContent = "تحميل ملف Excel (CSV)";
  btn.style.marginTop = "12px";
  btn.addEventListener("click", downloadCsv);
  loginForm.insertAdjacentElement("afterend", btn);
}
