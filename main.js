var rend1 = Math.floor(Math.random() * 6) + 1;
var rend2 = Math.floor(Math.random() * 6) + 1;

var rendpic1 = "pic/dice" + rend1 + ".png";
var rendpic2 = "pic/dice" + rend2 + ".png";

function winner() {
    image();
    if (rend1 < rend2) {
        document.querySelector("h1").innerHTML = "Congrats! Player 2 is the winner";
    } else if (rend1 === rend2) {
        document.querySelector("h1").innerHTML = "Draw";
    } else {
        document.querySelector("h1").innerHTML = "Congrats! Player 1 is the winner";
    }
}

function image() {
    document.querySelector(".img1").setAttribute("src", rendpic1);
    document.querySelector(".img2").setAttribute("src", rendpic2);
}

winner();

function refrechPage() {
    window.location.reload();
}