// Travel stories (notes and country intros) are hidden on the page. Set to true to show them again.
window.SHOW_STORIES = false;

// ============================================================
// EDIT ME — every country and place I have been to.
// Each place: [name, latitude, longitude, kind, photo, note]; the last three are optional.
//   kind: "peak" for a mountain top, "nature" for a landscape, "" for a town.
//   photo: a path such as "assets/photos/kyoto.jpg", shown on that place's postcard, or "".
//   note: a line or two of travel notes, shown on the postcard.
//   Example: ["Grainau", 47.48, 11.02, "", "assets/photos/grainau.jpg", "A quiet village under the Zugspitze."]
// Countries keep the names used by the world map, in `map`.
// `tag` marks a place that matters on its own: shown on the globe with a small label.
// ============================================================
window.PLACES = [
  { country: "Austria", continent: "Europe", places: [["Salzburg", 47.81, 13.04], ["Untersberg", 47.72, 13.01, "peak"]] },
  { country: "Belgium", continent: "Europe", places: [["Brussels", 50.85, 4.35], ["Antwerp", 51.22, 4.40], ["Bruges", 51.21, 3.22], ["Leuven", 50.88, 4.70], ["Ghent", 51.05, 3.72]] },
  { country: "Czechia", continent: "Europe", places: [["Prague", 50.08, 14.44]] },
  { country: "Finland", continent: "Europe", places: [["Helsinki", 60.17, 24.94]] },
  { country: "France", continent: "Europe", places: [["Paris", 48.86, 2.35], ["Versailles", 48.80, 2.12], ["Metz", 49.12, 6.18], ["Chamonix", 45.92, 6.87], ["Mont Blanc", 45.83, 6.865, "peak"], ["Prévessin-Moëns", 46.25, 6.08, "", "", "Where I stayed during Strings 2024, waking up in France each morning and crossing into Switzerland for the conference."]] },
  { country: "Germany", continent: "Europe", places: [["Frankfurt",50.11,8.68,"","","The first time I ever left India, I landed in Frankfurt, travelling with my senior, who was about to start a postdoc in Würzburg. It would not be my last visit. Frankfurt became my gateway to almost every journey that followed, and slowly a city I grew fond of in its own right. It has a few wonderful Indian grocery shops, and more than once I took the train to Frankfurt just to buy something I could not find anywhere else. I liked walking across its bridges over the Main. And whenever the train pulls in or out, the skyline rises over the river, the best city view I have seen in Germany."], ["Würzburg",49.79,9.95,"","","From Frankfurt we took the ICE to Würzburg. I was fascinated by the train itself, sleek and shaped like a bullet, and by the speed, faster than any train I had ever been on. As we sped along, I could not stop looking out of the window. Houses I had only seen in films and videos were suddenly real, all with steep, slanted roofs. I asked why, and my senior explained that the slope lets the snow slide off instead of resting heavy on the house. Then the train pulled into Würzburg, and I stepped into the city that would shape the next years of my life. Four years later, in the same city, I defended my PhD and received my first postdoc offers.\n\nWürzburg gave me so many memories. I remember the vineyards climbing the hills, and evenings on the Alte Mainbrücke. I remember the view of the whole city from the Marienberg Fortress, and from the little Käppele church on the hill, which I visited only once in five years but have never forgotten. In the gardens of the Residenz I saw my first cherry blossoms. And inside, above the grand staircase, Tiepolo's fresco spreads across one of the largest ceilings in the world, held up without a single pillar."], ["Munich",48.14,11.58], ["Nuremberg",49.45,11.08], ["Bamberg",49.89,10.89], ["Bayreuth",49.95,11.58], ["Rothenburg ob der Tauber",49.38,10.18], ["Berlin",52.52,13.4], ["Hamburg",53.55,9.99], ["Dresden",51.05,13.74], ["Weimar",50.98,11.33], ["Mainz",50,8.27], ["Darmstadt",49.87,8.65], ["Cologne",50.94,6.96], ["Bonn",50.74,7.1], ["Bad Honnef",50.64,7.23], ["Düsseldorf",51.23,6.78], ["Wuppertal",51.26,7.15], ["Konstanz",47.66,9.18], ["Garmisch-Partenkirchen",47.49,11.1], ["Grainau",47.48,11.02], ["Zugspitze",47.42,10.99,"peak"]] },
  { country: "Greece", continent: "Europe", places: [["Athens", 37.98, 23.73]] },
  { country: "Iceland", continent: "Europe", places: [["Reykjavik", 64.15, -21.94]] },
  { country: "Italy", continent: "Europe", places: [["Florence", 43.77, 11.26], ["Bolzano", 46.50, 11.35], ["Brixen", 46.72, 11.66], ["Plose", 46.69, 11.73, "peak"], ["Ritten", 46.54, 11.45], ["Rittner Horn", 46.60, 11.46, "peak"]] },
  { country: "Luxembourg", continent: "Europe", places: [["Luxembourg City", 49.61, 6.13]] },
  { country: "Netherlands", continent: "Europe", places: [["Amsterdam", 52.37, 4.90], ["Wijk aan Zee", 52.49, 4.59]] },
  { country: "Norway", continent: "Europe", places: [["Tromsø", 69.65, 18.96]] },
  { country: "Poland", continent: "Europe", places: [["Kraków", 50.06, 19.94]] },
  { country: "Portugal", continent: "Europe", places: [["Porto", 41.15, -8.61]] },
  { country: "Romania", continent: "Europe", places: [["Bucharest", 44.43, 26.10], ["Brașov", 45.64, 25.59], ["Bran", 45.52, 25.37]] },
  { country: "Slovenia", continent: "Europe", places: [["Ljubljana", 46.06, 14.51]] },
  { country: "Spain", continent: "Europe", places: [["Madrid", 40.42, -3.70]] },
  { country: "Switzerland", continent: "Europe", story: "My first trip within Europe, and my first December there, in 2021. The plan was simple, to travel across Switzerland over Christmas and end the year in Zurich. I also came with a small checklist of cheese fondue, raclette, rösti, and Swiss chocolate eaten in the Swiss Alps.", places: [["Basel",47.56,7.59,"","","December 2021. The moment we arrived in Basel, I bought a Swiss cheese tasting platter at a Coop supermarket, my very first Swiss cheese. Most of it was love at first bite. The blue cheese was not, its strong character took me completely by surprise. Somehow it grew on me, and today blue cheese is one of my favourites. Then we left our bags in a station locker and walked straight into a Christmas market. It was the perfect way to begin."], ["Bern",46.95,7.45,"","","A night in Bern, one of the most beautiful old cities I have seen. The next morning we went looking for Einstein's house. It was closed for Christmas, but even seeing it from outside, on the street where he lived, was special. And I loved the Zytglogge, Bern's old clock tower."], ["Zermatt",46.02,7.75,"","","Two or three nights in Zermatt, still glowing with Christmas. On the evening we arrived, we went out for a walk through streets full of lights, frozen decorations and beautifully decorated Christmas trees. Our student hostel sat a little above the village, on the hillside. Walking back up, we turned around and saw the whole village glowing below us, a small bright island among the dark mountains. I can still picture it. Even from our room, the mountains filled the window, and everything was deep in snow. Fondue and Swiss chocolate in the Alps, two items ticked."], ["Matterhorn Glacier Paradise",45.94,7.73,"peak","","From Zermatt we took my first cable car in Europe, and what a first. It climbs higher than any other cable car in Europe. The view on the way up was breathtaking, and the three of us went quiet, holding on and taking it all in very cautiously. At the top I looked at the Matterhorn and realised I had seen it before, on my Toblerone packet. The mountain on the wrapper matched the one in front of me exactly. I also learned that the Matterhorn sits right on the border with Italy. Keep wandering on it and you can find yourself in another country without ever noticing, since there is no border control in the Schengen area."], ["Interlaken",46.69,7.86,"","","From Interlaken we explored Grindelwald and the Schwarzhorn, and cruised on Lake Brienz, with raclette served on the boat."], ["Lake Brienz",46.73,7.96,"nature","","A cruise on the lake, with raclette served on the boat."], ["Jungfraujoch",46.55,7.98,"peak","","At the top, the thermometer read minus thirty and the wind cut straight into my face. It sounds strange, but I loved it. I had never felt cold like that before. My friends, braver or sillier than me, peeled off their sweaters for photos and pulled them back on in seconds. Up there I had my rösti, and the checklist was complete. I also bought two watches, a Balmain for my mother and a Tissot mechanical watch for my father. I left with a hole in my wallet, but it was worth every franc. My parents still love them."], ["Grindelwald",46.62,8.04], ["Schwarzhorn",46.68,8.12,"peak"], ["Lugano",46,8.95,"","","South to Lugano, where Switzerland suddenly feels Italian."], ["Lucerne",47.05,8.31], ["Zurich",47.38,8.54,"","","New Year's Eve in Zurich, my first real New Year's celebration, with fireworks over the city even in the middle of COVID. That night, Einstein's portrait was projected in light onto ETH Zurich."], ["Rhine Falls",47.68,8.62,"nature","","A day after New Year, I stood by the roaring Rhine Falls."], ["Geneva",46.2,6.14,"","","I came back years later for the Strings 2024 conference at CERN. My room was in Prévessin-Moëns, on the French side of the border. So every morning I woke up in France, crossed into Switzerland to talk physics at CERN, and crossed back to France to sleep. It still feels a little surreal."], ["CERN",46.23,6.05,"","","Strings 2024, a week of physics at CERN, reached each morning by crossing a border."]] },
  { country: "United Kingdom", continent: "Europe", places: [["London", 51.51, -0.13], ["Bristol", 51.45, -2.59]] },
  { country: "United States", map: "United States of America", continent: "Americas", places: [
      ["Boston", 42.36, -71.06], ["Cambridge", 42.37, -71.11], ["New York", 40.71, -74.01], ["Pasadena", 34.15, -118.14],
      ["Berkeley", 37.87, -122.27], ["Princeton", 40.35, -74.66], ["State College", 40.79, -77.86], ["Stony Brook", 40.92, -73.13], ["Amherst", 42.37, -72.52]] },
  { country: "Canada", continent: "Americas", places: [["Toronto", 43.65, -79.38], ["Waterloo", 43.46, -80.52]] },
  { country: "Ethiopia", continent: "Africa", places: [["Addis Ababa", 9.03, 38.74]] },
  { country: "India", continent: "Asia", places: [["Kolkata", 22.57, 88.36], ["Murshidabad", 24.18, 88.27], ["Delhi", 28.61, 77.21], ["Vrindavan", 27.58, 77.70], ["Mathura", 27.49, 77.67], ["Mumbai", 19.08, 72.88], ["Puri", 19.81, 85.83], ["Gangtok", 27.33, 88.61], ["Vellore", 12.92, 79.13], ["Chennai", 13.08, 80.27], ["Bengaluru", 12.97, 77.59], ["Bhubaneswar", 20.30, 85.82], ["Dehradun", 30.32, 78.03], ["Mussoorie", 30.46, 78.07]] },
  { country: "Japan", continent: "Asia", places: [["Tokyo", 35.68, 139.69], ["Kyoto", 35.01, 135.77], ["Osaka", 34.69, 135.50]] },
  { country: "Vietnam", continent: "Asia", places: [["Ho Chi Minh City", 10.82, 106.63]] },
  { country: "China", continent: "Asia", places: [["Beijing", 39.90, 116.41]] },
  { country: "Mongolia", continent: "Asia", places: [["Ulaanbaatar", 47.89, 106.91]] },
  { country: "Israel", continent: "Asia", places: [["Tel Aviv", 32.09, 34.78], ["Jerusalem", 31.77, 35.21], ["Beersheba", 31.25, 34.79], ["Rehovot", 31.89, 34.81], ["Dead Sea", 31.56, 35.47, "nature"]] },
  { country: "United Arab Emirates", continent: "Asia", places: [["Abu Dhabi", 24.45, 54.38], ["Dubai", 25.20, 55.27]] },
  { country: "Qatar", continent: "Asia", places: [["Doha", 25.29, 51.53]] },
];

// My own path, drawn as one dashed line across the globe: [country, place, short label].
window.JOURNEY = [
  ["India", "Kolkata", "bachelor's"],
  ["India", "Mumbai", "master's"],
  ["Germany", "Würzburg", "PhD"],
  ["Israel", "Rehovot", "postdoc"],
  ["United States", "Boston", "postdoc, now"],
];

// Mountain ranges I have seen, written on the globe when zoomed in: [name, latitude, longitude, note].
window.RANGES = [
  ["Alps", 46.6, 9.6, "the Swiss side from Jungfrau and Grindelwald, the French side from Chamonix and Mont Blanc, the German side from Garmisch"],
  ["Dolomites", 46.45, 11.85, "the Italian side, from Bolzano and the Rittner Horn"],
  ["Carpathians", 45.55, 25.2, "around Brașov and Bran"],
];
