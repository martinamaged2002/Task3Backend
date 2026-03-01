const request = require("request");
const geocode = (place, callback) => {
  const geoURL =
    "https://nominatim.openstreetmap.org/search?q=" +
    encodeURIComponent(place) +
    "&format=json&limit=1";

  request({ url: geoURL, json: true, headers: { "User-Agent": "node-app" } },
    (error, response) => {

      if (error) {
        callback("Canot Connect To Nominatim Service", undefined);
        return;
      }
      if (response.body.length == 0) {
        callback("Location not found", undefined);
        return;
      }
      callback(undefined, {  
        latitude : response.body[0].lat,
        longitude : response.body[0].lon });
    });
};

module.exports = geocode
