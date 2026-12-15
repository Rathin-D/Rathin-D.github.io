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
  { country: "Austria", continent: "Europe", places: [["Salzburg", 47.81, 13.04]] },
  { country: "Belgium", continent: "Europe", places: [["Brussels", 50.85, 4.35], ["Antwerp", 51.22, 4.40], ["Bruges", 51.21, 3.22], ["Leuven", 50.88, 4.70], ["Ghent", 51.05, 3.72]] },
  { country: "Czechia", continent: "Europe", places: [["Prague", 50.08, 14.44]] },
  { country: "Finland", continent: "Europe", places: [["Helsinki", 60.17, 24.94]] },
  { country: "France", continent: "Europe", places: [["Paris", 48.86, 2.35], ["Metz", 49.12, 6.18], ["Chamonix", 45.92, 6.87], ["Mont Blanc", 45.83, 6.865, "peak"]] },
  { country: "Germany", continent: "Europe", places: [
      ["Würzburg", 49.79, 9.95], ["Munich", 48.14, 11.58], ["Nuremberg", 49.45, 11.08], ["Berlin", 52.52, 13.40],
      ["Hamburg", 53.55, 9.99], ["Dresden", 51.05, 13.74], ["Weimar", 50.98, 11.33], ["Mainz", 50.00, 8.27],
      ["Frankfurt", 50.11, 8.68], ["Cologne", 50.94, 6.96], ["Bonn", 50.74, 7.10], ["Düsseldorf", 51.23, 6.78],
      ["Wuppertal", 51.26, 7.15], ["Konstanz", 47.66, 9.18], ["Garmisch-Partenkirchen", 47.49, 11.10],
      ["Grainau", 47.48, 11.02], ["Zugspitze", 47.42, 10.99, "peak"]] },
  { country: "Greece", continent: "Europe", places: [["Athens", 37.98, 23.73]] },
  { country: "Iceland", continent: "Europe", places: [["Reykjavik", 64.15, -21.94]] },
  { country: "Italy", continent: "Europe", places: [["Florence", 43.77, 11.26], ["Bolzano", 46.50, 11.35], ["Ritten", 46.54, 11.45], ["Rittner Horn", 46.60, 11.46, "peak"]] },
  { country: "Luxembourg", continent: "Europe", places: [["Luxembourg City", 49.61, 6.13]] },
  { country: "Netherlands", continent: "Europe", places: [["Amsterdam", 52.37, 4.90], ["Wijk aan Zee", 52.49, 4.59]] },
  { country: "Norway", continent: "Europe", places: [["Tromsø", 69.65, 18.96]] },
  { country: "Poland", continent: "Europe", places: [["Kraków", 50.06, 19.94]] },
  { country: "Portugal", continent: "Europe", places: [["Porto", 41.15, -8.61]] },
  { country: "Romania", continent: "Europe", places: [["Bucharest", 44.43, 26.10], ["Brașov", 45.64, 25.59], ["Bran", 45.52, 25.37]] },
  { country: "Slovenia", continent: "Europe", places: [["Ljubljana", 46.06, 14.51]] },
  { country: "Spain", continent: "Europe", places: [["Madrid", 40.42, -3.70]] },
  { country: "Switzerland", continent: "Europe", places: [
      ["Zurich", 47.38, 8.54], ["Bern", 46.95, 7.45], ["Basel", 47.56, 7.59], ["Geneva", 46.20, 6.14],
      ["Lugano", 46.00, 8.95], ["Zermatt", 46.02, 7.75], ["Grindelwald", 46.62, 8.04],
      ["Jungfraujoch", 46.55, 7.98, "peak"], ["Matterhorn Glacier Paradise", 45.94, 7.73, "peak"]] },
  { country: "United Kingdom", continent: "Europe", places: [["London", 51.51, -0.13], ["Bristol", 51.45, -2.59]] },
  { country: "United States", map: "United States of America", continent: "Americas", places: [
      ["Boston", 42.36, -71.06], ["Cambridge", 42.37, -71.11], ["Pasadena", 34.15, -118.14],
      ["Berkeley", 37.87, -122.27], ["Princeton", 40.35, -74.66], ["State College", 40.79, -77.86], ["Amherst", 42.37, -72.52]] },
  { country: "Canada", continent: "Americas", places: [["Toronto", 43.65, -79.38], ["Waterloo", 43.46, -80.52]] },
  { country: "Ethiopia", continent: "Africa", places: [["Addis Ababa", 9.03, 38.74]] },
  { country: "India", continent: "Asia", places: [["Kolkata", 22.57, 88.36], ["Delhi", 28.61, 77.21], ["Mumbai", 19.08, 72.88], ["Puri", 19.81, 85.83], ["Gangtok", 27.33, 88.61], ["Vellore", 12.92, 79.13], ["Bhubaneswar", 20.30, 85.82], ["Dehradun", 30.32, 78.03], ["Mussoorie", 30.46, 78.07]] },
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
