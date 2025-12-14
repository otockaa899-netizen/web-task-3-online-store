class Header {
    constructor() {
        this.cartBtn = document.getElementById('cartBtn');
        this.addProductBtn = document.getElementById('addProductBtn');
        this.cartCount = document.getElementById('cartCount');
    }

    init(cart, productModal) {
        this.cart = cart;
        this.productModal = productModal;

        this.cartBtn.addEventListener('click', () => {
            this.cart.openCart();
        });

        this.addProductBtn.addEventListener('click', () => {
            this.productModal.open();
        });

        // Обновляем счетчик корзины при изменении
        this.cart.onUpdate(() => {
            this.updateCartCount();
        });
    }

    updateCartCount() {
        const totalItems = this.cart.getTotalItems();
        this.cartCount.textContent = totalItems;
    }
}