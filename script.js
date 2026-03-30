let countries = [
    { img: "ad.svg", name: "Andorra" },
    { img: "ae.svg", name: "United Arab Emirates" },
    { img: "af.svg", name: "Afghanistan" },
    { img: "ag.svg", name: "Antigua and Barbuda" },
    { img: "ai.svg", name: "Anguilla" },
    { img: "al.svg", name: "Albania" },
    { img: "am.svg", name: "Armenia" },
    { img: "ao.svg", name: "Angola" },
    { img: "ar.svg", name: "Argentina" },
    { img: "at.svg", name: "Austria" },
    { img: "au.svg", name: "Australia" },
    { img: "aw.svg", name: "Aruba" },
    { img: "az.svg", name: "Azerbaijan" },
    { img: "ba.svg", name: "Bosnia and Herzegovina" },
    { img: "bb.svg", name: "Barbados" },
    { img: "bd.svg", name: "Bangladesh" },
    { img: "be.svg", name: "Belgium" },
    { img: "bf.svg", name: "Burkina Faso" },
    { img: "bg.svg", name: "Bulgaria" },
    { img: "bh.svg", name: "Bahrain" },
    { img: "bi.svg", name: "Burundi" },
    { img: "bj.svg", name: "Benin" },
    { img: "bm.svg", name: "Bermuda" },
    { img: "bn.svg", name: "Brunei" },
    { img: "bo.svg", name: "Bolivia" },
    { img: "br.svg", name: "Brazil" },
    { img: "bs.svg", name: "Bahamas" },
    { img: "bt.svg", name: "Bhutan" },
    { img: "bw.svg", name: "Botswana" },
    { img: "by.svg", name: "Belarus" },
    { img: "bz.svg", name: "Belize" },
    { img: "ca.svg", name: "Canada" },
    { img: "cd.svg", name: "Democratic Republic of the Congo" },
    { img: "cf.svg", name: "Central African Republic" },
    { img: "cg.svg", name: "Republic of the Congo" },
    { img: "ch.svg", name: "Switzerland" },
    { img: "ci.svg", name: "Ivory Coast" },
    { img: "cl.svg", name: "Chile" },
    { img: "cm.svg", name: "Cameroon" },
    { img: "cn.svg", name: "China" },
    { img: "co.svg", name: "Colombia" },
    { img: "cr.svg", name: "Costa Rica" },
    { img: "cu.svg", name: "Cuba" },
    { img: "cv.svg", name: "Cape Verde" },
    { img: "cy.svg", name: "Cyprus" },
    { img: "cz.svg", name: "Czech Republic" },
    { img: "de.svg", name: "Germany" },
    { img: "dj.svg", name: "Djibouti" },
    { img: "dk.svg", name: "Denmark" },
    { img: "dm.svg", name: "Dominica" },
    { img: "do.svg", name: "Dominican Republic" },
    { img: "dz.svg", name: "Algeria" },
    { img: "ec.svg", name: "Ecuador" },
    { img: "ee.svg", name: "Estonia" },
    { img: "eg.svg", name: "Egypt" },
    { img: "er.svg", name: "Eritrea" },
    { img: "es.svg", name: "Spain" },
    { img: "et.svg", name: "Ethiopia" },
    { img: "fi.svg", name: "Finland" },
    { img: "fj.svg", name: "Fiji" },
    { img: "fm.svg", name: "Micronesia" },
    { img: "fr.svg", name: "France" },
    { img: "ga.svg", name: "Gabon" },
    { img: "gb.svg", name: "United Kingdom" },
    { img: "gd.svg", name: "Grenada" },
    { img: "ge.svg", name: "Georgia" },
    { img: "gh.svg", name: "Ghana" },
    { img: "gm.svg", name: "Gambia" },
    { img: "gn.svg", name: "Guinea" },
    { img: "gq.svg", name: "Equatorial Guinea" },
    { img: "gr.svg", name: "Greece" },
    { img: "gt.svg", name: "Guatemala" },
    { img: "gw.svg", name: "Guinea-Bissau" },
    { img: "gy.svg", name: "Guyana" },
    { img: "hn.svg", name: "Honduras" },
    { img: "hr.svg", name: "Croatia" },
    { img: "ht.svg", name: "Haiti" },
    { img: "hu.svg", name: "Hungary" },
    { img: "id.svg", name: "Indonesia" },
    { img: "ie.svg", name: "Ireland" },
    { img: "il.svg", name: "Israel" },
    { img: "in.svg", name: "India" },
    { img: "iq.svg", name: "Iraq" },
    { img: "ir.svg", name: "Iran" },
    { img: "is.svg", name: "Iceland" },
    { img: "it.svg", name: "Italy" },
    { img: "jm.svg", name: "Jamaica" },
    { img: "jo.svg", name: "Jordan" },
    { img: "jp.svg", name: "Japan" },
    { img: "ke.svg", name: "Kenya" },
    { img: "kg.svg", name: "Kyrgyzstan" },
    { img: "kh.svg", name: "Cambodia" },
    { img: "ki.svg", name: "Kiribati" },
    { img: "km.svg", name: "Comoros" },
    { img: "kn.svg", name: "Saint Kitts and Nevis" },
    { img: "kp.svg", name: "North Korea" },
    { img: "kr.svg", name: "South Korea" },
    { img: "kw.svg", name: "Kuwait" },
    { img: "kz.svg", name: "Kazakhstan" },
    { img: "la.svg", name: "Laos" },
    { img: "lb.svg", name: "Lebanon" },
    { img: "lc.svg", name: "Saint Lucia" },
    { img: "li.svg", name: "Liechtenstein" },
    { img: "lk.svg", name: "Sri Lanka" },
    { img: "lr.svg", name: "Liberia" },
    { img: "ls.svg", name: "Lesotho" },
    { img: "lt.svg", name: "Lithuania" },
    { img: "lu.svg", name: "Luxembourg" },
    { img: "lv.svg", name: "Latvia" },
    { img: "ly.svg", name: "Libya" },
    { img: "ma.svg", name: "Morocco" },
    { img: "mc.svg", name: "Monaco" },
    { img: "md.svg", name: "Moldova" },
    { img: "me.svg", name: "Montenegro" },
    { img: "mg.svg", name: "Madagascar" },
    { img: "mh.svg", name: "Marshall Islands" },
    { img: "mk.svg", name: "North Macedonia" },
    { img: "ml.svg", name: "Mali" },
    { img: "mm.svg", name: "Myanmar" },
    { img: "mn.svg", name: "Mongolia" },
    { img: "mr.svg", name: "Mauritania" },
    { img: "mt.svg", name: "Malta" },
    { img: "mu.svg", name: "Mauritius" },
    { img: "mv.svg", name: "Maldives" },
    { img: "mw.svg", name: "Malawi" },
    { img: "mx.svg", name: "Mexico" },
    { img: "my.svg", name: "Malaysia" },
    { img: "mz.svg", name: "Mozambique" },
    { img: "na.svg", name: "Namibia" },
    { img: "ne.svg", name: "Niger" },
    { img: "ng.svg", name: "Nigeria" },
    { img: "ni.svg", name: "Nicaragua" },
    { img: "nl.svg", name: "Netherlands" },
    { img: "no.svg", name: "Norway" },
    { img: "np.svg", name: "Nepal" },
    { img: "nr.svg", name: "Nauru" },
    { img: "nz.svg", name: "New Zealand" },
    { img: "om.svg", name: "Oman" },
    { img: "pa.svg", name: "Panama" },
    { img: "pe.svg", name: "Peru" },
    { img: "pg.svg", name: "Papua New Guinea" },
    { img: "ph.svg", name: "Philippines" },
    { img: "pk.svg", name: "Pakistan" },
    { img: "pl.svg", name: "Poland" },
    { img: "pt.svg", name: "Portugal" },
    { img: "pw.svg", name: "Palau" },
    { img: "py.svg", name: "Paraguay" },
    { img: "qa.svg", name: "Qatar" },
    { img: "ro.svg", name: "Romania" },
    { img: "rs.svg", name: "Serbia" },
    { img: "ru.svg", name: "Russia" },
    { img: "rw.svg", name: "Rwanda" },
    { img: "sa.svg", name: "Saudi Arabia" },
    { img: "sb.svg", name: "Solomon Islands" },
    { img: "sc.svg", name: "Seychelles" },
    { img: "sd.svg", name: "Sudan" },
    { img: "se.svg", name: "Sweden" },
    { img: "sg.svg", name: "Singapore" },
    { img: "si.svg", name: "Slovenia" },
    { img: "sk.svg", name: "Slovakia" },
    { img: "sl.svg", name: "Sierra Leone" },
    { img: "sm.svg", name: "San Marino" },
    { img: "sn.svg", name: "Senegal" },
    { img: "so.svg", name: "Somalia" },
    { img: "sr.svg", name: "Suriname" },
    { img: "ss.svg", name: "South Sudan" },
    { img: "st.svg", name: "Sao Tome and Principe" },
    { img: "sv.svg", name: "El Salvador" },
    { img: "sy.svg", name: "Syria" },
    { img: "sz.svg", name: "Eswatini" },
    { img: "td.svg", name: "Chad" },
    { img: "tg.svg", name: "Togo" },
    { img: "th.svg", name: "Thailand" },
    { img: "tj.svg", name: "Tajikistan" },
    { img: "tl.svg", name: "Timor-Leste" },
    { img: "tm.svg", name: "Turkmenistan" },
    { img: "tn.svg", name: "Tunisia" },
    { img: "to.svg", name: "Tonga" },
    { img: "tr.svg", name: "Turkey" },
    { img: "tt.svg", name: "Trinidad and Tobago" },
    { img: "tv.svg", name: "Tuvalu" },
    { img: "tw.svg", name: "Taiwan" },
    { img: "tz.svg", name: "Tanzania" },
    { img: "ua.svg", name: "Ukraine" },
    { img: "ug.svg", name: "Uganda" },
    { img: "us.svg", name: "United States" },
    { img: "uy.svg", name: "Uruguay" },
    { img: "uz.svg", name: "Uzbekistan" },
    { img: "va.svg", name: "Vatican City" },
    { img: "vc.svg", name: "Saint Vincent and the Grenadines" },
    { img: "ve.svg", name: "Venezuela" },
    { img: "vn.svg", name: "Vietnam" },
    { img: "vu.svg", name: "Vanuatu" },
    { img: "ws.svg", name: "Samoa" },
    { img: "ye.svg", name: "Yemen" },
    { img: "za.svg", name: "South Africa" },
    { img: "zm.svg", name: "Zambia" },
    { img: "zw.svg", name: "Zimbabwe" }
];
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
        console.log(index);
        console.log(country);
        if (index == country) {
            console.log("win");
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

    score = 0
    scoretitle.innerHTML = "score:" + score
    index = 30
    for (let index = 0; index < 3; index++) {
        flags[index].src = "pictures/" + mixed[index].img

    }
}





