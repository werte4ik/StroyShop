import { useState } from "react"
import { CheckCircle2, ChevronRight, CircleAlert, Copy, Heart, ListPlus, MessageCircle, Share2, ShoppingBag, Star } from "lucide-react"
import { Link } from "react-router-dom"

const Card = ({ product, onAddToCart, onCompare, onFavorite, onShare, onCopySku }) => {
    const [activeImage, setActiveImage] = useState(0)
    const [showAllSpecifications, setShowAllSpecifications] = useState(false)
    const images = product.images?.length ? product.images : [product.image]
    const currentImage = images[activeImage] ?? product.image
    const [stock, setStock] = useState(product.stock)
    const AvailableLocation = (Currentlocation) =>{
        const Findlocation = stock.filter((item) => item == Currentlocation)
        setStock((prev) => prev.map((item) => item == Currentlocation? {...item, available: !item.available} : item))
        console.log(Findlocation[0])
    }
    const visibleSpecifications = showAllSpecifications
        ? product.specifications
        : product.specifications.slice(0, 3)

    return (
        <main className="product-detail">
            <nav className="product-breadcrumbs" aria-label="Хлебные крошки">
                {product.breadcrumbs.map((crumb, index) => (
                    <span className="product-breadcrumb-item" key={crumb.label}>
                        {crumb.href ? (
                            <Link to={crumb.href}>{crumb.label}</Link>
                        ) : (
                            <span aria-current="page">{crumb.label}</span>
                        )}
                        {index < product.breadcrumbs.length - 1 && <ChevronRight size={14} aria-hidden="true" />}
                    </span>
                ))}
                <div className="product-quick-actions">
                    <button type="button" onClick={() => onCopySku?.(product.sku)}>
                        <Copy size={15} aria-hidden="true" /> Артикул: {product.sku}
                    </button>
                    <button type="button" onClick={onCompare}>
                        <ListPlus size={16} aria-hidden="true" /> К сравнению
                    </button>
                    <button type="button" onClick={onFavorite}>
                        <Heart size={16} aria-hidden="true" /> В избранное
                    </button>
                    <button type="button" onClick={onShare}>
                        <Share2 size={16} aria-hidden="true" /> Поделиться
                    </button>
                </div>
            </nav>

            <div className="product-detail-grid">
                <section className="product-gallery" aria-label="Фотографии товара">
                    <div className="product-thumbnails">
                        {images.map((image, index) => (
                            <button
                                type="button"
                                className={`product-thumbnail ${index === activeImage ? "product-thumbnail_active" : ""}`}
                                onClick={() => setActiveImage(index)}
                                aria-label={`Показать изображение ${index + 1}`}
                                aria-pressed={index === activeImage}
                                key={`${image}-${index}`}
                            >
                                <img src={image} alt="" />
                            </button>
                        ))}
                    </div>
                    <div className="product-main-image">
                        <img src={currentImage} alt={product.name} />
                    </div>
                </section>

                <section className="product-information">
                    <h1>{product.name}</h1>
                    <div className="product-reviews">
                        <Star size={18} fill="currentColor" aria-hidden="true" />
                        <a href="#reviews">
                            <MessageCircle size={16} aria-hidden="true" />
                            {product.reviewCount ? `Написать отзыв (${product.reviewCount})` : "Написать отзыв"}
                        </a>
                    </div>
                    <p className="product-description">{product.description}</p>
                    <dl className="product-specifications" id="specifications">
                        {visibleSpecifications.map((specification) => (
                            <div className="product-specification" key={specification.name}>
                                <dt>{specification.name}</dt>
                                <dd>{specification.value}</dd>
                            </div>
                        ))}
                    </dl>
                    <button
                        className="product-all-specifications"
                        type="button"
                        aria-expanded={showAllSpecifications}
                        onClick={() => setShowAllSpecifications((isExpanded) => !isExpanded)}
                    >
                        {showAllSpecifications ? "Скрыть характеристики" : "Все характеристики"}
                    </button>
                </section>

                <aside className="product-purchase">
                    <div className="product-stock-list">
                        {stock.map((location) => (
                            <div className="product-stock-item" key={location.location}>
                                <p>{location.location}:</p>
                                <span className={location.available ? "product-stock-available" : "product-stock-preorder"}>
                                    {location.available
                                        ? <CheckCircle2 size={16} aria-hidden="true" />
                                        : <CircleAlert size={16} aria-hidden="true" />}
                                    {location.available ? "В наличии" : "Предзаказ"}
                                </span>
                                <button type="submit" onClick={() => AvailableLocation(location)}> Изменить </button>
                            </div>
                        ))}
                    </div>
                    <p className="product-price">
                        {product.price.toLocaleString("ru-RU")} ₽ <span>/ {product.unit}</span>
                    </p>
                    <button className="product-add-to-cart" type="button" onClick={() => onAddToCart?.(product)}>
                        <ShoppingBag size={17} aria-hidden="true" />
                        В корзину
                    </button>
                </aside>
            </div>
        </main>
    )
}

export default Card
