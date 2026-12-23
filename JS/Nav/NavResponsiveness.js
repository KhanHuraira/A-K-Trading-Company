window.addEventListener("resize", navHeadingResponsiveness);

function navHeadingResponsiveness(){

    if(window.innerWidth > 720){
        
        navBrandName.innerText = "A K Trading Company";

    }else if(window.innerWidth > 570){

        navBrandName.innerText = "A K Trading Co.";

    } else {

        navBrandName.innerText = "A K T C";

    }

}

navHeadingResponsiveness();