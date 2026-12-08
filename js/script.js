console.log("hola mundo");
let toggleThemeBtn = document.getElementById("toggle-theme-btn2");
toggleThemeBtn.addEventListener("click", function() { 
    document.body.classList.toggle("light-theme");
});

let brandBtn = document.getElementById("brand-btn");
let moodDialog = document.getElementById("mood-dialog");
let closeMoodDialogBtn = document.getElementById("close-mood-dialog");
let moodRecommendation = document.getElementById("mood-recommendation");
let latestRelease = document.getElementById("latest-release");
let backHomeBtn = document.getElementById("back-home-btn");
let releaseCover = document.getElementById("release-cover");
let cookieCover = document.querySelector(".additional-cover");
let recommendedCovers = document.querySelectorAll(".release-cover");
let releasePreview = document.getElementById("release-preview");
let cookiePreview = document.getElementById("cookie-preview");
let noSePreview = document.getElementById("no-se-preview");
let weekendBackgroundVideo = document.getElementById("weekend-background-video");
let cookieBackgroundVideo = document.getElementById("cookie-background-video");
let noSeBackgroundVideo = document.getElementById("no-se-background-video");
let moodRecommendations = {
    "in-love": {
        song: "Weekend",
        coverId: "release-cover"
    },
    sad: {
        song: "Cookies",
        coverId: "cookie-cover"
    },
    neutral: {
        song: "No lo sé",
        coverId: "cali-cover"
    }
};
let audioContext;
let analyser;
let audioSource;
let frequencyData;
let frequencyAnimationFrame;
brandBtn.addEventListener("click", function() {
    moodDialog.showModal();
});

closeMoodDialogBtn.addEventListener("click", function() {
    moodDialog.close();
    brandBtn.focus();
});

moodDialog.querySelectorAll(".mood-option").forEach(function(option) {
    option.addEventListener("click", function() {
        let recommendation = moodRecommendations[option.dataset.mood];
        moodRecommendation.textContent = "Te recomendamos «" + recommendation.song + "» según cómo te sientes hoy.";
        recommendedCovers.forEach(function(cover) {
            cover.classList.toggle("is-recommended", cover.id === recommendation.coverId);
        });
        moodDialog.close();
        brandBtn.disabled = true;
        brandBtn.setAttribute("aria-expanded", "true");
        brandBtn.hidden = true;
        latestRelease.hidden = false;
        moodRecommendation.focus();
    });
});

backHomeBtn.addEventListener("click", function() {
    if (document.body.classList.contains("cover-focus-mode")) {
        releasePreview.pause();
        releasePreview.currentTime = 0;
        cancelAnimationFrame(frequencyAnimationFrame);
        exitCoverFocusMode();
        brandBtn.hidden = true;
        brandBtn.disabled = true;
        brandBtn.classList.remove("glitching");
        latestRelease.hidden = false;
        latestRelease.style.transform = "";
        backHomeBtn.focus();
        return;
    }

    releasePreview.pause();
    releasePreview.currentTime = 0;
    latestRelease.hidden = true;
    moodRecommendation.textContent = "";
    recommendedCovers.forEach(function(cover) {
        cover.classList.remove("is-recommended");
    });
    brandBtn.hidden = false;
    brandBtn.disabled = false;
    brandBtn.classList.remove("glitching");
    brandBtn.setAttribute("aria-expanded", "false");
    brandBtn.focus();
});

function playReleasePreview() {
    noSePreview.pause();
    noSePreview.currentTime = 0;
    noSeBackgroundVideo.pause();
    noSeBackgroundVideo.currentTime = 0;
    cookiePreview.pause();
    cookiePreview.currentTime = 0;
    cookieBackgroundVideo.pause();
    cookieBackgroundVideo.currentTime = 0;
    document.body.classList.add("cover-focus-mode");
    document.body.classList.remove("cookie-focus-mode", "no-se-focus-mode");
    releasePreview.pause();
    releasePreview.currentTime = 0;
    weekendBackgroundVideo.currentTime = 0;
    weekendBackgroundVideo.play().catch(function(error) {
        console.error("No se pudo reproducir el video de fondo de Weekend:", error);
    });
    setupAudioAnalyser();
    audioContext.resume().then(function() {
        return releasePreview.play();
    }).catch(function(error) {
        console.error("No se pudo reproducir el preview:", error);
    });
    updateFrequencyBars();
}

function showCookieCover() {
    noSeBackgroundVideo.pause();
    noSeBackgroundVideo.currentTime = 0;
    noSePreview.pause();
    noSePreview.currentTime = 0;
    releasePreview.pause();
    releasePreview.currentTime = 0;
    cookiePreview.currentTime = 0;
    weekendBackgroundVideo.pause();
    weekendBackgroundVideo.currentTime = 0;
    cancelAnimationFrame(frequencyAnimationFrame);
    document.body.classList.add("cover-focus-mode", "cookie-focus-mode");
    document.body.classList.remove("no-se-focus-mode");
    cookieBackgroundVideo.currentTime = 0;
    cookieBackgroundVideo.play().catch(function(error) {
        console.error("No se pudo reproducir el video de fondo de Cookies:", error);
    });
    cookiePreview.play().catch(function(error) {
        console.error("No se pudo reproducir el preview de Cookies:", error);
    });
}

function showNoSeCover() {
    releasePreview.pause();
    releasePreview.currentTime = 0;
    cookiePreview.pause();
    cookiePreview.currentTime = 0;
    noSePreview.pause();
    noSePreview.currentTime = 0;
    weekendBackgroundVideo.pause();
    weekendBackgroundVideo.currentTime = 0;
    cookieBackgroundVideo.pause();
    cookieBackgroundVideo.currentTime = 0;
    cancelAnimationFrame(frequencyAnimationFrame);
    document.body.classList.add("cover-focus-mode", "no-se-focus-mode");
    document.body.classList.remove("cookie-focus-mode");
    noSeBackgroundVideo.currentTime = 0;
    noSeBackgroundVideo.play().catch(function(error) {
        console.error("No se pudo reproducir el video de fondo de No lo sé:", error);
    });
    noSePreview.play().catch(function(error) {
        console.error("No se pudo reproducir el preview de No lo sé:", error);
    });
}

function setupAudioAnalyser() {
    if (analyser) {
        return;
    }

    audioContext = new AudioContext();
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 64;
    frequencyData = new Uint8Array(analyser.frequencyBinCount);
    audioSource = audioContext.createMediaElementSource(releasePreview);
    audioSource.connect(analyser);
    analyser.connect(audioContext.destination);
}

function updateFrequencyBars() {
    if (!analyser) {
        return;
    }

    analyser.getByteFrequencyData(frequencyData);
    document.querySelectorAll(".audio-frequency span").forEach(function(bar, index) {
        let frequency = frequencyData[index * 2] || 0;
        let height = Math.max(15, (frequency / 255) * 100);
        bar.style.height = height + "%";
    });
    frequencyAnimationFrame = requestAnimationFrame(updateFrequencyBars);
}

function exitCoverFocusMode() {
    releasePreview.pause();
    releasePreview.currentTime = 0;
    cookiePreview.pause();
    cookiePreview.currentTime = 0;
    noSePreview.pause();
    noSePreview.currentTime = 0;
    cancelAnimationFrame(frequencyAnimationFrame);
    weekendBackgroundVideo.pause();
    weekendBackgroundVideo.currentTime = 0;
    cookieBackgroundVideo.pause();
    cookieBackgroundVideo.currentTime = 0;
    noSeBackgroundVideo.pause();
    noSeBackgroundVideo.currentTime = 0;
    document.body.classList.remove("cover-focus-mode", "cookie-focus-mode", "no-se-focus-mode");
}

releaseCover.addEventListener("click", playReleasePreview);
releasePreview.addEventListener("timeupdate", function() {
    if (releasePreview.currentTime >= 8) {
        releasePreview.currentTime = 0;
    }
});
releaseCover.addEventListener("keydown", function(event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        playReleasePreview();
    }
});

cookieCover.addEventListener("click", showCookieCover);
cookieCover.addEventListener("keydown", function(event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showCookieCover();
    }
});

let noSeCover = document.getElementById("cali-cover");
noSeCover.addEventListener("click", showNoSeCover);
noSeCover.addEventListener("keydown", function(event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showNoSeCover();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        exitCoverFocusMode();
    }
});


//
//function saludar(nombre){
//alert("hola " + nombre);
//}
//saludar("");
/*
#Esto es un bloque de comentarios
*/
