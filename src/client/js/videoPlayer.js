const video = document.getElementById("videoPlayer");
const videoController = document.getElementById("videoController");
const playBtn = document.getElementById("play");
const muteBtn = document.getElementById("mute");
const volumeRange = document.getElementById("volume");
const currentTime = document.getElementById("currentTime");
const totalTime = document.getElementById("totalTime");
const timeline = document.getElementById("timeline");
const fullScreenBtn = document.getElementById("fullScreen");

let controlsTimeout = null;
let controlsMovementTimeout = null;
let volumeValue = 0.5;
video.volume = volumeValue;

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
};

const handlePlayClick = () => {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
  playBtn.innerHTML = video.paused
    ? '<i class="fas fa-play"></i>'
    : '<i class="fas fa-pause"></i>';
};

const handleMuteClick = () => {
  if (video.muted) {
    video.muted = false;
  } else {
    video.muted = true;
  }
  muteBtn.innerHTML = video.muted
    ? '<i class="fas fa-volume-mute"></i>'
    : '<i class="fas fa-volume-up"></i>';
  volumeRange.value = video.muted ? 0 : volumeValue;
};

const handleVolumeChange = (event) => {
  const { value } = event.target;
  if (Number(value) === 0) {
    video.muted = true;
    muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
  } else {
    video.muted = false;
    muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
  }
  volumeValue = value;
  video.volume = value;
};

const handleLoadedMetadata = () => {
  totalTime.innerText = formatTime(video.duration);
  timeline.max = Math.floor(video.duration);
};

const handleTimeUpdate = () => {
  currentTime.innerText = formatTime(video.currentTime);
  timeline.value = Math.floor(video.currentTime);
};

const handleTimelineChange = (event) => {
  const { value } = event.target;
  video.currentTime = value;
};

const handleFullscreen = () => {
  const fullscreen = document.fullscreenElement;
  if (fullscreen) {
    document.exitFullscreen();
    fullScreenBtn.innerHTML = '<i class="fas fa-expand"></i>';
  } else {
    const container = video.parentElement;
    container.requestFullscreen();
    fullScreenBtn.innerHTML = '<i class="fas fa-compress"></i>';
  }
};

const hideControls = () => videoController.classList.remove("showing");

const handleMouseMove = () => {
  if (controlsTimeout) {
    clearTimeout(controlsTimeout);
    controlsTimeout = null;
  }
  if (controlsMovementTimeout) {
    clearTimeout(controlsMovementTimeout);
    controlsMovementTimeout = null;
  }
  videoController.classList.add("showing");
  controlsMovementTimeout = setTimeout(hideControls, 3000);
};

const handleMouseLeave = () => {
  controlsTimeout = setTimeout(hideControls, 3000);
};

const handleVideoClick = () => {
  handlePlayClick();
};

const handleKeydown = (event) => {
  if (event.code === "Space") {
    event.preventDefault();
    handlePlayClick();
  }
};

const handleEnded = () => {
  const { id } = video.parentElement.parentElement.dataset || {};
  if (!id) {
    const videoId = window.location.pathname.split("/videos/")[1];
    if (videoId) {
      fetch(`/api/videos/${videoId}/view`, { method: "POST" });
    }
  }
  playBtn.innerHTML = '<i class="fas fa-play"></i>';
};

// Register view on video end
video.addEventListener("ended", handleEnded);

playBtn.addEventListener("click", handlePlayClick);
muteBtn.addEventListener("click", handleMuteClick);
volumeRange.addEventListener("input", handleVolumeChange);
video.addEventListener("loadedmetadata", handleLoadedMetadata);
video.addEventListener("timeupdate", handleTimeUpdate);
video.addEventListener("click", handleVideoClick);
timeline.addEventListener("input", handleTimelineChange);
fullScreenBtn.addEventListener("click", handleFullscreen);
video.parentElement.addEventListener("mousemove", handleMouseMove);
video.parentElement.addEventListener("mouseleave", handleMouseLeave);
document.addEventListener("keydown", handleKeydown);
