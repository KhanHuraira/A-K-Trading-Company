const nav = document.querySelector("#nav");

const fragment = document.createDocumentFragment();

let credentials = [];

async function getCredentials(){
    
    const res = await fetch("../../../Data/Credentials.json");

    const data = await res.json();
    
    credentials = await data;

}

// ==================== NAV BRAND BOX ====================

const navBrandBox = document.createElement("div");
navBrandBox.classList.add("navBrandBox");

const navBrandLogo = document.createElement("img");
navBrandLogo.classList.add("navBrandLogo");
navBrandLogo.setAttribute("src", "../Images/Logos/BrandLogo.png");
navBrandLogo.alt = "A K Trading Company | Interior Solutions Logo";

const navBrandName = document.createElement("h1");
navBrandName.classList.add("navBrandName");
navBrandName.textContent = "A K Trading Company";

navBrandBox.append(navBrandLogo, navBrandName);


// ==================== NAV BUTTON BOX ====================

const navBtnBox = document.createElement("div");
navBtnBox.classList.add("navBtnBox");

const navBtn = document.createElement("button");
navBtn.classList.add("navBtn");

navBtn.append(
    document.createElement("span"),
    document.createElement("span"),
    document.createElement("span")
);


// ==================== NAV TAB ====================

const navTab = document.createElement("div");
navTab.classList.add("navTab");


// ==================== NAV TAB CLOSE BUTTON ====================

const navTabCloseBtnBox = document.createElement("div");
navTabCloseBtnBox.classList.add("navTabCloseBtnBox");

const navTabCloseBtn = document.createElement("button");
navTabCloseBtn.classList.add("navTabCloseBtn");
navTabCloseBtn.type = "button";

navTabCloseBtn.append(
    document.createElement("span"),
    document.createElement("span")
);

navTabCloseBtnBox.append(navTabCloseBtn);


// ==================== NAV TAB LINKS BOX ====================

const navTabBtnsBox = document.createElement("div");
navTabBtnsBox.classList.add("navTabBtnsBox");


// ==================== HOME NAVIGATION ====================

const homeNavBtnLink = document.createElement("div");
homeNavBtnLink.classList.add("navBtnLink");

const homeNavBtnMainLink = document.createElement("div");
homeNavBtnMainLink.classList.add("navBtnMainLink");

const homeNavBtnMainLinkText = document.createElement("span");
homeNavBtnMainLinkText.textContent = "Home";

const homeNavBtnMainLinkArrow = document.createElement("span");
homeNavBtnMainLinkArrow.classList.add("navBtnMainLinkArrow");
homeNavBtnMainLinkArrow.textContent = "⌄";

homeNavBtnMainLink.append(
    homeNavBtnMainLinkText,
    homeNavBtnMainLinkArrow
);

const homeSubmenu = document.createElement("div");
homeSubmenu.classList.add("submenu");

const homeLinks = [
    {
        text: "A. K. Trading Company",
        href: "/"
    },
    {
        text: "What is A.K.T.C",
        href: "/#intro"
    },
    {
        text: "What We Deal In",
        href: "/#productCategories"
    },
    {
        text: "Why Choose Us",
        href: "/#whyUs"
    },
    {
        text: "Our Clients",
        href: "/#clients"
    },
    {
        text: "Connect With Us",
        href: "/#contact"
    },
    {
        text: "About Us",
        href: "/#footer"
    }
];

homeLinks.forEach(async(link) => {

    await getCredentials();

    const anchor = document.createElement("a");

    anchor.classList.add("navBtnSubLink");

    anchor.textContent = link.text;
    anchor.href = credentials.url + link.href;

    homeSubmenu.append(anchor);

});

homeNavBtnLink.append(
    homeNavBtnMainLink,
    homeSubmenu
);


// ==================== PRODUCTS NAVIGATION ====================

const productsNavBtnLink = document.createElement("div");
productsNavBtnLink.classList.add("navBtnLink");

const productsNavBtnMainLink = document.createElement("div");
productsNavBtnMainLink.classList.add("navBtnMainLink");

const productsNavBtnMainLinkText = document.createElement("span");
productsNavBtnMainLinkText.textContent = "Products";

const productsNavBtnMainLinkArrow = document.createElement("span");
productsNavBtnMainLinkArrow.classList.add("navBtnMainLinkArrow");
productsNavBtnMainLinkArrow.textContent = "⌄";

productsNavBtnMainLink.append(
    productsNavBtnMainLinkText,
    productsNavBtnMainLinkArrow
);

const productsSubmenu = document.createElement("div");
productsSubmenu.classList.add("submenu");

const productLinks = [
    {
        text: "All Products",
        href: "/Products"
    },
    {
        text: "Wall Elements",
        href: "/Products/?category=WallElements"
    },
    {
        text: "Architectural Louvers",
        href: "/Products/?category=ArchitecturalLouvers"
    },
    {
        text: "Flooring Collections",
        href: "/Products/?category=FlooringCollections"
    },
    {
        text: "Trim & Accents",
        href: "/Products/?category=TrimAndAccents"
    }
];

productLinks.forEach(async(link) => {

    await getCredentials();

    const anchor = document.createElement("a");

    anchor.classList.add("navBtnSubLink");

    anchor.textContent = link.text;
    anchor.href = credentials.url + link.href;
    anchor.target = "_blank";

    productsSubmenu.append(anchor);

});

productsNavBtnLink.append(
    productsNavBtnMainLink,
    productsSubmenu
);


// ==================== GET IN TOUCH NAVIGATION ====================

const contactNavBtnLink = document.createElement("div");
contactNavBtnLink.classList.add("navBtnLink");

const contactNavBtnMainLink = document.createElement("div");
contactNavBtnMainLink.classList.add("navBtnMainLink");

const contactNavBtnMainLinkText = document.createElement("span");
contactNavBtnMainLinkText.textContent = "Get In Touch";

const contactNavBtnMainLinkArrow = document.createElement("span");
contactNavBtnMainLinkArrow.classList.add("navBtnMainLinkArrow");
contactNavBtnMainLinkArrow.textContent = "⌄";

contactNavBtnMainLink.append(
    contactNavBtnMainLinkText,
    contactNavBtnMainLinkArrow
);

const contactSubmenu = document.createElement("div");
contactSubmenu.classList.add("submenu");

const contactLinks = [
    {
        text: "Get In Touch",
        href: "/GetInTouch/"
    },
    {
        text: "Map & Location",
        href: "/GetInTouch#location"
    }
];

contactLinks.forEach(async(link) => {

    await getCredentials();

    const anchor = document.createElement("a");

    anchor.classList.add("navBtnSubLink");

    anchor.textContent = link.text;
    anchor.href = credentials.url + link.href;
    anchor.target = "_blank";

    contactSubmenu.append(anchor);

    console.log(anchor.href)

});

contactNavBtnLink.append(
    contactNavBtnMainLink,
    contactSubmenu
);


// ==================== APPEND NAVIGATION LINKS ====================

navTabBtnsBox.append(
    homeNavBtnLink,
    productsNavBtnLink,
    contactNavBtnLink
);


// ==================== NAV TAB BRAND BOX ====================

const navTabBrandBox = document.createElement("div");
navTabBrandBox.classList.add("navTabBrandBox");

const navTabBrandLogo = document.createElement("img");
navTabBrandLogo.classList.add("navTabBrandLogo");
navTabBrandLogo.setAttribute("src", "../Images/Logos/BrandLogo.PNG");
navTabBrandLogo.alt = "A K Trading Company | Interior Solutions Logo";

const navTabBrandName = document.createElement("h1");
navTabBrandName.classList.add("navTabBrandName");
navTabBrandName.textContent = "A. K. T. C.";

navTabBrandBox.append(
    navTabBrandLogo,
    navTabBrandName
);


// ==================== BUILD NAV TAB ====================

navTab.append(
    navTabCloseBtnBox,
    navTabBtnsBox,
    navTabBrandBox
);


// ==================== BUILD NAV BUTTON BOX ====================

navBtnBox.append(
    navBtn,
    navTab
);


// ==================== BUILD COMPLETE NAVIGATION ====================

fragment.append(
    navBrandBox,
    navBtnBox
);

if (nav) {
    nav.replaceChildren(fragment);
}