import { useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Link } from "react-router-dom"
import { publicAsset } from "../publicAsset.js"

const slides = [
    {
        image: publicAsset("slide-1.jpg"),
        title: "Швонарезчики",
        text: "Бензиновые и электрические резчики швов по бетону и асфальту",
    },
    {
        image: publicAsset("slide-2.jpg"),
        title: "Строительное оборудование",
        text: "Надежные инструменты для профессиональных строительных работ",
    },
    {
        image: publicAsset("slide-3.jpg"),
        title: "Оборудование и материалы",
        text: "Все необходимое для ремонта и строительства в одном месте",
    },
]

const popularCategories = [
    { title: "Площадочные вибраторы", image: publicAsset("slide-1.jpg"), href: "/catalog/vibrators" },
    { title: "Глубинные вибраторы для бетона", image: publicAsset("slide-2.jpg"), href: "/catalog/deep-vibrators" },
    { title: "Фиксаторы арматуры", image: publicAsset("slide-3.jpg"), href: "/catalog/rebar-spacers" },
    { title: "Бадьи для бетона", image: publicAsset("slide-1.jpg"), href: "/catalog/concrete-buckets" },
    { title: "Высокочастотные погружные вибраторы", image: publicAsset("slide-2.jpg"), href: "/catalog/high-frequency-vibrators" },
    { title: "Кабель 220V и провод ПНСВ для прогрева бетона", image: publicAsset("slide-3.jpg"), href: "/catalog/heating-cable" },
    { title: "Станции для прогрева бетона", image: publicAsset("slide-1.jpg"), href: "/catalog/heating-stations" },
    { title: "Виброрейки для бетона", image: publicAsset("slide-2.jpg"), href: "/catalog/screeds" },
    { title: "Тачки", image: publicAsset("slide-3.jpg"), href: "/catalog/wheelbarrows" },
    { title: "Бензогенераторы", image: publicAsset("slide-1.jpg"), href: "/catalog/generators" },
    { title: "Станки для арматуры", image: publicAsset("slide-2.jpg"), href: "/catalog/rebar-machines" },
    { title: "Пистолеты строительные", image: publicAsset("slide-3.jpg"), href: "/catalog/construction-tools" },
]

const MainPage = () => {
    const [activeSlide, setActiveSlide] = useState(0)

    useEffect(() => {
        if (activeSlide === slides.length - 1) {
            return
        }

        const timer = window.setInterval(() => {
            setActiveSlide((current) => (current + 1) % slides.length)
        }, 5000)

        return () => window.clearInterval(timer)
    }, [activeSlide])

    const showPrevious = () => {
        setActiveSlide((current) => (current - 1 + slides.length) % slides.length)
    }

    const showNext = () => {
        setActiveSlide((current) => (current + 1) % slides.length)
    }

    return (
        <main className="main-page">
            <section className="hero-carousel" aria-label="Рекламная карусель">
                {slides.map((slide, index) => (
                    <article
                        className={`hero-slide ${index === activeSlide ? "hero-slide_active" : ""}`}
                        key={slide.title}
                        aria-hidden={index !== activeSlide}
                    >
                        <div className="hero-content">
                            <h1>{slide.title}</h1>
                            <p>{slide.text}</p>
                            <button type="button" className="hero-button">Подробнее</button>
                        </div>
                        <img src={slide.image} alt="" />
                    </article>
                ))}

                <div className="carousel-controls">
                    <button type="button" className="carousel-arrow" onClick={showPrevious} aria-label="Предыдущий слайд">
                        <ChevronLeft className="carousel-arrow-icon" aria-hidden="true" />
                    </button>
                    <div className="carousel-dots" role="tablist" aria-label="Выбор слайда">
                        {slides.map((slide, index) => (
                            <button
                                type="button"
                                role="tab"
                                aria-label={`Слайд ${index + 1}: ${slide.title}`}
                                aria-selected={index === activeSlide}
                                className={`carousel-dot ${index === activeSlide ? "carousel-dot_active" : ""}`}
                                onClick={() => setActiveSlide(index)}
                                key={slide.title}
                            />
                        ))}
                    </div>
                    <button type="button" className="carousel-arrow" onClick={showNext} aria-label="Следующий слайд">
                        <ChevronRight className="carousel-arrow-icon" aria-hidden="true" />
                    </button>
                </div>
            </section>

            <section className="popular-categories" aria-labelledby="popular-categories-title">
                <h2 id="popular-categories-title">Популярные категории</h2>
                <div className="category-grid" >
                    {popularCategories.map((category) => (
                        <Link className="category-card" to={`/catalog/${category.title}`} key={category.title}>
                            <div className="category-card-image">
                                <img src={category.image} alt="" loading="lazy" />
                            </div>
                            <h3>{category.title}</h3>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    )
}

export default MainPage