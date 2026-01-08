const fetchURL = "https://mdn.github.io/learning-area/javascript/apis/fetching-data/can-store/products.json";

function getProductIcon(type) {
    
    const icons = {
        'vegetables': '🥦', 
        'meat': '🍖',       
        'soup': '🍲'        
    };
    return icons[type] || '📦';
}

fetch(fetchURL)
    .then(response => response.json())
    .then(data => {
        const list = document.getElementById("product-list");
        
        list.innerHTML = "";

        data.forEach(product => {
            const li = document.createElement("li");
            li.className = "product-item";
            
            li.innerHTML = `
                <div class="product-info">
                    <span class="product-icon">${getProductIcon(product.type)}</span>
                    <span class="product-name">
                        ${product.name} 
                        <span class="product-category">(${product.type})</span>
                    </span>
                </div>
                <div class="product-price">£${product.price}</div>
            `;

            list.appendChild(li);
        });
    })
    .catch(error => console.error("Error loading products:", error));