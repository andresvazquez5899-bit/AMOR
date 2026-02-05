/* Corazones */
function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";

    const hearts = ["💖","💘","❤️","💝","💕"];
    heart.innerHTML = hearts[Math.floor(Math.random()*hearts.length)];

    heart.style.left = Math.random()*100+"vw";
    heart.style.animationDuration = (3+Math.random()*5)+"s";
    heart.style.fontSize = (18+Math.random()*25)+"px";

    document.body.appendChild(heart);

    setTimeout(()=>heart.remove(),8000);
}

setInterval(createHeart,250);


/* Estrellas */
function createStar() {
    const star = document.createElement("div");
    star.className = "star";
    star.innerHTML = "✨";

    star.style.left = Math.random()*100+"vw";
    star.style.top = Math.random()*100+"vh";

    document.body.appendChild(star);

    setTimeout(()=>star.remove(),4000);
}

setInterval(createStar,500);