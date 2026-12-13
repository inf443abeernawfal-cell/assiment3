var dark = false;

function darkMode() {
    if (dark == false) {
        document.body.style.backgroundColor = "#1e1e1e";
        document.body.style.color = "white";
        dark = true;
    } else {
        document.body.style.backgroundColor = "#f5f5f5";
        document.body.style.color = "#333";
        dark = false;
    }
}

function like(btn) {
    btn.innerHTML = "تم الإعجاب";
    btn.style.backgroundColor = "#c0392b";
}

function add() {
    var name = document.getElementById("name").value;
    var artist = document.getElementById("artist").value;
    var img = document.getElementById("img").value;

    if (name == "" || artist == "" || img == "") {
        alert("يرجى ملء جميع الحقول");
        return;
    }

    var box = document.getElementById("cards-box");

    box.innerHTML += '<div class="card">' +
        '<img src="' + img + '" alt="صورة">' +
        '<div class="info">' +
        '<h3>' + name + '</h3>' +
        '<p>الرسام: ' + artist + '</p>' +
        '<button onclick="like(this)">إعجاب</button>' +
        '</div>' +
        '</div>';

    document.getElementById("name").value = "";
    document.getElementById("artist").value = "";
    document.getElementById("img").value = "";
}