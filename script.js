const inputs = document.querySelectorAll('.controls input');
const video = document.querySelector("video");
const videoProgress = document.querySelector(".progress");
const progressbar = document.querySelector(".progress__filled");
const speed = document.querySelector(".speed");
const speedbar = document.querySelector(".speed-bar");
const volumeSpeed = document.querySelector("#volumeSlider");
const volumeValue = document.querySelector("#volumeValue");
const button = document.querySelector(".player__button");

function handleUpdate() {
    const suffix = this.dataset.sizing || '';
    document.documentElement.style.setProperty(`--${this.name}`, this.value + suffix);
}

inputs.forEach(input => input.addEventListener('change', handleUpdate));
inputs.forEach(input => input.addEventListener('mousemove', handleUpdate));

// video baar controller
video.addEventListener("timeupdate",()=>{
	let currenttime = video.currentTime;
	let videotime = video.duration;
	let videoprogress = (currenttime / videotime)*100;
	progressbar.style.width = videoprogress + "%"
});

// play and pause button
button.addEventListener("click",()=>{
	if(video.paused === true){
		video.play();
		button.innerText = "❚ ❚"
	}else{
		video.pause();
		button.innerText = "►";
	}
});

// volume controller
volumeSpeed.addEventListener("input",(e)=>{
	video.volume = e.target.value;
	volumeValue.innerText = (e.target.value * 100).toFixed(0) + "%";
});

// speed bar to control speed
speed.addEventListener("mousemove", (e) => {
    const a = e.clientY;
    const b = speed.getBoundingClientRect().top;
    let c = a - b;

    let totalHeight = speed.offsetHeight;
    let percentage = (c / totalHeight) * 100;
	percentage = Math.min(100, Math.max(0, percentage));

    let speedRange = 0.4 + (percentage / 100) * 1.6;

    // console.log(speedRange);
    video.playbackRate = speedRange;
	speedbar.innerText = speedRange.toFixed(1) + "x";
});
