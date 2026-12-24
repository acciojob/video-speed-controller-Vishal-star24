
const inputs = document.querySelectorAll('.controls input');
const video = document.querySelector("video");
const speed = document.querySelector(".speed");
const speedbar = document.querySelector(".speed-bar");

function handleUpdate() {
    const suffix = this.dataset.sizing || '';
    document.documentElement.style.setProperty(`--${this.name}`, this.value + suffix);
}

inputs.forEach(input => input.addEventListener('change', handleUpdate));
inputs.forEach(input => input.addEventListener('mousemove', handleUpdate));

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
