let body = document.querySelector(".spongbob");
let footleft = document.querySelector(".footleft");
let footright = document.querySelector(".footright");
let startBtn = document.getElementById("startTalk");

startBtn.addEventListener("click", () => {
    body.style.left = "50%";
    body.style.transform = "translateX(-50%)";

    footleft.style.transform = "rotate(10deg) translateY(-10px)";
    footright.style.transform = "rotate(10deg) translateY(-10px)";

    speak();
});


let mouth = document.querySelector(".Mouth");
let voice = document.getElementById("voice");

function speak() {
    voice.currentTime = 0; 
    voice.play();
    mouth.classList.add("talk");
}

voice.addEventListener("ended", () => {
    mouth.classList.remove("talk");

    body.style.left = "0%";
    body.style.transform = "translateX(0)";
       footleft.style.transform = "rotate(0deg) translateY(0px)";
    footright.style.transform = "rotate(0deg) translateY(0px)";
});



