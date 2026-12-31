// Plays the recording of my name when the link with id="say-my-name" is clicked.
// The audio file is the one named in the link's href.
(function () {
  const link = document.getElementById("say-my-name");
  if (!link) return;

  const SLOW_SPEED = 0.7;
  const audio = new Audio(link.href);
  let counter = 0;

  link.addEventListener("click", function (event) {
    event.preventDefault(); // stay on the page

    // even counter: normal speed; odd counter: slow
    const speed = counter % 2 === 0 ? 1 : SLOW_SPEED;
    counter++;

    audio.defaultPlaybackRate = speed;
    audio.playbackRate = speed;
    audio.currentTime = 0; // start again if it is already playing
    audio.play().catch(function (error) {
      console.error("Could not play the pronunciation:", error);
    });
  });
})();
