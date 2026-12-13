export default function ui_load() {
    const app = document.getElementById("app");

    // 1. Inject the HTML string
    app.innerHTML =
        `   <div class="container">
            <div class="top_container">
                <button class="top_box"></button>
            </div>
            <div class="middle_container">
                <div class="middle_container_about_me">
                    <div class="about_me_blog">

                        <div class="about_me_picture_container">
                            <img src="https://preview.redd.it/i-want-to-love-you-till-your-dying-day-supporting-v0-jmvkmox64xih1.jpeg?width=1080&crop=smart&auto=webp&s=4d14de82d17393293fcd4e98b0db4a75cc5ea767" alt="Profile Picture of a girl" />
                        </div>
                        

Solum videris magnus temporis, adfectus enim clarioribus modis inveniuntur. Quisque elementum, tortor a cursus fermentum, libero sapien lacinia arcu, vitae gravida nunc nulla nec erat. Praesent commodo, urna eget tincidunt efficitur, lacus nisi varius ligula, ut malesuada purus velit at mauris.

Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec aliquet, metus non efficitur sagittis, velit justo pretium nulla, sit amet aliquet libero metus vel felis. Curabitur vehicula, enim nec pharetra malesuada, felis urna suscipit justo, nec dictum sapien nulla ut elit.

Integer facilisis, sapien a dapibus dictum, urna ligula tincidunt est, sed tristique elit nunc at justo. Morbi consequat, nunc eget imperdiet cursus, arcu libero tincidunt magna, ut pharetra velit sapien at risus


                    </div>
                </div>

                <div class="middle_container_my_work">

                </div>
                
                <div class="middle_container_contact_me">
                </div>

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

    const topBoxContainer = document.querySelector(".top_container");

    const middleContainerAboutMe = document.querySelector(".middle_container_about_me");
    const middleContainerMyWork = document.querySelector(".middle_container_my_work");
    const middleContainerContactMe = document.querySelector(".middle_container_contact_me");

    const middleBoxContainer = document.querySelector(".middle_box_container");
    const topBox = document.querySelector(".top_box");
    const firstButton = document.querySelector(".first_button");
    const secondButton = document.querySelector(".second_button");
    const thirdButton = document.querySelector(".third_button");

    topBox.addEventListener("click", () => {
        topBox.classList.remove("about_me_banner", "my_work_banner", "contact_banner");
        topBoxContainer.classList.remove("topBoxContainer_enable");
        middleBoxContainer.classList.remove("middle_box_container_disable");

        middleContainerAboutMe.classList.remove("middle_container_about_me_enable");
        middleContainerMyWork.classList.remove("middle_container_my_work_enable");
        middleContainerContactMe.classList.remove("middle_container_contact_me_enable");

        topBox.textContent = "";
    });

    firstButton.addEventListener("click", () => {
        topBox.classList.remove("my_work_banner", "contact_banner");
        topBox.classList.add("about_me_banner");

        topBoxContainer.classList.add("topBoxContainer_enable");
        middleBoxContainer.classList.add("middle_box_container_disable");

        middleContainerAboutMe.classList.add("middle_container_about_me_enable");
        topBox.textContent = "ABOUT ME";
    });

    secondButton.addEventListener("click", () => {
        topBox.classList.remove("about_me_banner", "contact_banner");
        topBox.classList.add("my_work_banner");

        topBoxContainer.classList.add("topBoxContainer_enable");
        middleBoxContainer.classList.add("middle_box_container_disable");

        middleContainerMyWork.classList.add("middle_container_my_work_enable");
        topBox.textContent = "MY WORK";
    });

    thirdButton.addEventListener("click", () => {
        topBox.classList.remove("about_me_banner", "my_work_banner");
        topBox.classList.add("contact_banner");

        topBoxContainer.classList.add("topBoxContainer_enable");
        middleBoxContainer.classList.add("middle_box_container_disable");
        
        middleContainerContactMe.classList.add("middle_container_contact_me_enable");
        topBox.textContent = "CONTACT ME";
    });
}