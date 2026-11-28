const ADMIN_ID = 7992918113; // <-- O'Z TELEGRAM ID RAQAMINGIZNI YOZING

const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
if (tg) {
  tg.expand();
  tg.ready();
  if (tg.initDataUnsafe && tg.initDataUnsafe.user) {
    const uid = tg.initDataUnsafe.user.id;
    document.getElementById("ref-link").value = "https://t.me_" + uid;
    if (uid === ADMIN_ID) {
      document.getElementById("t-admin").style.display = "flex";
    }
  }
}

let bal = 3000, bet = 10, game = "rocket", winChance = 0.75;
let myBag = [];
let fly = false, mult = 1.00, tmr = null, crash = 2.0;
let cow = false, lane = -1, cwin = 0, pvp = false;

const shopGifts = [
  { name: "Toy Bear", price: 351, icon: "🧸", bg: "linear-gradient(135deg, #965b32, #573218)" },
  { name: "Eternal Rose", price: 359, icon: "🌹", bg: "linear-gradient(135deg, #782e44, #451624)" },
  { name: "Flying Broom", price: 364, icon: "🧹", bg: "linear-gradient(135deg, #4b5a70, #293240)" },
  { name: "Skull Flower", price: 382, icon: "🌺", bg: "linear-gradient(135deg, #79318f, #451854)" },
  { name: "Sharp Tongue", price: 391, icon: "👅", bg: "linear-gradient(135deg, #8f2a37, #52141c)" },
  { name: "Ramen Bowl", price: 396, icon: "🍜", bg: "linear-gradient(135deg, #b05620, #69300e)" },
  { name: "Spring Cake", price: 404, icon: "🎂", bg: "linear-gradient(135deg, #9e2b4a, #5c1427)" },
  { name: "Snake 2025", price: 404, icon: "🐍", bg: "linear-gradient(135deg, #2d6e45, #173d25)" },
  { name: "TG Backpack", price: 404, icon: "🎒", bg: "linear-gradient(135deg, #3e557d, #202e47)" },
  { name: "Flamingo", price: 404, icon: "🦩", bg: "linear-gradient(135deg, #ad3b6b, #631d3b)" },
  { name: "Eternal Candle", price: 404, icon: "🕯️", bg: "linear-gradient(135deg, #8c2b36, #52141b)" },
  { name: "Lol Pop", price: 404, icon: "🍭", bg: "linear-gradient(135deg, #b52b58, #6b1430)" },
  { name: "Heart Locket", price: 441, icon: "💖", bg: "linear-gradient(135deg, #db1d68, #870c3d)" },
  { name: "Snoop Dog", price: 448, icon: "🐶", bg: "linear-gradient(135deg, #8a4829, #4f2613)" },
  { name: "Ice Cream", price: 449, icon: "🍦", bg: "linear-gradient(135deg, #74479c, #41235c)" },
  { name: "Electric Skull", price: 459, icon: "💀", bg: "linear-gradient(135deg, #59518f, #322d54)" },
  { name: "Kissed Frog", price: 460, icon: "👑", bg: "linear-gradient(135deg, #8a7322, #4d3f0e)" },
  { name: "Genie Lamp", price: 465, icon: "🪔", bg: "linear-gradient(135deg, #9a5526, #5c3012)" },
  { name: "Signet Ring", price: 468, icon: "💍", bg: "linear-gradient(135deg, #a88225, #614910)" },
  { name: "Vintage Cigar", price: 486, icon: "🚬", bg: "linear-gradient(135deg, #873c2b, #4d1f15)" },
  { name: "Swiss Watch", price: 504, icon: "⌚", bg: "linear-gradient(135deg, #2b6b66, #163d3a)" },
  { name: "Scared Cat", price: 531, icon: "🙀", bg: "linear-gradient(135deg, #6e59a6, #3e3063)" },
  { name: "Astral Shard", price: 576, icon: "🔮", bg: "linear-gradient(135deg, #723196, #401857)" },
  { name: "Jason Mask", price: 600, icon: "🎭", bg: "linear-gradient(135deg, #8a3a25, #4f1e11)" },
  { name: "Precious Peach", price: 621, icon: "🍑", bg: "linear-gradient(135deg, #b04328, #662312)" },
  { name: "Durov's Cap", price: 702, icon: "🧢", bg: "linear-gradient(135deg, #2c5694, #173157)" },
  { name: "Plush Pepe", price: 801, icon: "🐸", bg: "linear-gradient(135deg, #276e3f, #144023)" }
];

function msg(text) {
  const t = document.getElementById("toast");
  t.innerText = text;
  t.style.display = "block";
  clearTimeout(t._id);
  t._id = setTimeout(() => { t.style.display = "none"; }, 2000);
}

function ui() {
  document.getElementById("bal").innerText = bal;
  document.getElementById("bag").innerText = myBag.length;
  document.getElementById("bet").innerText = bet;
  const btn = document.getElementById("mbtn");
  if (game === "rocket") {
    btn.innerText = fly ? "Yutuqni olish (" + Math.round(bet * mult) + " ⭐)" : "Raketa uchirish (" + bet + " ⭐)";
  } else if (game === "cow") {
    btn.innerText = cow ? "Yutuqni olish (" + cwin + " ⭐)" : "Yo'lga chiqish (" + bet + " ⭐)";
  } else {
    btn.innerText = "PvP Jang boshlash (" + bet + " ⭐)";
  }
}

function setBet(v) { bet = v; ui(); }
function modBet(m) { bet = Math.max(10, Math.round(bet * m)); ui(); }

function betWithNft() {
  if (myBag.length === 0) return msg("Inventaringizda NFT sovg'a yo'q!");
  const nft = myBag.pop();
  bet = nft.price;
  ui();
  msg(nft.name + " (" + nft.price + " ⭐) stavkaga qo'yildi!");
}

function openTab(tab) {
  ["dokon", "sotuv", "oyin", "ref", "admin"].forEach(t => {
    document.getElementById("t-" + t).classList.remove("active");
  });
  document.getElementById("t-" + tab).classList.add("active");
  document.getElementById("sec-market").style.display = "none";
  document.getElementById("sec-oyin").style.display = "none";
  document.getElementById("sec-ref").style.display = "none";
  document.getElementById("sec-admin").style.display = "none";

  if (tab === "dokon") {
    document.getElementById("sec-market").style.display = "block";
    document.getElementById("market-heading").innerText = "🛍️ NFT Hadya Do'koni (" + shopGifts.length + " ta)";
    renderShop();
  } else if (tab === "sotuv") {
    document.getElementById("sec-market").style.display = "block";
    document.getElementById("market-heading").innerText = "🎒 Mening Inventarim (90% qayta sotish)";
    renderBag();
  } else if (tab === "oyin") {
    document.getElementById("sec-oyin").style.display = "block";
  } else if (tab === "ref") {
    document.getElementById("sec-ref").style.display = "block";
  } else if (tab === "admin") {
    document.getElementById("sec-admin").style.display = "block";
  }
}

function renderShop() {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  shopGifts.forEach(g => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<div class="ribbon">NFT</div><div class="icon-box" style="background:${g.bg}">${g.icon}</div><div class="item-title">${g.name}</div><div class="item-price">⭐ ${g.price}</div>`;
    card.onclick = () => {
      if (bal >= g.price) { bal -= g.price; myBag.push({ ...g }); ui(); msg(g.name + " sotib olindi!"); }
      else msg("Yulduzlar yetarli emas!");
    };
    grid.appendChild(card);
  });
}

function renderBag() {
  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  if (myBag.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:#94a3b8;">Inventaringiz bo\'sh. Do\'kondan NFT sotib oling!</div>';
    return;
  }
  myBag.forEach((g, idx) => {
    const sellPrice = Math.round(g.price * 0.9);
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<div class="icon-box" style="background:${g.bg}">${g.icon}</div><div class="item-title">${g.name}</div><button class="sell-btn">Sotish (+${sellPrice} ⭐)</button>`;
    card.onclick = () => { bal += sellPrice; myBag.splice(idx, 1); ui(); renderBag(); msg("Sotildi: +" + sellPrice + " ⭐"); };
    grid.appendChild(card);
  });
}

function setGame(g) {
  game = g;
  ["rocket", "cow", "pvp"].forEach(x => {
    document.getElementById("p-" + x).classList.remove("active");
    document.getElementById("v-" + x).style.display = "none";
  });
  document.getElementById("p-" + g).classList.add("active");
  document.getElementById("v-" + g).style.display = "flex";
  ui();
}

function resetLanes() {
  [0, 1, 2].forEach(i => document.getElementById("l" + i).classList.remove("ok"));
}

function playGame() {
  if (game === "rocket") {
    if (!fly) {
      if (bal < bet) return msg("Yulduzlar yetarli emas!");
      bal -= bet; fly = true; mult = 1.00;
      const maxRange = winChance > 0.5 ? 3.2 : 1.5;
      crash = +(1.15 + Math.random() * maxRange).toFixed(2);
      document.getElementById("rstat").innerText = "Raketa uchmoqda...";
      document.getElementById("remoji").classList.add("fly");
      ui();
      tmr = setInterval(() => {
        mult = +(mult + 0.04).toFixed(2);
        document.getElementById("rmult").innerText = mult.toFixed(2) + "x";
        ui();
        if (mult >= crash) {
          clearInterval(tmr); fly = false;
          document.getElementById("remoji").classList.remove("fly");
          document.getElementById("rstat").innerText = "Portladi! (" + crash + "x)";
          ui();
        }
      }, 120);
    } else {
      clearInterval(tmr); fly = false;
      const win = Math.round(bet * mult); bal += win;
      document.getElementById("remoji").classList.remove("fly");
      document.getElementById("rstat").innerText = "Yutdingiz: +" + win + " ⭐";
      ui();
    }
  } else if (game === "cow") {
    if (!cow) {
      if (bal < bet) return msg("Yulduzlar yetarli emas!");
      bal -= bet; cow = true; lane = -1; cwin = bet;
      resetLanes(); ui();
      msg("Endi ×1.31 yo'lakni bosing!");
    } else if (lane >= 0) {
      bal += cwin; msg("Yutuq olindi: +" + cwin + " ⭐");
      cow = false; lane = -1; cwin = 0; resetLanes(); ui();
    }
  } else if (!pvp) {
    if (bal < bet) return msg("Yulduzlar yetarli emas!");
    pvp = true; bal -= bet; ui();
    const ring = document.getElementById("ring"), text = document.getElementById("ptext");
    ring.classList.add("spin"); text.innerHTML = "Raqib<br>topildi!";
    ring.style.transform = "rotate(" + (1080 + Math.floor(Math.random() * 360)) + "deg)";
    setTimeout(() => {
      const won = Math.random() < winChance;
      ring.style.transition = "none"; ring.style.transform = "rotate(0deg)"; ring.classList.remove("spin");
      if (won) { const prize = Math.round(bet * 1.9); bal += prize; ui(); text.innerHTML = "G'alaba!<br>+" + prize + " ⭐"; }
      else text.innerHTML = "Raqib<br>yutdi!";
      setTimeout(() => { ring.style.transition = "transform 2s ease"; text.innerHTML = "Raqib<br>kutilmoqda..."; pvp = false; }, 1200);
    }, 2050);
  }
}

function stepCow(idx, m) {
      
