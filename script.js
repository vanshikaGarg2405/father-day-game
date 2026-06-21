function celebrate() {
    confetti({
        particleCount: 200,
        spread: 180
    });
    setTimeout(() => {
        confetti({
            particleCount: 150,
            spread: 120
        });
    }, 300);
}
function startHearts(){

    let count = 0;

    const interval = setInterval(()=>{

        const heart =
        document.createElement("div");

        heart.classList.add("heart");

        heart.innerHTML="❤️";

        heart.style.left=
        Math.random()*100+"vw";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },5000);

        count++;

        if(count>100){
            clearInterval(interval);
        }

    },300);

}
const slidePhotos = [
    "family1.jpg",
    "family2.jpg",
    "family3.jpg",
    "family4.jpg",
    "family5.jpg",
    "family6.jpg",
    "family7.jpg",
    "family8.jpg",
    "family9.jpg",
    "family10.jpg",
    "family11.jpg",
    "family12.jpg",
    "family13.jpg",
    "family14.jpg",
    "family15.jpg",
    "family16.jpg",
    "family17.jpg",
    "family18.jpg",
];

function startSlideshow(){

    let current = 0;

    setInterval(()=>{

        current++;

        if(current >= slidePhotos.length){
            current = 0;
        }

        const img =
        document.getElementById("slideImage");

        if(img){
            img.src = slidePhotos[current];
        }

    },2500);

}
const trips = [
    {
        photos: ["trip1-1.jpg", "trip1-2.jpg", "trip1-3.jpg"],
        answers: ["kedarnath", "badrinath"]
    },
    {
        photos: ["trip2-1.jpg", "trip2-2.jpg", "trip2-3.jpg"],
        answers: ["jaipur"]
    },
    {
        photos: ["trip3-1.jpg", "trip3-2.jpg", "trip3-3.jpg"],
        answers: ["goa"]
    },
    {
        photos: ["trip4-1.jpg", "trip4-2.jpg", "trip4-3.jpg"],
        answers: ["lucknow"]
    },
    {
        photos: ["trip5-1.jpg", "trip5-2.jpg", "trip5-3.jpg"],
        answers: ["nanital"]
    },
    {
        photos: ["trip6-1.jpg", "trip6-2.jpg", "trip6-3.jpg"],
        answers: ["purnagiri"]
    },
    {
        photos: ["trip7-1.jpg", "trip7-2.jpg", "trip7-3.jpg"],
        answers: ["gangotri"]
    },
    {
        photos: ["trip8-1.jpg", "trip8-2.jpg", "trip8-3.jpg"],
        answers: ["jageshwar"]
    }

];
let unlocked = 0;
function startGame(){

    document.getElementById("bgMusic").play();

    document.getElementById("welcome").style.display="none";
    document.getElementById("game").style.display="block";

    renderBalloons();
}
function renderBalloons() {
    let html = "";
    for (let i = 0; i < trips.length; i++) {
        if (i <= unlocked) {
            html += `
<span class="balloon"
onclick="openBalloon(${i})">
🎈
</span>
`;
        }
        else {
            html += `
<span class="balloon locked">
🎈
</span>
`;
        }
    }
    document.getElementById("balloons").innerHTML = html;
}
function openBalloon(index) {
    if (index !== unlocked) return;
    const balloons = document.querySelectorAll(".balloon");
    balloons[index].classList.add("popped");
    setTimeout(() => {
        let photosHTML = "";
        trips[index].photos.forEach(photo => {
            photosHTML += `<img src="${photo}">`;
        });
        document.getElementById("memorySection").innerHTML = `
        <h2>💥 POP!</h2>
        <div class="gallery">
            ${photosHTML}
        </div>
        <h3>Which trip was this?</h3>
        <input id="answer">
        <br><br>
        <button onclick="checkAnswer(${index})">
        Submit
        </button>
        `;
    }, 500);
}
function checkAnswer(index) {
    const ans = document
        .getElementById("answer")
        .value
        .trim()
        .toLowerCase();
    console.log(ans);
    if (trips[index].answers.includes(ans)) {
        celebrate();
        alert("Correct 🎉");
        unlocked++;
        renderBalloons();
        document.getElementById("memorySection").innerHTML = "";
        if (unlocked === trips.length) {
            document.getElementById("memorySection").innerHTML = `
<div class="certificate">

<h1>🏆 BEST PAPA AWARD 🏆</h1>

<h2>Presented To</h2>

<h1>Papa ❤️</h1>

<p>

For remembering every trip,

for every lesson,

for every sacrifice,

for every smile,

and for being the best father in the world.

</p>

<p>

Happy Father's Day ❤️

</p>

<h2>
With Love,<br>
Vanshu & Kanu
</h2>
<div id="slideshow">

    <h2>Our Beautiful Memories ❤️</h2>

    <img
    id="slideImage"
    src="family1.jpg">

</div>
</div>

`;
            startHearts();
            startSlideshow();

        }

    }
    else {

        alert("Try Again 😄");

    }

}