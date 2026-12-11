// ==========================
// OLDALVÁLTÁS
// ==========================


function openSection(id) {


    const sections =
        document.querySelectorAll(".section");



    sections.forEach(section => {

        section.classList.remove("active");

    });



    const target =
        document.getElementById(id);



    if (target) {

        target.classList.add("active");

    }



}




// ==========================
// HANGULATOK BETÖLTÉSE
// ==========================


const moodButtons =
    document.getElementById("moodButtons");



function loadMoods() {


    if (!moodButtons) return;



    for (let mood in moods) {



        const button =
            document.createElement("button");



        button.className =
            "mood-button";



        button.innerHTML =

            moods[mood].emoji +

            " " +

            moods[mood].name;



        button.onclick = () => {


            showMoodCards(mood);


        };



        moodButtons.appendChild(button);



    }



}



loadMoods();









// ==========================
// KÁRTYÁK LÉTREHOZÁSA
// ==========================


function showMoodCards(type) {



    const cards =
        document.getElementById("cards");



    cards.innerHTML = "";



    moods[type].messages.forEach(
        (message, index) => {



            const card =
                document.createElement("div");



            card.className = "card";



            card.style.animationDelay =

                (index * 0.03) + "s";



            card.innerHTML = `


<div class="card-inner">


<div class="card-front">


🌷

<br>

Nyisd ki 💗


</div>



<div class="card-back">


${message}


</div>


</div>


`;



            card.onclick = () => {


                card.classList.toggle("open");


            };



            cards.appendChild(card);



        });


}









// ==========================
// 6-OS TITOK
// ==========================


let sixCount = 0;



function sixClick() {



    sixCount++;



    const text =
        document.getElementById("sixMessage");



    if (sixCount < 6) {


        text.innerHTML =

            "Még "

            +

            (6 - sixCount)

            +

            " kattintás ✨";


    }




    if (sixCount === 6) {



        text.innerHTML = `


🌸 Megtaláltad 🌸

<br><br>

A 6-os nem csak egy szám.

<br><br>

Egy születési dátum,
egy emlék,
egy kis jel,
ami újra és újra visszatér.

<br><br>

🍀✨


`;



        sixAnimation();



    }


}









// ==========================
// HÁTTÉR ANIMÁCIÓ
// ==========================


function createParticles() {



    const container =

        document.querySelector(".particles");



    if (!container) return;



    const symbols = [


        "🌸",

        "✨",

        "💗",

        "🌷",

        "⭐",

        "🤍"


    ];



    for (let i = 0; i < 45; i++) {



        const particle =
            document.createElement("span");



        particle.innerHTML =

            symbols[

            Math.floor(
                Math.random() * symbols.length
            )

            ];



        particle.style.left =

            Math.random() * 100 + "vw";



        particle.style.animationDuration =

            (8 + Math.random() * 15)

            +

            "s";



        particle.style.animationDelay =

            Math.random() * 10

            +

            "s";



        container.appendChild(particle);



    }



}



createParticles();









// ==========================
// 6-OS VIRÁG ESŐ
// ==========================


function sixAnimation() {



    for (let i = 0; i < 40; i++) {



        const item =
            document.createElement("div");



        item.innerHTML =

            Math.random() > 0.5

                ?

                "🌸"

                :

                "💗";



        item.style.position = "fixed";



        item.style.top = "-50px";



        item.style.left =

            Math.random() * 100 + "vw";



        item.style.fontSize =

            20 +

            Math.random() * 25

            +

            "px";



        item.style.zIndex = "50";



        item.style.animation =

            "fall 5s linear";



        document.body.appendChild(item);



        setTimeout(() => {


            item.remove();


        }, 5000);



    }


}








// eső animáció


const style =
    document.createElement("style");



style.innerHTML = `


@keyframes fall{


from{


transform:

translateY(-50px)
rotate(0deg);


opacity:1;


}


to{


transform:

translateY(110vh)
rotate(360deg);


opacity:0;


}


}


`;



document.head.appendChild(style);