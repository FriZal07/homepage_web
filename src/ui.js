export default function ui_load() {
    const app = document.getElementById("app");

    // 1. Inject the HTML string
    app.innerHTML =
        `   <div class="container">
            <div class="top_container">
                <button class="top_box"></button>
            </div>
            <div class="middle_container">
                <div class="middle_box_container">
                    <div class="back_right_box_side"></div>
                    <div class="back_left_box_side"></div>
                    <div class="front_right_box_side">
                        <button class="menu_button first_button">ABOUT ME</button>
                        <button class="menu_button second_button">MY WORK</button>
                        <button class="menu_button third_button">CONTACT ME</button>
                    </div>
                    <div class="front_left_box_side"></div>
                </div>
            </div>
            <div class="bottom_container">

            </div>
        </div>
    `
        ;

    // const topBoxContainer = document.querySelector(".top_container");
    const middleBoxContainer = document.querySelector(".middle_box_container");
    const topBox = document.querySelector(".top_box");
    const firstButton = document.querySelector(".first_button");
    const secondButton = document.querySelector(".second_button");
    const thirdButton = document.querySelector(".third_button");

    middleBoxContainer.addEventListener("transitionend", (e) => {
        // Ignore child elements and other properties so this only runs once
        // Here add the flex top box
    });

    topBox.addEventListener("click", () => {
        if (topBox.classList.contains("about_me_banner")) {
            topBox.classList.remove("about_me_banner");
        } else if (topBox.classList.contains("my_work_banner")) {
            topBox.classList.remove("my_work_banner");
        } else if (topBox.classList.contains("contact_banner")) {
            topBox.classList.remove("contact_banner");
        }
        middleBoxContainer.classList.toggle("middle_box_container_disable");

        topBox.textContent = "";
        topBox.disabled = true;
    });

    firstButton.addEventListener("click", () => {
        if (topBox.classList.contains("my_work_banner")) {
            topBox.classList.remove("my_work_banner");
        }
        if (topBox.classList.contains("contact_banner")) {
            topBox.classList.remove("contact_banner");
        }
        topBox.classList.toggle("about_me_banner");
        middleBoxContainer.classList.toggle("middle_box_container_disable");
        topBox.textContent = "ABOUT ME";
        topBox.disabled = false;
    });

    secondButton.addEventListener("click", () => {
        if (topBox.classList.contains("about_me_banner")) {
            topBox.classList.remove("about_me_banner");
        }
        if (topBox.classList.contains("contact_banner")) {
            topBox.classList.remove("contact_banner");
        }
        topBox.classList.toggle("my_work_banner");
        middleBoxContainer.classList.toggle("middle_box_container_disable");
        topBox.textContent = "MY WORK";
        topBox.disabled = false;
    });

    thirdButton.addEventListener("click", () => {
        if (topBox.classList.contains("about_me_banner")) {
            topBox.classList.remove("about_me_banner");
        }
        if (topBox.classList.contains("my_work_banner")) {
            topBox.classList.remove("my_work_banner");
        }
        topBox.classList.toggle("contact_banner");
        middleBoxContainer.classList.toggle("middle_box_container_disable");
        topBox.textContent = "CONTACT ME";
        topBox.disabled = false;
    });
}