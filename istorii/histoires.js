/* Короткие истории — liste des histoires.
   Pour ajouter une histoire : copier un bloc { … }.
   cat : "fr" = poèmes français, "ru" = poèmes russes (lus en français, original russe affiché à part dans orig).
   dur : 0 = pas encore enregistré (le lecteur affiche « Запись скоро »).
   photo : image dans istorii/ (vide = cadre sans photo) ; lines : ["français","russe","début-fin en secondes"], null = espace. */
window.HISTOIRES = [
 {slug:"le-corbeau-et-le-renard", cat:"fr", ru:"Ворон и Лис", fr:"Le Corbeau et le Renard", auteur:"Jean de La Fontaine", dur:94, photo:"le-corbeau-et-le-renard.jpg",
  intro:"Эту басню в России знают по Крылову — «Ворона и сыр». А вот оригинал Лафонтена (1668), на французском.", lines:[
  ["Maître Corbeau, sur un arbre perché,", "Господин Ворон, сидя на дереве,", "4.10-6.74"],
  ["Tenait en son bec un fromage.", "Держал в клюве сыр.", "7.90-10.32"],
  ["Maître Renard, par l'odeur alléché,", "Господин Лис, привлечённый запахом,", "12.70-15.54"],
  ["Lui tint à peu près ce langage :", "Сказал ему примерно так:", "17.40-19.78"],
  null,
  ["« Hé ! bonjour, Monsieur du Corbeau.", "«Эй! Здравствуйте, господин Ворон!", "20.80-24.48"],
  ["Que vous êtes joli ! que vous me semblez beau !", "Как вы милы! Как вы мне кажетесь красивы!", "26.40-30.18"],
  ["Sans mentir, si votre ramage", "Право, если ваше пение", "31.90-34.96"],
  ["Se rapporte à votre plumage,", "Под стать вашему оперению,", "35.50-37.80"],
  ["Vous êtes le Phénix des hôtes de ces bois. »", "Вы — Феникс среди обитателей этих лесов».", "39.10-41.72"],
  null,
  ["À ces mots le Corbeau ne se sent pas de joie ;", "От этих слов Ворон не помнит себя от радости;", "45.90-49.42"],
  ["Et pour montrer sa belle voix,", "И, чтобы показать свой прекрасный голос,", "50.70-52.62"],
  ["Il ouvre un large bec, laisse tomber sa proie.", "Широко раскрывает клюв — и роняет добычу.", "54.40-58.60"],
  null,
  ["Le Renard s'en saisit, et dit : « Mon bon Monsieur,", "Лис хватает её и говорит: «Мой добрый господин,", "60.10-64.26"],
  ["Apprenez que tout flatteur", "Знайте, что всякий льстец", "65.90-67.55"],
  ["Vit aux dépens de celui qui l'écoute :", "Живёт за счёт того, кто его слушает:", "67.80-72.55"],
  ["Cette leçon vaut bien un fromage, sans doute. »", "Этот урок, право, стоит сыра».", "72.80-77.55"],
  null,
  ["Le Corbeau, honteux et confus,", "Ворон, пристыженный и смущённый,", "77.80-81.45"],
  ["Jura, mais un peu tard, qu'on ne l'y prendrait plus.", "Поклялся — но слишком поздно, — что больше не попадётся.", "81.70-88.22"],
 ]},
 {slug:"parus", cat:"ru", ru:"Парус", fr:"La Voile", auteur:"Михаил Лермонтов · 1832", dur:71, photo:"parus.jpg", photoCredit:"Картина · Иван Айвазовский", photoMax:320,
  intro:"«Белеет парус одинокой…» — эти строки в России знают наизусть. Я читаю стихотворение по-французски, а оригинал Лермонтова — ниже.",
  trad:"Французский перевод · Traduction française",
  lines:[
  ["Seule, une voile blanche luit", null, "3.97-7.82"],
  ["Dans la brume bleue de la mer…", null, "10.11-11.83"],
  ["Que cherche-t-elle loin d'ici ?", null, "13.80-16.09"],
  ["Qu'a-t-elle laissé de si cher ?", null, "17.46-19.61"],
  null,
  ["Le vent siffle, le flot s'ébat,", null, "22.94-26.27"],
  ["Le mât se courbe, grince et crie…", null, "28.48-31.63"],
  ["Hélas ! le bonheur, ce n'est pas", null, "34.70-39.75"],
  ["Ce qu'elle cherche — ou ce qu'elle fuit !", null, "42.52-45.47"],
  null,
  ["Sous elle, un clair et bleu sillage,", null, "49.04-52.23"],
  ["Sur elle, un soleil d'or là-haut…", null, "53.30-56.23"],
  ["Mais la rebelle veut l'orage,", null, "58.10-60.31"],
  ["Comme si l'orage était repos !", null, "61.74-64.33"],
  ],
  origTitre:"Оригинал · М. Ю. Лермонтов, 1832",
  orig:[
  "Белеет парус одинокой","В тумане моря голубом!..","Что ищет он в стране далекой?","Что кинул он в краю родном?..",
  "",
  "Играют волны — ветер свищет,","И мачта гнется и скрыпит…","Увы! он счастия не ищет","И не от счастия бежит!",
  "",
  "Под ним струя светлей лазури,","Над ним луч солнца золотой…","А он, мятежный, просит бури,","Как будто в бурях есть покой!"
  ]}
];
