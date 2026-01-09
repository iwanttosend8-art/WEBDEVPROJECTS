
        // --- DATA ---
        const products = [
            {
                id: 1,
                name: "Cyber Hoodie V2",
                price: 89.99,
                category: "Apparel",
                image: "https://picsum.photos/seed/cyber1/400/400"
            },
            {
                id: 2,
                name: "Neon Runner X",
                price: 149.50,
                category: "Footwear",
                image: "https://picsum.photos/seed/shoe2/400/400"
            },
            {
                id: 3,
                name: "Tactical Cargo",
                price: 65.00,
                category: "Bottoms",
                image: "https://picsum.photos/seed/pant3/400/400"
            },
            {
                id: 4,
                name: "Flux Cap",
                price: 35.00,
                category: "Accessories",
                image: "https://picsum.photos/seed/hat4/400/400"
            },
            {
                id: 5,
                name: "Tech Deck Jacket",
                price: 120.00,
                category: "Outerwear",
                image: "https://picsum.photos/seed/jacket5/400/400"
            },
            {
                id: 6,
                name: "Glitch Tee",
                price: 29.99,
                category: "Apparel",
                image: "https://picsum.photos/seed/tee6/400/400"
            },
            {
                id: 7,
                name: "Void Watch",
                price: 250.00,
                category: "Accessories",
                image: "https://picsum.photos/seed/watch7/400/400"
            },
            {
                id: 8,
                name: "Stealth Mask",
                price: 19.99,
                category: "Accessories",
                image: "https://picsum.photos/seed/mask8/400/400"
            }
        ];

        // --- STATE ---
        let cart = [];

        // --- DOM ELEMENTS ---
        const productGrid = document.getElementById('productGrid');
        const cartSidebar = document.getElementById('cartSidebar');
        const cartOverlay = document.getElementById('cartOverlay');
        const cartItemsContainer = document.getElementById('cartItems');
        const cartTotalEl = document.getElementById('cartTotal');
        const cartCountEl = document.getElementById('cartCount');
        const toastContainer = document.getElementById('toastContainer');

        // --- INITIALIZATION ---
        function init() {
            renderProducts();
        }

        // --- RENDER PRODUCTS ---
        function renderProducts() {
            productGrid.innerHTML = products.map(product => `
                <div class="product-card">
                    <div class="product-img-wrapper">
                        <img src="${product.image}" alt="${product.name}" class="product-img">
                    </div>
                    <div class="product-info">
                        <div class="product-category">${product.category}</div>
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-footer">
                            <span class="product-price">$${product.price.toFixed(2)}</span>
                            <button class="add-btn" onclick="addToCart(${product.id})">Add +</button>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // --- CART LOGIC ---
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.qty++;
            } else {
                cart.push({ ...product, qty: 1 });
            }

            updateCartUI();
            showToast(`Added ${product.name} to cart`);
            
            // Auto open cart for UX demo purposes
            // toggleCart(true); 
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCartUI();
        }

        function updateQty(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.qty += change;
                if (item.qty <= 0) {
                    removeFromCart(productId);
                } else {
                    updateCartUI();
                }
            }
        }

        function updateCartUI() {
            // Update Badge
            const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
            cartCountEl.innerText = totalQty;
            
            if (totalQty > 0) {
                cartCountEl.classList.add('active');
            } else {
                cartCountEl.classList.remove('active');
            }

            // Render Items
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p style="text-align:center; color: var(--text-muted); margin-top: 20px;">Your cart is empty.</p>';
            } else {
                cartItemsContainer.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-details">
                            <div class="cart-item-title">${item.name}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                            <div class="cart-item-controls">
                                <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                                <span>${item.qty}</span>
                                <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                            </div>
                        </div>
                        <button style="background:none; border:none; color:var(--secondary); cursor:pointer;" onclick="removeFromCart(${item.id})">
                            &#10005;
                        </button>
                    </div>
                `).join('');
            }

            // Calculate Total
            const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
            cartTotalEl.innerText = '$' + total.toFixed(2);
        }

        function toggleCart(forceOpen = null) {
            const isOpen = cartSidebar.classList.contains('open');
            
            if (forceOpen === true) {
                cartSidebar.classList.add('open');
                cartOverlay.classList.add('open');
            } else if (forceOpen === false) {
                cartSidebar.classList.remove('open');
                cartOverlay.classList.remove('open');
            } else {
                if (isOpen) {
                    cartSidebar.classList.remove('open');
                    cartOverlay.classList.remove('open');
                } else {
                    cartSidebar.classList.add('open');
                    cartOverlay.classList.add('open');
                }
            }
        }

        function checkout() {
            if (cart.length === 0) {
                showToast("Cart is empty, bro!", true);
                return;
            }
            showToast("Proceeding to secure checkout...");
            // Logic to redirect would go here
        }

        // --- UTILS ---
        function scrollToProducts() {
            document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
        }

        function showToast(message, isError = false) {
            const toast = document.createElement('div');
            toast.className = 'toast';
            if(isError) toast.style.borderColor = 'var(--secondary)';
            
            toast.innerHTML = `
                <span>${message}</span>
            `;

            toastContainer.appendChild(toast);

            // Remove after 3 seconds
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(20px)';
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }

        // Initialize App
        init();

 