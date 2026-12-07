/* Edit game and profile content here. Image paths are listed in README.md. */
window.SITE_DATA = {
  recommended: [
    { title: "God of Domi II", price: 20.99, oldPrice: 50.99, tags: ["Domi", "Story", "Action", "Singleplayer"], description: "God of Domi II ist ein Action-Adventure, in dem du als Domi gegen mächtige Gegner aus der griechischen Mythologie kämpfst.", image: "assets/img/store/recommended/godofdomi/main.jpg", screenshots: ["assets/img/store/recommended/godofdomi/screenshot-1.jpeg", "assets/img/store/recommended/godofdomi/screenshot-2.png", "assets/img/store/recommended/godofdomi/screenshot-3.jpeg", "assets/img/store/recommended/godofdomi/screenshot-4.webp"] },
    { title: "Dead by Domi", price: 25.99, oldPrice: 42.99, tags: ["Domi", "Coop", "Horror", "Multiplayer"], description: "Auf ewig in einer finsteren Dimension gefangen, in der selbst der Tod keine Erlösung bringt, versuchen vier Domis zusammen mit ihrer wissbegierigen Azubigruppe zu entkommen und einen weiteren Tag zu erleben.", image: "assets/img/store/recommended/deadbydomi/main.png", screenshots: ["assets/img/store/recommended/deadbydomi/screenshot-1.png", "assets/img/store/recommended/deadbydomi/screenshot-2.jpeg", "assets/img/store/recommended/deadbydomi/screenshot-3.jpeg", "assets/img/store/recommended/deadbydomi/screenshot-4.jpeg"] },
    { title: "Minecraft", price: 15.99, oldPrice: 25, tags: ["Multiplayer", "Open World", "BedWars", "Terraria Clone"], description: "Eine komische Welt geformt aus (Text-)Blöcken, wilden Azubis und Teamarbeit. Du kannst den Arbeitstag überstehen, ob Büro oder mobiles Arbeiten – die Entscheidung liegt bei deinem Vorgesetzten.", image: "assets/img/store/recommended/minecraft/main.png", screenshots: ["assets/img/store/recommended/minecraft/screenshot-1.jfif", "assets/img/store/recommended/minecraft/screenshot-2.jfif", "assets/img/store/recommended/minecraft/screenshot-3.jfif", "assets/img/store/recommended/minecraft/screenshot-4.jfif"] }
  ],
  offers: [
    { title: "Red Dead Redemption 2", price: 19.79, oldPrice: 59.99, image: "assets/img/store/specialoffers/rdr.png" },
    { title: "Terraria", price: 29.99, oldPrice: 69.99, image: "assets/img/store/specialoffers/terraria.png" },
    { title: "Expedition 33", price: 14.99, oldPrice: 49.99, image: "assets/img/store/specialoffers/expedition.png" }
  ],
  trending: [
    { title: "Pokemon", price: 29.99, tags: ["Singleplayer", "Adventure", "Psychological Horror", "Arbeitszeitbetrug"], image: "assets/img/store/trending/pokemon.png" },
    { title: "Genshin Impact", price: null, tags: ["Open World", "Let's Go Gambling", "Aww Dang it", "Arbeitszeitbetrug"], image: "assets/img/store/trending/genshin.jfif" }
  ],
  people: {
    azubi: [
      { name: "Hasieber Luca", image: "assets/img/library/group/luca-hasieber.jpg", nickname: "Kaffepausen Luca", age: "16", hobbies: "Kaffepause, programmieren, Klavier spielen", favorite: "Minecraft", games: "103" },
      { name: "Sebastian Kleber", image: "assets/img/library/group/sebastian-kleber.jpg", nickname: "Basti", age: "16", hobbies: "Handball, Gaming, Programmieren", favorite: "Red Dead Redemption 2", games: "160" },
      { name: "Lumme Mick", image: "assets/img/library/group/mick-lumme.jpg", nickname: "Miki Mouse", age: "16", hobbies: "Gaming, Musik", favorite: "Terraria, Pokemon Ruby", games: "45" },
      { name: "Mohr Mark", image: "assets/img/library/group/mark-mohr.jpg", nickname: "Mable", age: "20", hobbies: "Zeichnen, Gaming, Gitarre", favorite: "Expedition 33", games: "76" },
      { name: "Moritz Jan", image: "assets/img/library/group/jan-moritz.jpg", nickname: "Kaffepausen Jan", age: "19", hobbies: "Gaming, programmieren", favorite: "Minecraft", games: "49" },
      { name: "Müller Luan", image: "assets/img/library/group/luan-mueller.jpg", nickname: "Kinglui", age: "17", hobbies: "Gaming, Feuerwehr, Programmieren", favorite: "Minecraft, Terraria, GTA 5", games: "200" },
      { name: "Nowak Elias", image: "assets/img/library/group/elias-novak.jpg", nickname: "Eliasch; Ellöriss", age: "18", hobbies: "Gaming, Volleyball, Badminton", favorite: "Minecraft, Genshin, HOIV", games: "44", quote: "Die Hoffnung stirbt zuletzt. Aber sie stirbt. Und zwar schnell." },
      { name: "Polat Emirkan", image: "assets/img/library/group/emirkan-polat.jpg", nickname: "Emi", age: "22", hobbies: "Musik, lesen", favorite: "Terraria", games: "149", quote: "Das was Kierkegaard sagt sagte" },
      { name: "Velten Luca", image: "assets/img/library/group/luca-velten.jpg", nickname: "Lenox; Lutzer; Felden pyjiër Luca", age: "20", hobbies: "Tennis, Gaming, Programmieren", favorite: "Minecraft, CoD, Tarkov", games: "88", quote: "You do you, I do me" },
      { name: "Wilden Finn", image: "assets/img/library/group/finn-wilden.jpg", nickname: "Finny, Wylden", age: "20", hobbies: "Gaming, Kochen", favorite: "Pokemon Soul Silver", games: "105", quote: "Jetzt ne Kippe" }
    ],
    ausbilder: [
      { name: "Dominik Schumacher", image: "assets/img/library/executive/dominik-schumacher.jpg", nickname: "Domi, Dom Dom, Domtendo", age: "38", hobbies: "Gaming, Tabletop, Musik, Filme, Sport, Sprachen", favorite: "Dark Souls", games: "618" },
      { name: "Hubertus", image: "assets/img/library/executive/ube.png", nickname: "linux", age: "22", hobbies: "Fußball, Volleyball, Basketball, American Football", favorite: "Webseiten mit Angular", games: "Unendlich", quote: "Ein Goldfisch ist auch nur ein Fisch" },
      { name: "Agnes Rösch", image: "assets/img/library/executive/agnes.png", nickname: "Angy", age: "18", hobbies: "Clashy", favorite: "12305 Trophäen in Clashy", games: "Keine", quote: "Viele Trophäen in Clashy" },
      { name: "Tim Hess", image: "assets/img/library/executive/tim-hess.png", nickname: "Garimos", age: "25", hobbies: "Motorrad, Gaming, Linux", favorite: "Monster Hunter", games: "108", quote: "Wir werden die Pfeiler der Unterdrückung zum Einsturz bringen! Wir werden das Großkapital in seinen Grundfesten erschüttern! Und wenn es eine Ewigkeit dauert!" }
    ],
    vorstand: [
      { name: "Andrea Nahles", image: "assets/img/library/executive/andrea-nahles.jpg" },
      { name: "Daniel Terzenbach", image: "assets/img/library/executive/daniel-terzenbach.jpg" },
      { name: "Vanessa Ahuja", image: "assets/img/library/executive/vanessa-ahuja.jpg" },
      { name: "Dr. Katrin Krömer", image: "assets/img/library/executive/katrin-kroemer.jpg" }
    ]
  }
};
