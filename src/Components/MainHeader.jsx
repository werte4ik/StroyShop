import { useState } from "react"
import {UserRound,List,Heart,ShoppingBasket,LayoutGrid} from "lucide-react"
import { Link } from "react-router-dom"
import { publicAsset } from "../publicAsset.js"
const categories = [
    "Распродажа",
    "Виброоборудование",
    "Комплектующие для опалубки",
    "Прогрев бетона",
    "Тара строительная",
    "Строительное",
    "Складская техника",
    "Грузоподъемное",
    "Расходные материалы",
]

const MainHeader = (props) => {
    const search = props.search
    const setSearch = props.setSearch
    
    return (
        <section className="main-header">
            <div className="mainheader">
                <Link to="/" className="mainheader-brand" aria-label="На главную">
                    <img src={publicAsset("Logo1.jpeg")} alt="Логотип Монолит" className="mainheader-logo" />
                </Link>

                <div className="mainheader-description">
                    Оборудование для монолитного строительства
                </div>

                <button type="button" className="catalogBtn">
                    <LayoutGrid />
                    Полный каталог
                </button>

                <label className="search-box">
                    <span className="visually-hidden">Поиск товаров</span>
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Поиск товаров"
                        className="input-search"
                    />
                    <Link to = "/search">   <button type="submit" className="search-button" aria-label="Найти">Найти</button></Link> 
                </label>

                <div className="mainheader-actions">
                    <button type="button" className="header-action">
                        <UserRound size={28} />
                        <span>Войти</span>
                    </button>
                    <button type="button" className="header-action">
                        <List />
                        <span>Сравнение</span>
                    </button>
                    <button type="button" className="header-action">
                        <Heart />
                        <span>Избранное</span>
                    </button>
                    <button type="button" className="header-action">
                        <ShoppingBasket />
                        <span>Корзина</span>
                    </button>
                </div>
            </div>

            <nav className="category-nav" aria-label="Категории товаров">
                {categories.map((category, index) => (
                    <button
                        type="button"
                        className={`category-link ${index === 0 ? "category-link_active" : ""}`}
                        key={category}
                    >
                        {category}
                    </button>
                ))}
                <button type="button" className="category-next" aria-label="Следующие категории">›</button>
            </nav>
        </section>
    )
}

export default MainHeader