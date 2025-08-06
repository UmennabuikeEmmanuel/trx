const axios = require('axios');
require('env').config();
async function fetchPixabayMedia({ query, images, videos }, PIXABAY_KEY) {
    const imageRes = await axios.get("https://pixabay.com/api/", {
      params: {
        key: PIXABAY_KEY,
        q: query,
        per_page: images
      }
    });
  
    const videoRes = await axios.get("https://pixabay.com/api/videos/", {
      params: {
        key: PIXABAY_KEY,
        q: query,
        per_page: videos
      }
    });
  
    const imageLinks = imageRes.data.hits.map(hit => hit.largeImageURL);
    const videoLinks = videoRes.data.hits.map(hit => hit.videos.medium.url);
  
    return [...imageLinks, ...videoLinks];
  }

(async ()=>{
   console.log(await fetchPixabayMedia({query:'world flags and their images', images: 4, videos: 5}, process.env.PIXABAY_KEY))
})()

//   module.exports = fetchPixabayMedia;
  