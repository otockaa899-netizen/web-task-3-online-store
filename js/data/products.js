const initialProducts = [
    {
        id: 1,
        name: "Монстера",
        price: 2500,
        image: "https://images.unsplash.com/photo-1598887149481-2c5b1f2c4b3a?w=400&h=300&fit=crop"
    },
    {
        id: 2,
        name: "Фикус Бенджамина",
        price: 1800,
        image: "https://images.unsplash.com/photo-1545241047-6083a3684580?w=400&h=300&fit=crop"
    },
    {
        id: 3,
        name: "Суккуленты",
        price: 800,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop"
    },
    {
        id: 4,
        name: "Орхидея",
        price: 3200,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop"
    },
    {
        id: 5,
        name: "Кактус",
        price: 600,
        image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop"
    },
    {
        id: 6,
        name: "Папоротник",
        price: 1200,
        image: "https://images.unsplash.com/photo-1593483316242-2c7600995cdd?w=400&h=300&fit=crop"
    },
    {
        id: 7,
        name: "Драцена",
        price: 2200,
        image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400&h=300&fit=crop"
    },
    {
        id: 8,
        name: "Замиокулькас",
        price: 1900,
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop"
    },
    {
        id: 9,
        name: "Спатифиллум",
        price: 1500,
        image: "https://images.unsplash.com/photo-1593483316306-2c5e2abdb0c8?w=400&h=300&fit=crop"
    },
    {
        id: 10,
        name: "Алоэ Вера",
        price: 900,
        image: "https://images.unsplash.com/photo-1596541223130-5b34b3c7c12d?w=400&h=300&fit=crop"
    },
    {
        id: 11,
        name: "Бамбук",
        price: 1700,
        image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=400&h=300&fit=crop"
    },
    {
        id: 12,
        name: "Фиалка",
        price: 750,
        image: "https://images.unsplash.com/photo-1574856344991-aaa31b6f4ce3?w=400&h=300&fit=crop"
    }
];

let products = [...initialProducts];
let nextProductId = initialProducts.length + 1;