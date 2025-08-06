const syslog = require('./sysLog');
const axios = require('axios');
const url = `https://maps.googleapis.com/maps/api/geocode/json`;

exports.geoSetCoords = async function(GOOGLE_API_KEY, address){
     try{
        const geo = await axios.get(url, {
            params: {
              address,
              key: GOOGLE_API_KEY
            }
          });
    return geo.data.results[0]? coordinates = [
              geo.data.results[0].geometry.location.lng,
              geo.data.results[0].geometry.location.lat
            ]:[];

     }catch(error){
      syslog('[Geocode Error]: Error -> ', error);
     }
}

exports.geoSetAddress = async function(GOOGLE_API_KEY, coords){
      const geo = await axios.get(url, {
        params: {
          latlng: `${coords.join(',')}`,
          key: GOOGLE_API_KEY
        }
      });

      return geo.data.results[0] ? geo.data.results[0].formatted_address:'';
}
