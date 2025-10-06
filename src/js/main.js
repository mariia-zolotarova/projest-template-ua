function loadHTML(path, elementId) {
    fetch(path)
        .then(res => res.text())
        .then(data => {
            document.getElementById(elementId).innerHTML = data;
        })
        .catch(err => console.error(`Cant load ${path}:`, err));
}

document.addEventListener('DOMContentLoaded', () => {
    loadHTML('./components/header.html', 'header');
    loadHTML('./components/footer.html', 'footer');
});



document.addEventListener('DOMContentLoaded', () => {
    fetch('./assets/data.json')
        .then(response => response.json())
        .then(data => {
            const productsList = document.querySelector('.products__list');

            const newProducts = data.data.filter(item =>
                item.blocks.includes("New Products Arrival")
            );

            newProducts.forEach(product => {
                const productItem = document.createElement('div');
                productItem.classList.add('products__item');

                const badge = product.salesStatus ? `<div class="products__badge">Sale</div>` : '';

                productItem.innerHTML = `
                    ${badge}
                    <img src="${product.imageUrl}" alt="${product.name}" class="products__image" />
                    <h3 class="products__name">${product.name}</h3>
                    <p class="products__price">$${product.price}</p>
                    <button class="products__button">View Product</button>
                `;

                productsList.appendChild(productItem);
            });
        })
        .catch(error => console.error('Error of load poducts:', error));
});


document.addEventListener('DOMContentLoaded', () => {
    fetch('./assets/data.json')
        .then(response => response.json())
        .then(data => {
            const productsList = document.querySelector('.selected-products__list');

            const newProducts = data.data.filter(item =>
                item.blocks.includes("Selected Products")
            );

            newProducts.forEach(product => {
                const productItem = document.createElement('div');
                productItem.classList.add('selected-products__item');

                const badge = product.salesStatus ? `<div class="selected-products__badge">Sale</div>` : '';

                productItem.innerHTML = `
                    ${badge}
                    <img src="${product.imageUrl}" alt="${product.name}" class="selected-products__image" />
                    <h3 class="selected-products__name">${product.name}</h3>
                    <p class="selected-products__price">$${product.price}</p>
                    <button class="selected-products__button">Add to cart</button>
                `;

                productsList.appendChild(productItem);
            });
        })
        .catch(error => console.error('Error of load poducts:', error));
});
