// Вспомогательные функции
class Helpers {
    static formatPrice(price) {
        return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
    }

    static generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static validatePrice(price) {
        return !isNaN(price) && price >= 0;
    }

    static validateName(name) {
        return name && name.trim().length > 0;
    }
}

// Промокоды
const PROMO_CODES = {
    'SALE10': 0.1,    // 10% скидка
    'SALE20': 0.2,    // 20% скидка
    'PLANT25': 0.25,  // 25% скидка
    'WELCOME': 0.15   // 15% скидка
};