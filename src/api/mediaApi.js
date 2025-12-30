import axios from "axios";


const UnsplashKey =  import.meta.env.VITE_UNSPLASH_KEY;
const pexexlsKey =  import.meta.env.VITE_PEXELS_KEY;
const tenorKey = import.meta.env.VITE_TENOR_KEY;
export async function fetchPhotos(query,page=1,per_page=20){
 const res=  await axios.get("https://api.unsplash.com/search/photos",{
    params:{query,page,per_page},
    headers:{Authorization:`Client-ID ${UnsplashKey}`}
 })
 console.log("data result",res.data.results)
 return res.data.results
}

export async function fetchVideo(query,page=1,per_page=20) {
    const res= await axios.get("https://api.pexels.com/videos/search",{
          params:{query,page,per_page},
    headers:{Authorization:pexexlsKey}
    })
    console.log("data vidoe",res.data.videos)
    return res.data.videos
}



export async function fetchGif(query, limit = 20) {
  const res = await axios.get("https://tenor.googleapis.com/v2/search", {
    params: {
      q: query,       // ❗ Tenor uses `q`, not `query`
      key: tenorKey,  // ✅ API key here
      limit,          // ✅ Tenor uses `limit`, not per_page
    },
  })
 console.log("fdhnjfdk",res.data)
  return res.data.results   // ✅ ARRAY
}
