import {countries} from "./countries.js"
let tryagain = document.getElementById("tryagain")
let index = 30
let score = 0
let highscore = document.getElementById("highscore")
let prevscore = 0
let flagdiv = document.getElementById("flags")
let header = document.getElementById("header")
let mixed = countries.sort(() => Math.random() < 0.5 ? 1 : -1)
let scoretitle = document.getElementById("scoretitle")
let flags = document.getElementById("flags").children
let country = Math.floor(Math.random() * 3)

highscore.innerHTML = localStorage.getItem("highscore") || 0

header.innerHTML = mixed[country].name
for (let index = 0; index < 3; index++) {
    flags[index].src = "pictures/" + mixed[index].img
    flags[index].onclick = function () {
        if (index == country) {
            score = score + 1
            scoretitle.innerHTML = "score: " + score
            mixed = countries.sort(() => Math.random() < 0.5 ? 1 : -1)
            country = Math.floor(Math.random() * 3)
            header.innerHTML = mixed[country].name
            for (let index = 0; index < 3; index++) {
                flags[index].src = "pictures/" + mixed[index].img

            }
        }
    }
    flags[index].ondragstart = function (event) {
        return false
    }

}

setInterval(function () {
    if (index >= 0) {
        let time = document.getElementById("time")
        time.innerHTML = (index--)
    }
    else {
        flagdiv.style.pointerEvents = "none"
        if (score > prevscore) {
            highscore.innerHTML = "High score:" + score
            prevscore = score
            localStorage.setItem("highscore", score)
        }

    }
}, 1000)
tryagain.onclick = function (event) {
    mixed = countries.sort(() => Math.random() < 0.5 ? 1 : -1)
    country = Math.floor(Math.random() * 3)
    header.innerHTML = mixed[country].name
    flagdiv.style.pointerEvents = "auto"
    score = 0
    scoretitle.innerHTML = "score:" + score
    index = 30
    for (let index = 0; index < 3; index++) {
        flags[index].src = "pictures/" + mixed[index].img

    }
}