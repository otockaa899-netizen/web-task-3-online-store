class ProductModal {
    constructor() {
        this.modal = document.getElementById('addProductModal');
        this.form = document.getElementById('addProductForm');
        this.productName = document.getElementById('productName');
        this.productPrice = document.getElementById('productPrice');
        this.productImage = document.getElementById('productImage');
        this.imagePreview = document.getElementById('imagePreview');
        this.closeBtn = document.getElementById('closeAddProduct');
        
        this.onProductAdded = null;
        
        this.initEvents();
    }

    initEvents() {
        this.closeBtn.addEventListener('click', () => this.close());
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.productImage.addEventListener('change', (e) => this.handleImageChange(e));
        
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.close();
            }
        });
    }

    open() {
        this.form.reset();
        this.imagePreview.innerHTML = '<span>Предпросмотр изображения</span>';
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    close() {
        this.modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    handleImageChange(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                this.imagePreview.innerHTML = `<img src="${e.target.result}" alt="Предпросмотр">`;
            };
            reader.readAsDataURL(file);
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const name = this.productName.value.trim();
        const price = parseFloat(this.productPrice.value);
        const imageFile = this.productImage.files[0];
        
        // Валидация
        if (!Helpers.validateName(name)) {
            this.showMessage('Введите название товара', 'error');
            return;
        }
        
        if (!Helpers.validatePrice(price)) {
            this.showMessage('Введите корректную цену', 'error');
            return;
        }
        
        // Создаем новый товар
        const newProduct = {
            id: nextProductId++,
            name: name,
            price: price,
            image: imageFile ? URL.createObjectURL(imageFile) : 'https://images.unsplash.com/photo-1598887149481-2c5b1f2c4b3a?w=400'
        };
        
        // Добавляем товар в массив
        products.push(newProduct);
        
        // Вызываем колбэк если он установлен
        if (this.onProductAdded) {
            this.onProductAdded(newProduct);
        }
        
        this.showMessage('Товар успешно добавлен!', 'success');
        this.close();
    }

    showMessage(message, type) {
        alert(message);
    }
}