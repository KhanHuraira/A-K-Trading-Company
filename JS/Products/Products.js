const searchProduct = document.querySelector(".searchProduct");
const products = document.querySelector(".products");

const dialogClearFilterBtn = document.querySelector(".dialogClearFilterBtn");

const productsDescription = document.querySelector(".productsDescription");

let allProducts = [];
let filteredProductsByCategory = [];

let category = new Set();

// async function getProductsOfAllCategories(){

//     const dataPaths = [
//         "../../../Data/Products/Wallpaper.json",
//         "../../../Data/Products/Cieling.json"
//     ];

//     const responses = await Promise.all(
//         dataPaths.map(data => fetch(data))
//     );

//     responses.forEach(response => {
//         if(!response.ok) throw new Error(`Failed to fetch ${response.url}: ${response.status}`);
//     });

//     const data = await Promise.all(
//         responses.map(response => response.json())
//     );

//     return data.flat()

// }

async function getProductsOfAllCategories(){

    const response = await fetch("../../../Data/Products/Products.json");

    const data = await response.json();

    return data.flat()

}

function listProducts(allProducts) {

    const fragment = document.createDocumentFragment();

    allProducts.forEach(e => {
        
        const product = document.createElement("a");
            product.classList.add("product");
            product.setAttribute("href", "Product.html?id=" + e.productId);
            product.setAttribute("target", "_blank");

            const productImgBox = document.createElement("div");
                productImgBox.classList.add("productImgBox");
                // productImgBox.style.backgroundImage = `url(${e.productImgUrl})`;
                productImgBox.style.setProperty( "--bg-image", `url("../../../${e.productImgUrl}")`);

                const productImg = document.createElement("img");
                    productImg.classList.add("productImg");
                    productImg.setAttribute("src", e.productImgUrl);
                    productImg.alt = e.productName;
                    productImg.loading = "lazy";

                    productImg.onload = function () {
                        if (this.naturalHeight > this.naturalWidth) {
                            this.style.height = "100%";
                            this.style.width = "auto";
                        } 
                        else if (this.naturalHeight < this.naturalWidth) {
                            this.style.height = "auto";
                            this.style.width = "100%";
                        } 
                        else {
                            this.style.height = "100%";
                            this.style.width = "100%";
                        }
                    };

        productImgBox.append(productImg);

            const productDetails = document.createElement("div");
                productDetails.classList.add("productDetails");

                const productName = document.createElement("p");
                    productName.classList.add("productName");
                    productName.textContent = e.productName;

                const productCategory = document.createElement("p");
                    productCategory.classList.add("productCategory");
                    productCategory.textContent = e.productCategory;
                    
        productDetails.append(productName,productCategory);
        product.append(productImgBox,productDetails);
        fragment.append(product);

    });

    products.replaceChildren(fragment);

}

function setCategoryFromURL(){

    const params = new URLSearchParams(window.location.search);

    const element = document.getElementById(params.get("category"))

    if(element) {

        element.checked = true;

        element.dispatchEvent(new Event("change", { bubbles: true }));

        categoryManager();
        
    }

}

function categoryManager(){

    const checkboxes = document.querySelectorAll(".checkbox");
    const categoryIndicator = document.querySelector(".categoryIndicator");

    category.clear();
    
    checkboxes.forEach(e => {

        if(e.checked) category.add(e.value.toLowerCase());

    });

    categoryIndicator.style.display = category.size === 0 ? "none" : "block";
        
    filterProductBasedOnCategory();

}

function setupCheckboxGroup(parentClass, childClass) {
    
    const parentCheckbox = document.querySelector(`.${parentClass}`);
    const childCheckboxes = document.querySelectorAll(`.${childClass}`);

    if (!parentCheckbox || childCheckboxes.length === 0) return;

    parentCheckbox.addEventListener("change", () => {
        childCheckboxes.forEach(child => {
            child.checked = parentCheckbox.checked;
        });
    });

    childCheckboxes.forEach(child => {
        child.addEventListener("change", () => {
            parentCheckbox.checked = Array.from(childCheckboxes)
                .every(child => child.checked);
        });
    });
}

function filterProductBasedOnCategory(){

    filteredProductsByCategory = allProducts.filter(e => 
        category.has(e.productCategory.toLowerCase())
    );

    if(filteredProductsByCategory.length > 0){

        productsDescription.style.display = "none";
        listProducts(filteredProductsByCategory);

    } else if(category.size === 0) {

        productsDescription.style.display = "none";
        listProducts(allProducts);

    } else {
        
        productsDescription.style.display = "flex";
        productsDescription.textContent = "No products found in the selected category. Explore other categories.";
        productsDescription.style.color = "brown";

    }
    
    if(searchProduct.value.toLowerCase().trim().length > 0){

        searchProductFun(searchProduct.value.toLowerCase());
    }

}

function clearFilter(){

    const checkboxes = document.querySelectorAll(".checkbox");

    checkboxes.forEach(checkbox => {

        checkbox.checked = false;

    });

}

function searchProductFun(searchProductInput){

    let products = category.size > 0 ? filteredProductsByCategory : allProducts;
    
    const filteredProducts = products.filter(e => 
        e.productName.toLowerCase().includes(searchProductInput) ||
        e.productCategory.toLowerCase().includes(searchProductInput)
    );   
    
    productsDescription.style.display = "flex";

    if(filteredProducts.length > 0){

        if(searchProductInput === "") productsDescription.style.display = "none";

        productsDescription.textContent = `${filteredProducts.length} Products found for "${searchProductInput}".`;
        productsDescription.style.color = "#403A34";
        listProducts(filteredProducts);

    } else {
        
        productsDescription.textContent = `No products found for "${searchProductInput}".`;
        productsDescription.style.color = "brown";

    }

}

(

    async function(){

        allProducts = await getProductsOfAllCategories();
        listProducts(allProducts);
        setCategoryFromURL();

    }

)();

setupCheckboxGroup("WallElementsParentCheckBox", "WallElementsChildCheckBox");
setupCheckboxGroup("ArchitecturalLouversParentCheckBox", "ArchitecturalLouversChildCheckBox");
setupCheckboxGroup("FlooringCollectionsParentCheckBox", "FlooringCollectionsChildCheckBox");
setupCheckboxGroup("TrimAndAccentsParentCheckBox", "TrimAndAccentsChildCheckBox");

searchProduct.addEventListener("input", () => {
    searchProductFun(searchProduct.value.trim().toLowerCase());
});

dialogClearFilterBtn.addEventListener("click", clearFilter);