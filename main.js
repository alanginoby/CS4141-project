const homeBtn = document.querySelector(".home-btn");
const europeBtn = document.querySelector(".euro-btn");
const flightBtn = document.querySelector(".flight-btn");
const flightBtn2 = document.querySelector(".plane-btn");
const aboutBtn = document.querySelector(".about-btn");
const packageBtn = document.querySelector(".case-btn");
const hotelBtn = document.querySelector(".bed-btn");
const destiBtn = document.querySelector(".desti-btn");

homeBtn.addEventListener("click", () => {
    window.location.href = "index.html";
});

europeBtn.addEventListener("click", () => {
    window.location.href = "destinations.html";
});

flightBtn.addEventListener("click", () => {
    window.location.href = "flight.html";
});

aboutBtn.addEventListener("click", () => {
    window.location.href = "contact.html";
});

if (flightBtn2 != null) {
    flightBtn2.addEventListener("click", () => {
        window.location.href = "flight.html";
    });
}

if(packageBtn != null){
    packageBtn.addEventListener("click", () => {
        window.location.href = "packages.html";
    });
}

if(hotelBtn != null){
    hotelBtn.addEventListener("click", () => {
        window.location.href = "hotel.html";
    });
};

if(destiBtn != null){
    destiBtn.addEventListener("click", () => {
        window.location.href = "destinations.html";
    });
};