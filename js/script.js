console.log("script.js loaded");
const endpoint = "https://api.giphy.com/v1/gifs/search?api_key=iPDsvdNLQEXanMFcElDIxvX2Zb7TVwsY&q=dogs&limit=25&offset=0&rating=g&lang=en&bundle=messaging_non_clips";

let images = [];
const gifContainer = document.querySelector("#gif-container");
const fetchGifBtn = document.querySelector("#fetch-gif-btn");

async function getGifs(){
    const response = await fetch(endpoint);
    const data = await response.json();
    images = data.data;
    console.log("Fetched images:", images);
}

fetchGifBtn.addEventListener("click", async () => {
  await getGifs();
  gifContainer.innerHTML = "";

  for (let imgData of images) {
      gifContainer.innerHTML += `<img src=${imgData.images.original.url} class = "col-3 mb-3">`;
  }
});