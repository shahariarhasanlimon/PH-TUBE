function removeActiveClass() {
    const activeButtons = document.getElementsByClassName("active");
    for (let btn of activeButtons) {
        btn.classList.remove("active");
    }
}

function loadCategories() {
    //console.log("Loading categories...");
    //1. fetch data from API
    fetch("https://openapi.programming-hero.com/api/phero-tube/categories")

        //2. convert Promise to JSON
        .then(res => res.json())
        //
        .then(data => {
            displayCategories(data.categories);
        })
}

function loadVideos(searchText = "") { 
    fetch(`https://openapi.programming-hero.com/api/phero-tube/videos?title=${searchText}`)
    .then(response=> response.json())
    .then(data => {
        removeActiveClass();
        document.getElementById("btn-all").classList.add("active");
        displayVideos(data.videos);
    })
}

const loadCategoryVideos = (id) => {
    
    const url=`https://openapi.programming-hero.com/api/phero-tube/category/${id}`;
    console.log(url);
    fetch(url)
    .then(res => res.json())
    .then(data => {
        removeActiveClass();
        //no active class 

        const clickedButton = document.getElementById(`btn-${id}`);
        clickedButton.classList.add("active");

         
        displayVideos(data.category);

    });
};

const loadVideoDetails = (videoId) => {
    console.log(videoId);
    const url = `https://openapi.programming-hero.com/api/phero-tube/video/${videoId}`;
    fetch(url)
    .then(res => res.json())
    .then(data => displayVideoDetails(data.video));
}

const displayVideoDetails = (video) => {
    console.log(video);
    document.getElementById("video_details").showModal();
    const detailsContainer = document.getElementById("details-container");

    detailsContainer.innerHTML = `
    <div class="card bg-base-100 image-full shadow-sm">
  <figure>
    <img
      src="${video.thumbnail}"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">Card Title</h2>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div class="card-actions justify-end">
    </div>
  </div>
</div>`
}

//  {
//  "category_id": "1001",
//  "category": "Music"
//  }

function displayCategories(categories) {
    //get the container
    const categoryContainer = document.getElementById("category-container");
    //Loop operation on Array of objects
    for (let cat of categories) {
        console.log(cat);

        //Create element for each object
        const categoryDiv = document.createElement("div");
        categoryDiv.innerHTML = `<button id="btn-${cat.category_id}" onclick="loadCategoryVideos('${cat.category_id}')" class="btn btn-sm hover:bg-[#FF1F3D] hover:text-white">${cat.category}</button>`;
         
        //Append the element to the container
        categoryContainer.append(categoryDiv);

    }
}

// {
//   "category_id": "1001",
//   "video_id": "aaaa",
//   "thumbnail": "https://i.ibb.co/L1b6xSq/shape.jpg",
//   "title": "Shape of You",
//   "authors": [
//     {
//       "profile_picture": "https://i.ibb.co/D9wWRM6/olivia.jpg",
//       "profile_name": "Olivia Mitchell",
//       "verified": ""
//     }
//   ],
//   "others": {
//     "views": "100K",
//     "posted_date": "16278"
//   },
//   "description": "Dive into the rhythm of 'Shape of You,' a captivating track that blends pop sensibilities with vibrant beats. Created by Olivia Mitchell, this song has already gained 100K views since its release. With its infectious melody and heartfelt lyrics, 'Shape of You' is perfect for fans looking for an uplifting musical experience. Let the music take over as Olivia's vocal prowess and unique style create a memorable listening journey."
// }

const displayVideos = (videos)=> {
    const videoContainer = document.getElementById("video-container");
    videoContainer.innerHTML = "";

    if(videos.length === 0) {
        videoContainer.innerHTML = `
        <div class="py-20 col-span-full flex flex-col justify-center items-center text-center gap-5">
            <img class="w-[120px]" src="/Assets/Icon.png" alt="">
            <h2 class="text-2xl font-bold">Oops! No videos found.</h2>
        </div>
        `;
        return;
    }

    videos.forEach((video) => {
        console.log(video);

        const videoCard = document.createElement("div");

        videoCard.innerHTML = `
        <div class="card bg-base-100">
  <figure class="relative">
    <img class= "w-full h-[150px] object-cover"
      src="${video.thumbnail}"
      alt="Shoes" />
      <span class="absolute bottom-2 right-2 bg-black text-sm text-white px-2 py-1 rounded">3hrs 56 min ago</span>
  </figure>
  <div class="flex items-start gap-3 px-0 py-5">
    <div class="profile">
        <div class="avatar">
  <div class="ring-primary ring-offset-base-100 w-6 rounded-full ring-2 ring-offset-2">
    <img src="${video.authors[0].profile_picture}" />
  </div>
</div>
    </div>
    <div class="intro">
        <h2 class="text-sm font-semibold">${video.title}</h2>
        <p class="text-sm text-gray-400 flex items-center gap-1">${video.authors[0].profile_name} 
        ${video.authors[0].verified == true ? '<img class="w-5 h-5" src="https://img.icons8.com/?size=48&id=98A4yZTt9abw&format=png" alt="Verified">' : ''}</p>
        <p class="text-sm text-gray-400">${video.others.views} views</p>
    </div>
    
  </div>
  <button onclick="loadVideoDetails('${video.video_id}')" class="btn btn-block">Show Details</button>
</div>

        `;
        //append the video card to the container
        videoContainer.append(videoCard);
    });
}

document.getElementById("search-input").addEventListener("keyup",()=>{
    const input =e.target.value;
    loadVideos(input);
}); 
loadCategories();
//loadVideos();