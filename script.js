
// OPEN THE WEBSITE

function startWebsite() {

    document.getElementById("welcome")
        .classList.add("hidden");

    document.getElementById("mainContent")
        .classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// OPEN THE FINAL LETTER

function openLetter() {

    const letter = document.getElementById("finalLetter");

    letter.classList.toggle("hidden");

    if (!letter.classList.contains("hidden")) {
        letter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }

}


// BACKGROUND MUSIC

function toggleMusic() {

    const music = document.getElementById("bgMusic");

    const button = document.getElementById("musicButton");

    if (music.paused) {

        music.play().then(() => {
            button.innerHTML = "⏸ Pause Music";
        }).catch(() => {
            button.innerHTML = "🎵 Try Again";
        });

    } else {

        music.pause();
        button.innerHTML = "🎵 Play Music";

    }

}


// FLOATING HEARTS

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";
    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (12 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);

}

setInterval(createHeart, 900);


