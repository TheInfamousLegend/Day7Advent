const tree = document.getElementById("tree");
const treeImg = document.getElementById("treeImg");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangBtn = document.getElementById("hangButton");
const cancelBtn = document.getElementById("cancelButton");
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const closeWrite = document.getElementById("closeWrite");
const readBox = document.getElementById("readBox");
const readFrom = document.getElementById("readFrom");
const readMsg = document.getElementById("readMsg");
const closeRead = document.getElementById("closeRead");

// shortcut: stored in localStorage (this browser only); swap for a backend to share gifts across visitors
let gifts = [];
try {
    const saved = JSON.parse(localStorage.getItem("gifts") || "[]");
    if (Array.isArray(saved)) gifts = saved;
} catch {
    gifts = [];
}

let pending = null;

function setPlacing(on) {
    tree.classList.toggle("placing", on);
    hint.hidden = !on;
    cancelBtn.hidden = !on;
    hangBtn.hidden = on;
}

function render() {
    tree.querySelectorAll(".gift").forEach((el) => el.remove());
    count.textContent = `${gifts.length} gift${gifts.length === 1 ? "" : "s"}!`;

    gifts.forEach((g) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "gift";
        btn.style.left = `${g.x}%`;
        btn.style.top = `${g.y}%`;
        btn.ariaLabel = g.from ? `Gift from ${g.from}` : "Open gift";

        const img = document.createElement("img");
        img.src = g.img;
        img.alt = "";
        btn.append(img);

        btn.addEventListener("click", () => {
            readFrom.textContent = g.from ? `From ${g.from}` : "A gift for you!";
            readMsg.textContent = g.msg;
            readBox.showModal();
        });
        tree.append(btn);
    });
}

hangBtn.addEventListener("click", () => setPlacing(true));
cancelBtn.addEventListener("click", () => setPlacing(false));
closeWrite.addEventListener("click", () => writeBox.close());
closeRead.addEventListener("click", () => readBox.close());

treeImg.addEventListener("click", (e) => {
    if (!tree.classList.contains("placing")) return;
    const r = treeImg.getBoundingClientRect();
    pending = {
        x: ((e.clientX - r.left) / r.width) * 100,
        y: ((e.clientY - r.top) / r.height) * 100,
    };
    writeBox.showModal();
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!pending) return;
    const data = new FormData(form);
    const msg = String(data.get("msg") || "").trim();
    if (!msg) return;

    gifts.push({
        img: String(data.get("gift") || "gift1.png"),
        from: String(data.get("from") || "").trim(),
        msg,
        ...pending,
    });
    localStorage.setItem("gifts", JSON.stringify(gifts));
    form.reset();
    pending = null;
    writeBox.close();
    setPlacing(false);
    render();
});

render();
