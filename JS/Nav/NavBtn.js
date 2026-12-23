const navBtnLink = document.querySelectorAll(".navBtnLink");

let navTab_width;

function openNavTab(){

    navTab.style.display = "block";
    document.body.style.overflow = "hidden";

    setTimeout(() => {
        
        navTab.style.right = "0";

    }, 10);

    navTab_width = navTab.offsetWidth + 50;

}

function closeNavTab(){

    navTab.style.right = `-${navTab_width}px`;

    setTimeout(() => {
        
        navTab.style.display = "none";
        document.body.style.overflow = "auto";

    }, 400);

    console.log("close");

}

navBtn.addEventListener("click", openNavTab);

navTabCloseBtn.addEventListener("click", closeNavTab);

navBtnLink.forEach(e => {

    const navBtnMainLink = e.querySelector(".navBtnMainLink");

    const navBtnMainLinkArrow = e.querySelector(".navBtnMainLinkArrow");

    navBtnMainLink.addEventListener("click", () => {

        if(getComputedStyle(e.querySelector(".submenu")).display === "none"){

            navBtnLink.forEach(other =>{

                if(other !== navBtnMainLink){

                    other.querySelector(".submenu").style.display = "none";

                }

            });

            e.querySelector(".submenu").style.display = "flex";
            navBtnMainLinkArrow.style.transform = "rotate(180deg)";

        } else {

            e.querySelector(".submenu").style.display = "none";
            navBtnMainLinkArrow.style.transform = "rotate(0deg)";

        }        

    });

    e.querySelectorAll(".navBtnSubLink").forEach(element => {

        element.addEventListener("click", closeNavTab);

    });

});