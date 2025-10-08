"use strict";

const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");
const btnCloseModal = document.querySelector(".close-modal");
const btnOpenModal = document.querySelectorAll(".show-modal");

const hiddenAddEvent = function () {
    overlay.classList.add("hidden");
    modal.classList.add("hidden");
};

const hiddenRemoveEvent = function () {
    modal.classList.remove("hidden");
    overlay.classList.remove("hidden");
};

for (let i = 0; i < btnOpenModal.length; i++) {
    btnOpenModal[i].addEventListener("click", hiddenRemoveEvent);

    btnCloseModal.addEventListener("click", hiddenAddEvent);

    overlay.addEventListener("click", hiddenAddEvent);

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !modal.classList.contains("hidden")) {
            hiddenAddEvent();
        }
    });
}
