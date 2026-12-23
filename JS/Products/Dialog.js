const filterProductsBtn = document.querySelector(".filterProductsBtn");
const dialogCloseBtn = document.querySelector(".dialogCloseBtn");

const filterProductsDialog = document.querySelector(".filterProductsDialog");

const dialogApplyFilterBtn = document.querySelector(".dialogApplyFilterBtn");

filterProductsBtn.addEventListener("click", () => {

    filterProductsDialog.showModal();
    document.body.style.overflow = "hidden";

});

dialogCloseBtn.addEventListener("click", () => {

    filterProductsDialog.close();
    document.body.style.overflow = "auto";

});

dialogApplyFilterBtn.addEventListener("click", () => {

    filterProductsDialog.close();
    document.body.style.overflow = "auto";

    categoryManager();

});