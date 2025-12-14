class Cart {
    constructor() {
        this.items = [];
        this.discount = 0;
        this.appliedPromo = '';
        
        this.modal = document.getElementById('cartModal');
        this.cartItems = document.getElementById('cartItems');
        this.subtotalEl = document.getElementById('subtotal');
        this.discountLine = document.getElementById('discountLine');
        this.discountAmount = document.getElementById('discountAmount');
        this.finalTotal = document.getElementById('finalTotal');
        this.promoCode = document.getElementById('promoCode');
        this.applyPromo = document.getElementById('applyPromo');
        this.checkoutBtn = document.getElementById('checkoutBtn');
        this.closeCart = document.getElementById('closeCart');
        
        this.updateCallbacks = [];
        
        this.initEvents();
    }

    initEvents() {
        this.closeCart.addEventListener('click', () => this.close());
        this.applyPromo.addEventListener('click', () => this.applyPromoCode());
        this.checkoutBtn.addEventListener('click', () => this.checkout());
        
        // Закрытие модального окна при клике вне его
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.close();
            }
        });

        // Применение промокода по Enter
        this.promoCode.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.applyPromoCode();
            }
        });
    }

    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...product,
                quantity: 1
            });
        }
        
        this.saveToLocalStorage();
        this.updateDisplay();
        this.notifyUpdate();
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveToLocalStorage();
        this.updateDisplay();
        this.notifyUpdate();
    }

    updateQuantity(productId, change) {
        const item = this.items.find(item => item.id === productId);
        
        if (item) {
            item.quantity += change;
            
            if (item.quantity <= 0) {
                this.removeItem(productId);
            } else {
                this.saveToLocalStorage();
                this.updateDisplay();
                this.notifyUpdate();
            }
        }
    }

    applyPromoCode() {
        const code = this.promoCode.value.trim().toUpperCase();
        
        if (PROMO_CODES[code]) {
            this.discount = PROMO_CODES[code];
            this.appliedPromo = code;
            this.promoCode.value = '';
            this.updateDisplay();
            this.showMessage('Промокод успешно применен!', 'success');
        } else {
            this.discount = 0;
            this.appliedPromo = '';
            this.showMessage('Неверный промокод', 'error');
        }
    }

    calculateTotals() {
        const subtotal = this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        const discountAmount = subtotal * this.discount;
        const finalTotal = subtotal - discountAmount;

        return {
            subtotal,
            discountAmount,
            finalTotal
        };
    }

    updateDisplay() {
        const totals = this.calculateTotals();
        
        // Обновляем список товаров
        this.cartItems.innerHTML = '';
        
        if (this.items.length === 0) {
            this.cartItems.innerHTML = '<div class="empty-cart">Корзина пуста</div>';
        } else {
            this.items.forEach(item => {
                const cartItemEl = this.createCartItemElement(item);
                this.cartItems.appendChild(cartItemEl);
            });
        }
        
        // Обновляем итоги
        this.subtotalEl.textContent = Helpers.formatPrice(totals.subtotal);
        this.finalTotal.textContent = Helpers.formatPrice(totals.finalTotal);
        
        // Показываем/скрываем скидку
        if (this.discount > 0) {
            this.discountLine.style.display = 'flex';
            this.discountAmount.textContent = `-${Helpers.formatPrice(totals.discountAmount)}`;
        } else {
            this.discountLine.style.display = 'none';
        }
    }

// В методе createCartItemElement обновляем путь к изображению
createCartItemElement(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://images.unsplash.com/photo-1598887149481-2c5b1f2c4b3a?w=400&h=300&fit=crop'">
        <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-price">${Helpers.formatPrice(item.price)}</div>
        </div>
        <div class="cart-item-actions">
            <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, -1)">-</button>
            <span class="cart-item-quantity">${item.quantity}</span>
            <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, 1)">+</button>
            <button class="btn btn-remove" onclick="cart.removeItem(${item.id})">Удалить</button>
        </div>
    `;
    return div;
}

    openCart() {
        this.updateDisplay();
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    checkout() {
        if (this.items.length === 0) {
            this.showMessage('Корзина пуста', 'error');
            return;
        }
        
        this.showMessage('Заказ оформлен! (Это демо-функция)', 'success');
        // В реальном приложении здесь была бы отправка данных на сервер
    }

    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    onUpdate(callback) {
        this.updateCallbacks.push(callback);
    }

    notifyUpdate() {
        this.updateCallbacks.forEach(callback => callback());
    }

    showMessage(message, type) {
        // Простая реализация показа сообщений
        alert(message);
    }

    saveToLocalStorage() {
        localStorage.setItem('plantShopCart', JSON.stringify(this.items));
    }

    loadFromLocalStorage() {
        const saved = localStorage.getItem('plantShopCart');
        if (saved) {
            this.items = JSON.parse(saved);
            this.updateDisplay();
            this.notifyUpdate();
        }
    }
}