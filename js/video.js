/* VIDEO — uses a native HTML5 player. No music service, embedding or autoplay. */
window.MemoryVideo = {
  init(settings) {
    const cover = document.querySelector("#play-video");
    const poster = document.querySelector("#video-poster");
    const video = document.querySelector("#memory-video");
    const error = document.querySelector("#video-error");

    if (!settings.source) {
      document.querySelector("#film").hidden = true;
      return;
    }

    poster.src = settings.poster;
    video.poster = settings.poster;

    cover.addEventListener("click", async () => {
      // Do not download the video until the recipient chooses to play it.
      if (!video.getAttribute("src")) video.src = settings.source;
      cover.hidden = true;
      video.hidden = false;
      error.hidden = true;
      try {
        await video.play();
      } catch {
        // Native controls remain available if the browser blocks playback.
        if (video.error) showError();
      }
    });

    function showError() {
      video.hidden = true;
      cover.hidden = false;
      error.textContent = document.documentElement.lang === "ckb"
        ? "ڤیدیۆکە نەکرایەوە. تکایە فایلەکە بپشکنە."
        : "The video could not be loaded. Please check the video file.";
      error.hidden = false;
    }

    video.addEventListener("error", showError);

    // Pause when the viewer leaves the film section or switches tabs.
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        if (!entries[0].isIntersecting) video.pause();
      }, { threshold: 0.05 }).observe(video.parentElement);
    }
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) video.pause();
    });
  },
  reset() {
    const video = document.querySelector("#memory-video");
    video.pause();
    if (video.readyState) video.currentTime = 0;
    video.hidden = true;
    document.querySelector("#play-video").hidden = false;
    document.querySelector("#video-error").hidden = true;
  }
};
