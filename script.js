const companions = [
  ["Hazrat Abu Bakr Siddeeq (RA)", "Siddeeq, Atiq", "The closest friend of the Prophet and the first adult male to accept Islam. The first Caliph after the Messenger of Allah."],
  ["Hazrat Umar ibn al-Khattab (RA)", "Al-Farooq", "The second Caliph, known for justice, simple living and the expansion of the early Islamic state."],
  ["Hazrat Uthman ibn Affan (RA)", "Dhun-Nurain", "The third Caliph, known for generosity and for compiling the Quran in a standard form."],
  ["Hazrat Ali ibn Abi Talib (RA)", "Haider, Murtaza", "The cousin and son-in-law of the Prophet, known for knowledge, courage and eloquence."],
  ["Hazrat Talha ibn Ubaidullah (RA)", "Talha al-Khair", "One of the ten promised Paradise, a generous companion who protected the Prophet at Uhud."],
  ["Hazrat Zubair ibn al-Awwam (RA)", "Hawari-e-Rasool", "One of the ten promised Paradise and a brave warrior in the major battles."],
  ["Hazrat Abdur Rahman ibn Auf (RA)", "Abu Muhammad", "A merchant and early Muslim known for his charity and support of the Muslim community."],
  ["Hazrat Sa'd ibn Abi Waqqas (RA)", "Mustajab-ud-Dawat", "A leading archer and commander who led the Muslim army at Qadisiyyah."],
  ["Hazrat Sa'id ibn Zayd (RA)", "Abul A'war", "One of the ten promised Paradise and an early believer known for piety and humility."],
  ["Hazrat Abu Ubaidah ibn al-Jarrah (RA)", "Amin-ul-Ummah", "One of the ten promised Paradise and a trusted, humble commander."],
  ["Hazrat Bilal ibn Rabah (RA)", "Muazzin-e-Rasool", "The first muezzin of Islam, known for steadfast faith despite severe persecution."],
  ["Hazrat Khalid ibn al-Walid (RA)", "Saifullah", "A brilliant commander who led Muslim armies in decisive campaigns."],
  ["Hazrat Hamza ibn Abdul Muttalib (RA)", "Asadullah", "The uncle of the Prophet and Sayyid-ush-Shuhada, martyred at Uhud."],
  ["Hazrat Ja'far ibn Abi Talib (RA)", "Dhul-Janahain", "Led the migration to Abyssinia and was martyred at Mu'tah."],
  ["Hazrat Abu Ayyub al-Ansari (RA)", "Abu Ayyub", "An Ansari host who welcomed the Prophet in Madinah."],
  ["Hazrat Sa'd ibn Mu'adh (RA)", "Sayyid-ul-Aws", "Chief of the Aws tribe and a devoted supporter of the Prophet."],
  ["Hazrat Sa'd ibn Ubadah (RA)", "Sayyid-ul-Khazraj", "Chief of the Khazraj and a respected leader of the Ansar."],
  ["Hazrat Mu'adh ibn Jabal (RA)", "Mu'allim-ul-Ulama", "A great scholar and Quran teacher sent by the Prophet to Yemen."],
  ["Hazrat Zayd ibn Thabit (RA)", "Katib-ul-Wahi", "The principal scribe of revelation and a key collector of the Quran."],
  ["Hazrat Ubayy ibn Ka'b (RA)", "Sayyid-ul-Qurra", "A chief reciter and teacher of the Quran."],
  ["Hazrat Hassan ibn Thabit (RA)", "Shair-ur-Rasool", "The poet of the Messenger who defended Islam through poetry."],
  ["Hazrat Abu Hurairah (RA)", "Abu Hurairah", "The Companion known for narrating the largest number of hadith."],
  ["Hazrat Abdullah ibn Mas'ud (RA)", "Sahib-us-Siwak", "One of the earliest believers and a leading scholar of Quran recitation."],
  ["Hazrat Salman al-Farsi (RA)", "Salman al-Khair", "A seeker of truth from Persia who suggested the trench at Madinah."],
  ["Hazrat Abu Dhar al-Ghifari (RA)", "Abu Dhar", "Known for honesty, simplicity and speaking against injustice."],
  ["Hazrat Suhaib ar-Rumi (RA)", "Sabiq-ur-Rum", "A Roman-born Companion known for sacrifice, generosity and patience."],
  ["Hazrat Khadijah bint Khuwaylid (RA)", "Tahirah", "The first wife of the Prophet and the first person to accept Islam."],
  ["Hazrat Aisha bint Abi Bakr (RA)", "Siddeeqah, Humaira", "A wife of the Prophet and a great narrator and scholar of hadith."],
  ["Hazrat Fatimah az-Zahra (RA)", "Zahra, Batool", "The beloved daughter of the Prophet and mother of Hasan and Husain."],
  ["Hazrat Sumayyah bint Khayyat (RA)", "The First Martyr", "An early believer remembered for steadfast faith and patience under persecution."],
  ["Hazrat Umm Salamah (RA)", "Ummul Mu'mineen", "A wise wife of the Prophet known for her memory and sound counsel."],
  ["Hazrat Asma bint Abi Bakr (RA)", "Zat-un-Nitaqain", "Known for courage and for helping the Prophet and Abu Bakr during Hijrah."]
];

const $ = id => document.getElementById(id);
const gallery = $("gallery");
let favorites = JSON.parse(localStorage.getItem("sahabaFavorites") || "[]");
let favoritesOnly = false;
let lastName = "";

if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");

function key(name) { return name; }

function card(item) {
  const [name, title, bio] = item;
  const fav = favorites.includes(key(name));
  return `<article class="card" data-name="${name.toLowerCase()}">
    <button class="heart" title="Favorite" aria-label="Favorite ${name}">${fav ? "&#9829;" : "&#9825;"}</button>
    <h3>${name}</h3><h4>${title}</h4><p>${bio}</p>
  </article>`;
}

function updateFavorites() {
  $("favorites").textContent = `${favoritesOnly ? "❤️" : "🤍"} Favourites (${favorites.length})`;
  $("favorites").style.background = favoritesOnly ? "#c0392b" : "";
}

function render() {
  const term = $("search").value.trim().toLowerCase();
  let shown = 0;
  gallery.innerHTML = "";
  companions.forEach(item => {
    const visible = (!favoritesOnly || favorites.includes(key(item[0]))) &&
      (!term || (item[0] + " " + item[1]).toLowerCase().includes(term));
    if (visible) {
      gallery.insertAdjacentHTML("beforeend", card(item));
      shown++;
    }
  });
  $("featured").style.display = term || favoritesOnly ? "none" : "";
  $("empty").style.display = shown ? "none" : "block";
  $("empty").textContent = favoritesOnly && !term ? "No favourites yet. Tap a heart to add one." : "No Sahabi found.";
  bindHearts();
  updateFavorites();
}

function bindHearts() {
  document.querySelectorAll(".heart").forEach(button => {
    button.onclick = () => {
      const name = button.closest(".card").querySelector("h3").textContent;
      favorites = favorites.includes(name) ? favorites.filter(x => x !== name) : [...favorites, name];
      localStorage.setItem("sahabaFavorites", JSON.stringify(favorites));
      render();
      showRandom();
    };
  });
}

function showRandom() {
  let pool = companions.filter(item => !favoritesOnly || favorites.includes(key(item[0])));
  if (pool.length > 1) pool = pool.filter(item => item[0] !== lastName);
  if (!pool.length) return;
  const item = pool[Math.floor(Math.random() * pool.length)];
  lastName = item[0];
  $("featuredCard").innerHTML = card(item);
  bindHearts();
}

$("search").addEventListener("input", render);
$("favorites").addEventListener("click", () => { favoritesOnly = !favoritesOnly; render(); showRandom(); });
$("theme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  $("theme").textContent = dark ? "☀️ Light Mode" : "🌙 Dark Mode";
  localStorage.setItem("theme", dark ? "dark" : "light");
});
if (document.body.classList.contains("dark")) $("theme").textContent = "☀️ Light Mode";
$("randomBtn").addEventListener("click", showRandom);

addEventListener("scroll", () => {
  $("backTop").style.display = scrollY > 300 ? "block" : "none";
});
$("backTop").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

render();
showRandom();
