let audio = new Audio();
let isPlaying = false;
let currentSongIndex = -1;

const cards = document.querySelectorAll(".card-out");

cards.forEach(card => {
  card.addEventListener("click", (e) => {
    e.stopPropagation();

    const index = Number(card.dataset.index);
    const song = window.trendingSongs[index];

    if (!song || !song.src) {
      console.error("Invalid song", song);
      return;
    }

    currentSongIndex = index;

    audio.src = song.src;
    audio.play();
    isPlaying = true;

    playPauseBtn.innerText = "⏸";
    openNowPlaying(song);
    updateActiveCard(index);

    console.log("Playing:", song.title);
  });
});

function openNowPlaying(song) {
  document
    .querySelector(".app-layout")
    .classList.add("show-player");

  document.getElementById("nowCover").src = song.cover;
  document.getElementById("nowTitle").textContent = song.title;
  document.getElementById("nowArtist").textContent = song.artist;
}


function playSong(song) {
  audio.src = song.src;
  audio.play();
  isPlaying = true;
  playPauseBtn.innerText = "⏸";
  openNowPlaying(song);
}

playPauseBtn.addEventListener("click", () => {
  if (!audio.src) return;

  if (isPlaying) {
    audio.pause();
    playPauseBtn.innerText = "▶";
  } else {
    audio.play();
    playPauseBtn.innerText = "⏸";
  }

  isPlaying = !isPlaying;
});

nextBtn.addEventListener("click", () => {
  if (currentSongIndex === -1) return;

  currentSongIndex =
    (currentSongIndex + 1) % window.trendingSongs.length;

  playSong(window.trendingSongs[currentSongIndex]);
});

document.addEventListener("click", (e) => {
  const player = document.querySelector(".now-playing");
  const isInside = player.contains(e.target);
  const isCard = e.target.closest(".card-out");

  if (!isInside && !isCard) {
    closeNowPlaying();
  }
});

function closeNowPlaying() {
  document.querySelector(".app-layout")
    .classList.remove("show-player");

  audio.pause();
  isPlaying = false;
}

const progressBar = document.getElementById("progressBar");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
audio.addEventListener("loadedmetadata", () => {
  progressBar.max = Math.floor(audio.duration);
  durationEl.textContent = formatTime(audio.duration);
});
audio.addEventListener("timeupdate", () => {
  progressBar.value = audio.currentTime;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});
progressBar.addEventListener("input", () => {
  audio.currentTime = progressBar.value;
});
function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${min}:${sec}`;
}

const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");

searchBox.addEventListener("click", (e) => {
  e.stopPropagation();
  searchBox.classList.add("active");
  searchInput.focus();
});

document.addEventListener("click", () => {
  searchBox.classList.remove("active");
  searchInput.value = "";
});
