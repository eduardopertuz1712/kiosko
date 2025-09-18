import { api } from "./api.js";

document.addEventListener('DOMContentLoaded', async function () {
    let products = [];
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // elementos del DOM
    const productGrid = document.getElementById('product-grid'),
          cartCount = document.getElementById('cart-count'),
          toast = document.getElementById('toast'),
          cartItems = document.getElementById('cart-items'),
          cartTotal = document.getElementById('cart-total'),
          cartModal = document.getElementById('cart-modal'),
          cartIcon = document.getElementById('cart-icon');

    // traer productos desde la API
    const getProducts = async function () {
        try {
            const response = await api.get(`/products`);
            products = response;
            displayProducts();
        } catch (error) {
            console.error("Error fetching products:", error.message);
            showToast('Error al cargar productos.');
        };
    };

    // mostrar productos en la grilla
    const displayProducts = function () {
        productGrid.innerHTML = '';
        products.forEach(p => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="${api.base}/static/img/${p.image}" alt="${p.name}">
                </div>
                <div class="product-info">
                    <h3>${p.name}</h3>
                    <div class="product-price">
                        <span class="current-price">$${p.price}</span>
                    </div>
                    <button type="button" class="add-to-cart" data-id="${p.id}">
                        <i class="fas fa-cart-plus"></i> Añadir al carrito
                    </button>
                </div>`;
            productGrid.appendChild(productCard);
        });
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function (event) {
                event.preventDefault();
                const productId = parseInt(this.getAttribute('data-id'));
                addToCart(productId);
            });
        });
    };

    // añadir al carrito
    const addToCart = function (productId) {
        let product = products.find(p => p.id === productId);
        if (!product) return showToast('Producto no encontrado.');
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            if (existingItem.quantity < product.stock) {
                existingItem.quantity++;
            } else {
                return showToast('Sin stock disponible');
            }
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        updateCart();
        showToast(`${product.name} añadido al carrito`);
    };

    // actualizar carrito (contador y modal)
    const updateCart = function () {
        localStorage.setItem('cart', JSON.stringify(cart));
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;

        if (cartModal && getComputedStyle(cartModal).display === 'flex') {
            displayCartItems();
        }
    };

    // mostrar productos dentro del carrito
    const displayCartItems = function(){
        cartItems.innerHTML = '';

        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
            cartTotal.textContent = '0.00';
            return;
        }

        let total = 0;
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-img">
                        <img src="${api.base}/static/img/${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)} c/u</p>
                        <div class="cart-item-controls">
                            <button class="decrease-item" data-id="${item.id}">-</button>
                            <span>${item.quantity}</span>
                            <button class="increase-item" data-id="${item.id}">+</button>
                            <span class="remove-item" data-id="${item.id}">Eliminar</span>
                        </div>
                    </div>
                </div>
                <div class="cart-item-price">
                    <p>$${itemTotal.toFixed(2)}</p>
                </div>
            `;
            cartItems.appendChild(cartItem);
        });

        cartTotal.textContent = total.toFixed(2);

        // botones dentro del carrito
        document.querySelectorAll('.increase-item').forEach(button => {
            button.addEventListener('click', function () {
                const productId = parseInt(this.getAttribute('data-id'));
                changeCartItemQuantity(productId, 1);
            });
        });

        document.querySelectorAll('.decrease-item').forEach(button => {
            button.addEventListener('click', function () {
                const productId = parseInt(this.getAttribute('data-id'));
                changeCartItemQuantity(productId, -1);
            });
        });

        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', function () {
                const productId = parseInt(this.getAttribute('data-id'));
                removeCartItem(productId);
            });
        });
    };

    // cambiar cantidad de productos en el carrito
    const changeCartItemQuantity = function (productId, change) {
        const item = cart.find(item => item.id === productId);
        if (!item) return;

        const product = products.find(p => p.id === productId);
        if (!product) {
            showToast('Error: Producto no encontrado.');
            return;
        }

        if (change > 0 && item.quantity >= product.stock) {
            showToast('No hay suficiente stock disponible');
            return;
        }

        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
        updateCart();
    };

    // eliminar producto del carrito
    const removeCartItem = function (productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCart();
    };

    // mostrar mensaje flotante
    const showToast = function (message) {
        if (toast) {
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2000);
        }
    };

    // abrir modal
    const openModal = function (modalElement) {
        if (modalElement) {
            modalElement.style.display = 'flex';
        }
    };

    // cerrar modal
    const closeModal = function (modalElement) {
        if (modalElement) {
            modalElement.style.display = 'none';
        }
    };

    // abrir carrito
    if (cartIcon) {
        cartIcon.addEventListener('click', function (event) {
            event.preventDefault();
            openModal(cartModal);
            displayCartItems();
        });
    }

    // botón cerrar
    document.querySelectorAll('.modal .close').forEach(closeButton => {
        closeButton.addEventListener('click', function () {
            const modalId = this.getAttribute('data-modal');
            const targetModal = document.getElementById(modalId);
            closeModal(targetModal);
        });
    });

    // cerrar clic fuera
    window.addEventListener('click', function (event) {
        if (event.target == cartModal) {
            closeModal(cartModal);
        }
    });

    // botón finalizar compra
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if(cart.length > 0){
                showToast('Procediendo al pago...');
            }else{
                showToast('Tu carrito está vacío.');
            }
            closeModal(cartModal);
        });
    }



    // inicializar
    await getProducts();
    updateCart();
});
