
const productDiv = document.querySelector(".product");
    
let allProducts = [];

let product = null;

async function getProductsOfAllCategories(){

    const response = await fetch("../../../Data/Products/Products.json");

    const data = await response.json();

    return data.flat();

}

function getProduct() {

    const params = new URLSearchParams(window.location.search);

    const id = params.get("id");

    if(id == null){
        window.location.href = "Products.html";
    } else {

        product = allProducts.find(item => item.productId === id);

        if(product == null){
            
            productDiv.innerHTML = `<h2>Oops! Product Not Found</h2>
                <p>The product you're looking for doesn't exist.</p>
                <a href="Products.html">Go Back to Products</a>`;

        }

    }

    return ;
    
}

function setMeta(name, content) {
    let tag = document.querySelector(`meta[name="${name}"]`);
        tag.setAttribute("content", content);
}

function setProperty(property, content) {
    let tag = document.querySelector(`meta[property="${property}"]`);
    tag.setAttribute("content", content);
}

function setCanonical(url) {
    let tag = document.querySelector('link[rel="canonical"]');
        tag.setAttribute("href", url);
}

function listProduct(){

    if(product != null){

        document.title = product.productSEOTags.title;

        setMeta("description", product.productSEOTags.description);
        setMeta("keywords", product.productSEOTags.keywords);

        setCanonical(product.productSEOTags.canonical);

        setProperty("og:type", product.productSEOTags.og_type);
        setProperty("og:title", product.productSEOTags.og_title);
        setProperty("og:description", product.productSEOTags.og_description);
        setProperty("og:image", product.productSEOTags.og_image);
        setProperty("og:url", product.productSEOTags.og_url);
        setProperty("og:site_name", product.productSEOTags.og_site_name);

        setMeta("twitter:card", product.productSEOTags.twitter_card);
        setMeta("twitter:title", product.productSEOTags.twitter_title);
        setMeta("twitter:description", product.productSEOTags.twitter_description);
        setMeta("twitter:image", product.productSEOTags.twitter_image);        

        const fragment = document.createDocumentFragment();

            const productWrapper = document.createElement("div");
                productWrapper.classList.add("productWrapper");

                const productImgBox = document.createElement("div");
                    productImgBox.classList.add("productImgBox");
                    productImgBox.style.setProperty( "--bg-image", `url("../../../${product.productImgUrl}")`);

                    const img = document.createElement("img");
                        img.setAttribute("src", product.productImgUrl);
                        
                    img.onload = function () {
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

                productImgBox.append(img);

                const productDetails = document.createElement("div");
                    productDetails.classList.add("productDetails");

                    const h1 = document.createElement("h1");
                        h1.textContent = product.productName;

                    const h2 = document.createElement("h2");
                        h2.textContent = product.productDescription;

                    const span = document.createElement("span");
                        span.textContent = product.productCategory + " - " + product.productType;

                    const buyNow = document.createElement("div");
                        buyNow.classList.add("buyNow");

                        const buyNowBtn = document.createElement("button");
                            buyNowBtn.classList.add("buyNowBtn");
                            buyNowBtn.innerText = "Buy Now";

                            const icon = document.createElement("i");
                                icon.classList.add("fa-brands");
                                icon.classList.add("fa-whatsapp");

                        buyNowBtn.append(icon);

                    buyNow.append(buyNowBtn);

                productDetails.append(h1);
                productDetails.append(h2);
                productDetails.append(span);
                productDetails.append(buyNow);

            productWrapper.append(productImgBox);
            productWrapper.append(productDetails);

        fragment.append(productWrapper);

        productDiv.replaceChildren(fragment);

    }

}

(

    async function(){

        allProducts = await getProductsOfAllCategories();
        getProduct();
        listProduct();

    }

)();