// ==================== FOOTER ====================

const footer = document.querySelector("#footer");

const footerFragment = document.createDocumentFragment();


// ==================== FOOTER CONTAINER ====================

const footerContainer = document.createElement("div");
footerContainer.classList.add("footerContainer");


// ==================== FOOTER TOP ====================

const footerTop = document.createElement("div");
footerTop.classList.add("footerTop");


// ==================== FOOTER BRAND ====================

const footerBrand = document.createElement("div");
footerBrand.classList.add("footerBrand");

const footerBrandHeading = document.createElement("h1");
footerBrandHeading.textContent = "AK TRADING";

const footerBrandTagline = document.createElement("div");
footerBrandTagline.textContent = "Transform Your Space, Your Way.";

const footerBrandDescription = document.createElement("p");

footerBrandDescription.textContent =
    "Interior décor and surface solutions for residential and commercial spaces. Explore materials, textures and finishes to create interiors that stand out.";

footerBrand.append(
    footerBrandHeading,
    footerBrandTagline,
    footerBrandDescription
);


// ==================== QUICK LINKS ====================

const quickLinksColumn = document.createElement("div");
quickLinksColumn.classList.add("footerColumn");

const quickLinksHeading = document.createElement("h3");
quickLinksHeading.textContent = "Quick Links";

const quickLinksList = document.createElement("ul");

const quickLinks = [
    {
        text: "Home",
        href: "/"
    },
    {
        text: "Our Products",
        href: "/Products/"
    },
    {
        text: "Our Work",
        href: "/#clients"
    },
    {
        text: "Why us",
        href: "/#whyUs"
    },
    {
        text: "Contact",
        href: "/GetInTouch/"
    }
];

console.log(quickLinks[0].href);

quickLinks.forEach(async(link) => {

    await getCredentials();

    const listItem = document.createElement("li");

    const anchor = document.createElement("a");
    anchor.href = credentials.url + link.href;
    anchor.textContent = link.text;

    listItem.append(anchor);
    quickLinksList.append(listItem);

});

quickLinksColumn.append(
    quickLinksHeading,
    quickLinksList
);


// ==================== COLLECTIONS ====================

const collectionsColumn = document.createElement("div");
collectionsColumn.classList.add("footerColumn");

const collectionsHeading = document.createElement("h3");
collectionsHeading.textContent = "Collections";

const collectionsList = document.createElement("ul");

const collections = [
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
    },
    {
        text: "Collection of All Products",
        href: "/Products/"
    }
];

collections.forEach(async (collection) => {

    await getCredentials();

    const listItem = document.createElement("li");

    const anchor = document.createElement("a");
    anchor.href = credentials.url + collection.href;
    anchor.textContent = collection.text;

    listItem.append(anchor);
    collectionsList.append(listItem);

});

collectionsColumn.append(
    collectionsHeading,
    collectionsList
);


// ==================== FOOTER CONTACT ====================

const footerContact = document.createElement("div");
footerContact.classList.add("footerColumn", "footerContact");

const footerContactHeading = document.createElement("h3");
footerContactHeading.textContent = "Visit Us";


// PHONE

const footerPhone = document.createElement("p");

const footerPhoneStrong = document.createElement("strong");
footerPhoneStrong.textContent = "Phone";

const footerPhoneNumber1 = document.createTextNode("+91 98330 97931");
const footerPhoneNumber2 = document.createTextNode("+91 93261 34907");

footerPhone.append(
    footerPhoneStrong,
    document.createElement("br"),
    footerPhoneNumber1,
    document.createElement("br"),
    footerPhoneNumber2
);


// EMAIL

const footerEmail = document.createElement("p");

const footerEmailStrong = document.createElement("strong");
footerEmailStrong.textContent = "Email";

const footerEmailAddress = document.createTextNode(
    "mdbashirkhan898@gmail.com"
);

footerEmail.append(
    footerEmailStrong,
    document.createElement("br"),
    footerEmailAddress
);


// ADDRESS

const footerAddress = document.createElement("p");

const footerAddressStrong = document.createElement("strong");
footerAddressStrong.textContent = "Address";

const footerAddressText = document.createTextNode(
    "Shop No. 5/C, Madina Market, Shree Nagar, Kherani Road, Sakinaka, Mumbai 400072"
);

footerAddress.append(
    footerAddressStrong,
    document.createElement("br"),
    footerAddressText
);


footerContact.append(
    footerContactHeading,
    footerPhone,
    footerEmail,
    footerAddress
);


// ==================== APPEND FOOTER TOP ====================

footerTop.append(
    footerBrand,
    quickLinksColumn,
    collectionsColumn,
    footerContact
);


// ==================== FOOTER DEVELOPER ====================

const footerDev = document.createElement("div");
footerDev.classList.add("footerDev");

const footerDevLink = document.createElement("a");
footerDevLink.target = "_blank";

footerDevLink.append(
    document.createTextNode("Designed and Developed by ")
);

const footerDevName = document.createElement("strong");
footerDevName.textContent = "Er. Khan Abu Huraira Abdul Wahid";

footerDevLink.append(footerDevName);

footerDev.append(footerDevLink);


// ==================== FOOTER DIVIDER ====================

const footerDivider = document.createElement("div");
footerDivider.classList.add("footerDivider");


// ==================== FOOTER BOTTOM ====================

const footerBottom = document.createElement("div");
footerBottom.classList.add("footerBottom");


// FOOTER RIGHTS

const footerRights = document.createElement("div");
footerRights.classList.add("footerRights");

footerRights.textContent =
    "© 2026 AK Trading Company. All Rights Reserved.";


// FOOTER SOCIAL LINKS

const footerSocialLinks = document.createElement("div");
footerSocialLinks.classList.add("footerSocialLinks");

const footerWhatsApp = document.createElement("a");

footerWhatsApp.href = "https://wa.me/919833097931";
footerWhatsApp.target = "_blank";
footerWhatsApp.rel = "noopener noreferrer";
footerWhatsApp.textContent = "WhatsApp";

footerSocialLinks.append(footerWhatsApp);


// ==================== APPEND FOOTER BOTTOM ====================

footerBottom.append(
    footerRights,
    footerSocialLinks
);


// ==================== BUILD COMPLETE FOOTER ====================

footerContainer.append(
    footerTop,
    footerDev,
    footerDivider,
    footerBottom
);

footerFragment.append(footerContainer);


// ==================== RENDER FOOTER ====================

if (footer) {
    footer.replaceChildren(footerFragment);
}