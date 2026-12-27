import { publicAsset } from "../publicAsset.js"

const products = [
    {
        id: "oli-mve-21-3n-micro-m",
        name: "Площадочный вибратор OLi MVE 21/3N-MICRO-M (220V-1PH)",
        sku: "W-MVE-21/3M",
        description: "Поверхностный вибратор OLI MVE 21/3E-MICRO 230V 1PH (MVE 21/3M) с однофазным напряжением питания 220В/ на лапах, крепиться к оборудованию с помощью болтов или предварительно приваренных шпилек.",
        image: publicAsset("aaaa.webp"),
        images: [publicAsset("aaaa.webp")],
        price: 6075,
        unit: "шт.",
        reviewCount: 0,
        category: "Площадочные вибраторы",
        breadcrumbs: [
            { label: "Главная", href: "/" },
            { label: "Виброоборудование", href: "/catalog/vibrators" },
            { label: "Площадочные вибраторы", href: "/catalog/vibrators" },
            { label: "Площадочный вибратор OLi MVE 21/3N-MICRO-M (220V-1PH)" },
        ],
        specifications: [
            { name: "Напряжение питания", value: "220 В" },
            { name: "Вынуждающая сила до (кН)", value: "0.2" },
            { name: "Оборотов/мин.", value: "3000" },
            { name: "Тип оборудования", value: "Площадочный вибратор" },
            { name: "Модель", value: "MVE 21/3N-MICRO-M" },
        ],
        stock: [
            { location: "Основной склад", available: true },
            { location: "Санкт-Петербург", available: true },
            { location: "Москва", available: true },
            { location: "Воронеж", available: false },
            { location: "Новосибирск", available: false },
            { location: "Екатеринбург", available: false },
            { location: "Казань", available: false },
            { location: "Ростов-на-Дону / Краснодар", available: false },
        ],
    },
]

export default products
