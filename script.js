let sixCounter = 0;


/* Oldalak váltása */

function showPage(page) {

    let pages = document.querySelectorAll(".page");

    pages.forEach(p => {
        p.classList.remove("active");
    });


    document.getElementById(page).classList.add("active");


    createFlowers();

}



/* 6-os titok */

function sixClick() {

    sixCounter++;


    let text = document.getElementById("sixText");


    if (sixCounter < 6) {

        text.innerHTML =
            "Még " + (6 - sixCounter) + " kattintás ✨";

    }


    if (sixCounter === 6) {

        text.innerHTML =
            `
        🍀 Megtaláltad a titkot 🍀
        <br><br>
        A 6-os nem csak egy szám.
        <br>
        Május 6., fontos napok,
        emlékek és emberek kapcsolódnak hozzá.
        <br><br>
        Lehet véletlen...
        vagy lehet, hogy tényleg különleges.
        🌸
        `;


        createHearts();

    }

}



/* Hangulat üzenetek */


const moods = {


    sad: [

        "Nem baj, ha ma nem a legjobb napod. Holnap új lehetőség vár. 🌸",

        "A rossz napok elmúlnak. Addig is vigyázz magadra. 🤍",

        "Remélem hamarosan újra látom azt a mosolyt."

    ],


    happy: [

        "Remélem sokáig megmarad ez a mosoly. 💗",

        "A boldogság nagyon jól áll neked.",

        "Élvezd ki ezt a pillanatot. ✨"

    ],



    tired: [

        "Pihenj egy kicsit, nem kell mindig mindent egyszerre csinálni. 🌙",

        "A tested és az agyad is megérdemel egy kis nyugit.",

        "Lehet egy Red Bull segít... de egy jó alvás még többet. 😄"

    ],



    stress: [

        "Lassan, egy dolgot egyszerre. Menni fog. 🤍",

        "Ne felejts el magadra is figyelni.",

        "Már sok mindent megoldottál, ezt is meg fogod."

    ],



    fear: [

        "Erősebb vagy, mint gondolnád.",

        "Nem kell mindent egyedül cipelned.",

        "Lépésről lépésre könnyebb lesz."

    ]

};



function mood(type) {

    let messages = moods[type];

    let random =
        messages[Math.floor(Math.random() * messages.length)];


    document.getElementById("moodText").innerHTML = random;


    createFlowers();

}




/* Liliomszirmok */


function createFlowers() {

    for (let i = 0; i < 15; i++) {

        let flower = document.createElement("div");

        flower.innerHTML = "🌸";

        flower.style.position = "fixed";

        flower.style.left = Math.random() * 100 + "vw";

        flower.style.top = "-50px";

        flower.style.fontSize =
            (20 + Math.random() * 25) + "px";


        flower.style.animation =
            "fall 5s linear";


        document.body.appendChild(flower);



        setTimeout(() => {

            flower.remove();

        }, 5000);

    }

}




/* Szívek */

function createHearts() {

    for (let i = 0; i < 40; i++) {


        let heart = document.createElement("div");


        heart.innerHTML = "❤️";


        heart.style.position = "fixed";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.top = "-50px";

        heart.style.fontSize =
            (20 + Math.random() * 30) + "px";


        heart.style.animation =
            "fall 4s linear";


        document.body.appendChild(heart);



        setTimeout(() => {

            heart.remove();

        }, 4000);


    }

}



/* animáció hozzáadása */


let style = document.createElement("style");

style.innerHTML = `

@keyframes fall{

from{

transform:translateY(-100px) rotate(0deg);

opacity:1;

}


to{

transform:translateY(110vh) rotate(360deg);

opacity:0;

}

}

`;

document.head.appendChild(style);