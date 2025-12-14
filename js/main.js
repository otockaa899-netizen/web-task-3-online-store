// Главный файл приложения
class PlantShop {
    constructor() {
        this.cart = new Cart();
        this.productModal = new ProductModal();
        this.header = new Header();
        this.productsGrid = document.getElementById('productsGrid');
        
        this.newProducts = new Set(); // Для отслеживания новых товаров
        
        this.init();
    }

    init() {
        // Инициализируем компоненты
        this.header.init(this.cart, this.productModal);
        this.cart.loadFromLocalStorage();
        
        // Настраиваем колбэки
        this.productModal.onProductAdded = (product) => {
            this.newProducts.add(product.id); // Помечаем как новый товар
            this.renderProducts();
            // Убираем метку "новый" через 24 часа
            setTimeout(() => {
                this.newProducts.delete(product.id);
                this.updateProductBadge(product.id);
            }, 24 * 60 * 60 * 1000);
        };
        
        // Рендерим товары
        this.renderProducts();
    }

    renderProducts() {
        this.productsGrid.innerHTML = '';
        
        products.forEach(product => {
            const productCard = this.createProductCard(product);
            this.productsGrid.appendChild(productCard);
        });
    }

    createProductCard(product) {
        const div = document.createElement('div');
        div.className = 'product-card';
        div.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                ${this.newProducts.has(product.id) ? '<span class="new-product-badge">Новинка</span>' : ''}
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">${Helpers.formatPrice(product.price)}</div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="plantShop.addToCart(${product.id})">
                        В корзину
                    </button>
                </div>
            </div>
        `;
        return div;
    }

    updateProductBadge(productId) {
        const productCard = document.querySelector(`[onclick="plantShop.addToCart(${productId})"]`)?.closest('.product-card');
        if (productCard) {
            const badge = productCard.querySelector('.new-product-badge');
            if (badge) {
                badge.remove();
            }
        }
    }

    addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (product) {
            this.cart.addItem(product);
            this.showMessage(`${product.name} добавлен в корзину!`, 'success');
        }
    }

    showMessage(message, type) {
        // Создаем красивое уведомление вместо alert
        this.createNotification(message, type);
    }

    createNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4caf50' : '#f44336'};
            color: white;
            padding: 15px 20px;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 3000;
            display: flex;
            align-items: center;
            gap: 15px;
            max-width: 300px;
            animation: slideIn 0.3s ease;
        `;
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });
        
        document.body.appendChild(notification);
        
        // Автоматическое удаление через 3 секунды
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }
}

// Добавляем CSS анимацию для уведомлений
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification {
        animation: slideIn 0.3s ease;
    }
`;
document.head.appendChild(notificationStyles);

// Создаем экземпляр приложения когда DOM загружен
document.addEventListener('DOMContentLoaded', () => {
    window.plantShop = new PlantShop();
    window.cart = plantShop.cart; // Глобальная ссылка для обработчиков событий
});