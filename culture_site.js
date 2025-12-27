document.addEventListener('DOMContentLoaded', function() {

  const data = [{
    name : "The Great Pyramids Of Giza", 
    desc:"Standing proudly on the Giza Plateau in the capital of Egypt, Cairo, the Great Pyramids of Giza are some of the most iconic and enduring monuments ever built. These colossal structures, estimated to be over 4,500 years old, were constructed as tombs for Pharaohs Khufu (Cheops), Khafre (Chephren), and Menkaure (Mykerinus) during the 4th dynasty of the Old Kingdom.The Great Pyramids of Giza are a UNESCO World Heritage Site and are considered one of the Seven Wonders of the Ancient World. They continue to inspire awe and wonder in visitors from around the globe, serving as a testament to the ingenuity and perseverance of the ancient Egyptians.",
    row1:"8:00 AM > 6:00 PM",
    row2:"1:00 PM > 8:00 PM",
    imgsrc: "images/Pyramids.jpg",
    imgalt: "The Great Pyramids Of Giza",
    egyprice:"10 L.E.",
    price:"100 L.E."},
    {
    name : "Baron Empain Palace", 
    desc:"Rising from the sands like a mirage, the Baron Empain Palace, also known as Le Palais Hindou (The Hindu Palace), is a captivating landmark in Heliopolis, a suburb northeast of Cairo, Egypt.  This architectural marvel, built in the early 20th century, stands as a testament to a bygone era of eccentricity and grandeur.The palace was the brainchild of Belgian industrialist Edouard Empain, who envisioned a luxurious oasis in the desert. Inspired by his travels to Southeast Asia, particularly the temples of Angkor Wat in Cambodia and Orissa in India, Empain commissioned a French architect to bring his vision to life. The resulting structure, completed in 1911, is a remarkable fusion of Eastern and Western architectural styles.",
    row1:"10:00 AM > 5:00 PM",
    row2:"12:00 PM > 8:00 PM",
    imgsrc: "images/BaronEmpain.jpg",
    imgalt: "Baron Empain Palace",
    egyprice:"15 L.E.",
    price:"150 L.E."},
    {
    name :"Salah Al Din Al Ayoubi Citadel", 
    desc:"Soaring above the vibrant city of Cairo, the Citadel of Salah al-Din al-Ayyubi (Saladin) stands as a majestic testament to a bygone era. Built in the late 12th century by the legendary Muslim leader, this imposing fortress has witnessed centuries of power struggles, cultural exchange, and architectural brilliance.Beyond its military significance, the Citadel also served as a seat of power for various dynasties. The opulent Muhammad Ali Mosque, built in the early 19th century, dominates the complex with its alabaster facade and soaring minarets. Stepping inside, you'll be greeted by intricate mosaics, ornate chandeliers, and a sense of serenity amidst the fortress walls.",
    row1:"9:00 AM > 5:00 PM",
    row2:"10:00 AM > 9:00 PM",
    imgsrc: "images/CairoCitadel.jpg",
    imgalt: "Salah Al Din Citadel",
    egyprice:"10 L.E.",
    price:"100 L.E."},
    {
    name :"Alexandria Bibliotheca", 
    desc:"Standing proudly on the shores of the Mediterranean Sea in Alexandria, Egypt, the Bibliotheca Alexandria serves as a 21st-century successor to the legendary Library of Alexandria. Opened in 2002, it embodies the spirit of its ancient counterpart, aiming to be a universal library and a center for learning in the modern world.",
    row1:"6:00 AM > 10:00 PM",
    row2:"10:00 AM > 8:00 PM",
    imgsrc: "images/LibraryAlexandria.jpg",
    imgalt: "Alexandria Bibliotheca",
    egyprice:"5 L.E.",
    price:"50 L.E."},
    {
    name :"Qaitbay Citadel", 
    desc:"Qaitbay Citadel, also known as Qaitbay Fort, is a majestic 15th-century defensive fortress situated on the eastern tip of the Pharos Island in Alexandria, Egypt. It proudly stands guard at the mouth of the Eastern Harbour, a testament to the city's rich history and strategic importance.",
    row1:"8:00 AM > 6:00 PM",
    row2:"1:00 PM > 6:00 PM",
    imgsrc: "images/Qaitbay.jpg",
    imgalt: "Qaitbay Citadel",
    egyprice:"10 L.E.",
    price:"100 L.E."},
    {
    name :"Royal Jewellery Museum", 
    desc:"Step back in time and enter a world of glittering opulence at the Royal Jewelry Museum in Alexandria, Egypt. Housed within the former palace of Princess Fatma Al-Zahra, the museum transcends the boundaries of a typical exhibition space. Imagine yourself strolling through elegant halls, their ceilings adorned with gilded artistry, each room a treasure trove waiting to be unveiled.",
    row1:"10:00 AM > 4:00 PM",
    row2:"12:00 PM > 6:00 PM",
    imgsrc: "images/Alexmuseum.jpg",
    imgalt: "Alexandria Museum",
    egyprice:"20 L.E.",
    price:"200 L.E."},
    {
    name :"Temple of the Oracle", 
    desc:"In the heart of the Fayoum Oasis, bathed in the golden glow of the desert sun, stands the Temple of the Oracle, a majestic testament to the mysteries of the ancient world. Atop a rugged rock formation, the temple's weathered stones whisper tales of Amun, the powerful sun god, and the pronouncements delivered by his revered oracle.  Once a beacon of hope for those seeking divine guidance, the temple's aura of grandeur lingers, inviting visitors to explore its storied past and contemplate the enduring allure of the Ancient Egypt.",
    row1:"8:00 AM > 5:00 PM",
    row2:"9:00 AM > 6:00 PM",
    imgsrc: "images/Oracle.jpg",
    imgalt: "Temple of the Oracle",
    egyprice:"10 L.E.",
    price:"75 L.E."},
    {
    name :"Luxor Temple", 
    desc:"Luxor Temple, also known as the \"Southern sanctuary\" rises majestically on the east bank of the Nile River, casting a long shadow over the modern city of Luxor (ancient Thebes). This magnificent structure, constructed over centuries by pharaohs like Ramses II and Amenhotep III, stands as a powerful testament to the grandeur and devotion of the New Kingdom era. Imagine colossal sandstone walls adorned with intricate hieroglyphs depicting pharaohs vanquishing enemies and making offerings to the gods. Towering pylons, gateways guarded by sphinxes, frame the entrance, beckoning you into a world steeped in myth and legend. Sunlight bathes the hypostyle hall, its towering columns forming a forest of stone that seems to reach for the heavens. Here, echoes of ancient rituals and hymns would have once resonated, creating an atmosphere of awe and reverence.",
    row1:"8:00 AM > 8:00 PM",
    row2:"12:00 PM > 9:00 PM",
    imgsrc: "images/Luxortemple.jpg",
    imgalt: "Luxor Temple",
    egyprice:"20 L.E.",
    price:"200 L.E."},
]
  const params = window.location.search;
  const id = params.split("=")[1];


  date.min = new Date().toISOString().split("T")[0];
  date.value = new Date().toISOString().split("T")[0];
  
  culture_site_name.innerHTML = data[id].name;
  culture_site_desc.innerHTML = data[id].desc;
  row1.innerHTML = data[id].row1;
  row2.innerHTML = data[id].row2;
  row3.innerHTML = data[id].egyprice;
  row4.innerHTML = data[id].price;
  csite_img.src = data[id].imgsrc;
  csite_img.alt = data[id].imgalt;
});