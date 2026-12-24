// Page ke saare video players dhoondo
const players = document.querySelectorAll(".player");

players.forEach(function (player) {
    const video = player.querySelector("video");
    const button = player.querySelector("button");

    // Button ya video par click: play ya pause
    player.addEventListener("click", function () {
        if (video.paused) {
            video.play();
        } else {
            video.pause();
        }
    });

    // Video chalu hui
    video.addEventListener("play", function () {
        // baaki sab videos band karo
        players.forEach(function (other) {
            if (other !== player) {
                other.querySelector("video").pause();
            }
        });
        player.classList.add("playing");
        button.setAttribute("aria-label", "Pause");
    });

    // Video ruki
    video.addEventListener("pause", function () {
        player.classList.remove("playing");
        button.setAttribute("aria-label", "Play");
    });
});
