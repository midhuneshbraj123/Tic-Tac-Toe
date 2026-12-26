var over = false;

function putX(n) {
    var box = document.getElementById("b" + n);

    if (over == false && box.innerText == "") {
        box.innerText = "X";
        check();

        if (over == false) {
            putO();
            check();
        }
    }
}

function putO() {
    if (document.getElementById("b1").innerText == "") {
        document.getElementById("b1").innerText = "O";
    } else if (document.getElementById("b2").innerText == "") {
        document.getElementById("b2").innerText = "O";
    } else if (document.getElementById("b3").innerText == "") {
        document.getElementById("b3").innerText = "O";
    } else if (document.getElementById("b4").innerText == "") {
        document.getElementById("b4").innerText = "O";
    } else if (document.getElementById("b5").innerText == "") {
        document.getElementById("b5").innerText = "O";
    } else if (document.getElementById("b6").innerText == "") {
        document.getElementById("b6").innerText = "O";
    } else if (document.getElementById("b7").innerText == "") {
        document.getElementById("b7").innerText = "O";
    } else if (document.getElementById("b8").innerText == "") {
        document.getElementById("b8").innerText = "O";
    } else if (document.getElementById("b9").innerText == "") {
        document.getElementById("b9").innerText = "O";
    }
}

function check() {
    var b1 = document.getElementById("b1").innerText;
    var b2 = document.getElementById("b2").innerText;
    var b3 = document.getElementById("b3").innerText;
    var b4 = document.getElementById("b4").innerText;
    var b5 = document.getElementById("b5").innerText;
    var b6 = document.getElementById("b6").innerText;
    var b7 = document.getElementById("b7").innerText;
    var b8 = document.getElementById("b8").innerText;
    var b9 = document.getElementById("b9").innerText;

    if (b1 == "X" && b2 == "X" && b3 == "X") { win("You win!"); }
    if (b4 == "X" && b5 == "X" && b6 == "X") { win("You win!"); }
    if (b7 == "X" && b8 == "X" && b9 == "X") { win("You win!"); }
    if (b1 == "X" && b4 == "X" && b7 == "X") { win("You win!"); }
    if (b2 == "X" && b5 == "X" && b8 == "X") { win("You win!"); }
    if (b3 == "X" && b6 == "X" && b9 == "X") { win("You win!"); }
    if (b1 == "X" && b5 == "X" && b9 == "X") { win("You win!"); }
    if (b3 == "X" && b5 == "X" && b7 == "X") { win("You win!"); }

    if (b1 == "O" && b2 == "O" && b3 == "O") { win("Bot wins!"); }
    if (b4 == "O" && b5 == "O" && b6 == "O") { win("Bot wins!"); }
    if (b7 == "O" && b8 == "O" && b9 == "O") { win("Bot wins!"); }
    if (b1 == "O" && b4 == "O" && b7 == "O") { win("Bot wins!"); }
    if (b2 == "O" && b5 == "O" && b8 == "O") { win("Bot wins!"); }
    if (b3 == "O" && b6 == "O" && b9 == "O") { win("Bot wins!"); }
    if (b1 == "O" && b5 == "O" && b9 == "O") { win("Bot wins!"); }
    if (b3 == "O" && b5 == "O" && b7 == "O") { win("Bot wins!"); }
}

function win(text) {
    document.getElementById("msg").innerText = text;
    over = true;
}

function restart() {
    document.getElementById("b1").innerText = "";
    document.getElementById("b2").innerText = "";
    document.getElementById("b3").innerText = "";
    document.getElementById("b4").innerText = "";
    document.getElementById("b5").innerText = "";
    document.getElementById("b6").innerText = "";
    document.getElementById("b7").innerText = "";
    document.getElementById("b8").innerText = "";
    document.getElementById("b9").innerText = "";
    document.getElementById("msg").innerText = "Your turn (X)";
    over = false;
}