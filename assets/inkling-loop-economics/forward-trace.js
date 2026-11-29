export function bindForwardMovie() {
  for (const figure of document.querySelectorAll("figure.forward-movie")) {
    const video = figure.querySelector("video")
    const controls = figure.querySelector(".trace-controls")
    if (!video || !controls || controls.dataset.ready) continue
    const button = controls.querySelector("button")
    const label = button.querySelector("span")
    const seek = controls.querySelector('input[type="range"]')
    const sync = () => {
      button.dataset.playing = String(!video.paused && !video.ended)
      label.textContent = video.ended ? "다시 재생" : video.paused ? "재생" : "일시 정지"
      if (Number.isFinite(video.duration)) {
        seek.disabled = false
        seek.max = String(video.duration)
        seek.value = String(video.currentTime)
        seek.setAttribute("aria-valuetext", Math.floor(video.currentTime) + "초")
      }
    }
    button.addEventListener("click", async () => {
      if (!video.paused) return video.pause()
      if (video.ended) video.currentTime = 0
      try {
        await video.play()
      } catch {
        video.controls = true
        figure.classList.remove("enhanced")
        controls.hidden = true
      }
    })
    seek.addEventListener("input", () => { video.currentTime = Number(seek.value) })
    for (const event of ["timeupdate", "loadedmetadata", "play", "pause", "ended"]) {
      video.addEventListener(event, sync)
    }
    controls.dataset.ready = "true"
    controls.hidden = false
    video.controls = false
    figure.classList.add("enhanced")
    sync()
  }
}
