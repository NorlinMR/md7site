const btn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");
const qrBox = document.getElementById("qrResult");
const qrColor = document.getElementById("qrColor");
const logoInput = document.getElementById("logoInput");
const historyList = document.getElementById("history");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");

loadHistory();

btn.addEventListener("click", () => {
  const text = document.getElementById("qrText").value.trim();
  if (!text) return alert("Enter text or URL");

  qrBox.innerHTML = "";
  downloadBtn.disabled = true;

  new QRCode(qrBox, {
    text,
    width: 300,
    height: 300,
    colorDark: qrColor.value,
    colorLight: "#ffffff"
  });

  setTimeout(() => {
    downloadBtn.disabled = false;
    addLogo();
    saveHistory(text);
    loadHistory();
  }, 300);
});

downloadBtn.addEventListener("click", () => {
  const img = qrBox.querySelector("img") || qrBox.querySelector("canvas");
  const link = document.createElement("a");
  link.href = img.src || img.toDataURL();
  link.download = "qr-code.png";
  link.click();
});

function addLogo() {
  if (!logoInput.files.length) return;

  const logo = document.createElement("img");
  logo.src = URL.createObjectURL(logoInput.files[0]);
  logo.style.position = "absolute";
  logo.style.width = "50px";
  logo.style.top = "50%";
  logo.style.left = "50%";
  logo.style.transform = "translate(-50%, -50%)";

  qrBox.appendChild(logo);
}

function saveHistory(text) {
  const history = JSON.parse(localStorage.getItem("qrHistory")) || [];
  history.unshift({ text, date: new Date().toLocaleString() });
  localStorage.setItem("qrHistory", JSON.stringify(history.slice(0, 10)));
}

function loadHistory() {
  const history = JSON.parse(localStorage.getItem("qrHistory")) || [];
  historyList.innerHTML = "";

  history.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.date} → ${item.text}`;
    historyList.appendChild(li);
  });
}
function clearHistory() {
  localStorage.removeItem("qrHistory");
  loadHistory();
} 
clearHistoryBtn.addEventListener("click", ()=> {
  if (confirm("Are you sure you want to clear history?")) {
    localStorage.removeItem("qrHistory");
    loadHistory();
  }
});
