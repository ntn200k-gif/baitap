// ===== SLIDER TỰ ĐỘNG =====
let slides = document.querySelectorAll(".slide");
let index = 0;

function changeSlide(){
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}

setInterval(changeSlide, 3000);


// ===== COUNTDOWN SEA GAMES 33 =====
let targetDate = new Date("Dec 1, 2026 00:00:00").getTime();

let timer = setInterval(function(){
    let now = new Date().getTime();
    let distance = targetDate - now;

    let days = Math.floor(distance / (1000 * 60 * 60 * 24));
    let hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));
    let minutes = Math.floor((distance % (1000*60*60)) / (1000*60));
    let seconds = Math.floor((distance % (1000*60)) / 1000);

    document.getElementById("timer").innerHTML =
        days + " ngày " + hours + " giờ "
        + minutes + " phút " + seconds + " giây ";

    if(distance < 0){
        clearInterval(timer);
        document.getElementById("timer").innerHTML = "SEA Games đã bắt đầu!";
    }
}, 1000);


// ===== HIỆU ỨNG KHI CUỘN =====
let hiddenElements = document.querySelectorAll(".hidden");

window.addEventListener("scroll", function(){
    hiddenElements.forEach(el => {
        let position = el.getBoundingClientRect().top;
        let screenHeight = window.innerHeight;

        if(position < screenHeight - 100){
            el.classList.add("show");
        }
    });
});// ===== FADE PAGE LOAD =====
window.addEventListener("load", function(){
    document.body.classList.add("loaded");
});

// ===== POPUP =====
function closePopup(){
    document.getElementById("popup").style.display = "none";
}

// ===== NÚT LÊN ĐẦU =====
let topBtn = document.getElementById("topBtn");

window.onscroll = function(){
    if(document.documentElement.scrollTop > 300){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }
};

function topFunction(){
    document.documentElement.scrollTop = 0;
}

// ===== BẢNG XẾP HẠNG TỰ SẮP XẾP =====
function sortTable(){
    let table = document.querySelector("table");
    let rows = Array.from(table.rows).slice(1);

    rows.sort((a,b)=>{
        let pointA = parseInt(a.cells[3].innerText);
        let pointB = parseInt(b.cells[3].innerText);
        return pointB - pointA;
    });

    rows.forEach(row => table.appendChild(row));
}

if(document.querySelector("table")){
    sortTable();
}// ===== LỌC LỊCH THI ĐẤU =====
function filterMatches(){
    let group = document.getElementById("groupFilter").value;
    let team = document.getElementById("teamFilter").value;
    let date = document.getElementById("dateFilter").value;

    let matches = document.querySelectorAll(".match");

    matches.forEach(match=>{
        let matchGroup = match.getAttribute("data-group");
        let matchTeam = match.getAttribute("data-team");
        let matchDate = match.getAttribute("data-date");

        let show = true;

        if(group !== "all" && group !== matchGroup){
            show = false;
        }

        if(team !== "all" && !matchTeam.includes(team)){
            show = false;
        }

        if(date && date !== matchDate){
            show = false;
        }

        match.style.display = show ? "block" : "none";
    });
}