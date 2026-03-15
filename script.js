const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progress = document.getElementById("progress");

const title = document.getElementById("p-title");
const artist = document.getElementById("p-artist");

const tracks = document.querySelectorAll(".track");

const volume = document.getElementById("volume");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");

let currentIndex = 0;
let isShuffle = false;
let isRepeat = false;

/* LOAD SONG */

function loadSong(index) {

let track = tracks[index];

audio.src = track.dataset.src;

title.textContent = track.dataset.title;
artist.textContent = track.dataset.artist;

document.querySelector(".p-thumb").style.backgroundImage =
`url(${track.dataset.img})`;

tracks.forEach(t=>t.classList.remove("active"));
track.classList.add("active");

localStorage.setItem("lastSong", index);

}

/* PLAY / PAUSE */
function togglePlay() {

if(audio.paused){
audio.play();
playBtn.textContent="⏸";
}
else{
audio.pause();
playBtn.textContent="▶";
}
}

playBtn.addEventListener("click", togglePlay);

/* TRACK CLICK */

tracks.forEach((track,index)=>{

track.onclick = ()=>{

currentIndex = index;

loadSong(index);
audio.play();

playBtn.textContent="⏸";

};

});

/* NEXT */

nextBtn.onclick = ()=>{

if(isShuffle){
currentIndex = Math.floor(Math.random()*tracks.length);
}

else{
currentIndex++;

if(currentIndex >= tracks.length){
currentIndex = 0;
}
}

loadSong(currentIndex);
audio.play();

};

/* PREVIOUS */

prevBtn.onclick = ()=>{

currentIndex--;

if(currentIndex < 0){
currentIndex = tracks.length-1;
}

loadSong(currentIndex);
audio.play();

};

/* AUTO PLAY NEXT */

audio.addEventListener("ended",()=>{

if(isRepeat){
audio.play();
}
else{
nextBtn.click();
}

});

/* PROGRESS BAR */

audio.addEventListener("timeupdate",()=>{

let percent = (audio.currentTime / audio.duration) * 100;

progress.style.width = percent + "%";

});

/* VOLUME */

volume.oninput = ()=>{

audio.volume = volume.value;

};

/* SHUFFLE */

shuffleBtn.onclick = ()=>{

isShuffle = !isShuffle;

shuffleBtn.style.color = isShuffle ? "#fff":"#888";

};

/* REPEAT */

repeatBtn.onclick = ()=>{

isRepeat = !isRepeat;

repeatBtn.style.color = isRepeat ? "#fff":"#888";

};

/* SEARCH */

document.querySelector(".search input")
.addEventListener("input",(e)=>{

let value = e.target.value.toLowerCase();

tracks.forEach(track=>{

let name = track.innerText.toLowerCase();

track.style.display =
name.includes(value) ? "flex":"none";

});

});

/* LOAD LAST SONG */

window.onload = ()=>{

let last = localStorage.getItem("lastSong");

if(last){
currentIndex = last;
}

loadSong(currentIndex);

};