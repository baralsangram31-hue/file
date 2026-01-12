function showLove() {
    document.getElementById("title").innerHTML = "I Love You ❤️";
    document.getElementById("message").innerHTML = 
        "Will you be my girlfriend? 💍💖<br><br>You just made me the happiest person!";
}

function moveNo(btn) {
    let x = Math.random() * 200 - 100;
    let y = Math.random() * 200 - 100;
    btn.style.transform = `translate(${x}px, ${y}px)`;
}
