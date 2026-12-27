import { Link, useParams } from "react-router-dom"
import Catalog_sidebar from "../Components/Catalog_sidebar"
import { Heart, ListPlus, ShoppingBag } from "lucide-react"
import products from "../data/products"

const Catalog = (props) =>{
    const params = useParams()
    const category = params.category
    const items = props.items ?? ""
    const filteredProducts = products.filter((product) =>
        product.name.toLocaleLowerCase("ru").includes(items.toLocaleLowerCase("ru"))
    )

    return(
        <section>
            <h2 className="Catalog_category">{category}</h2>
            <div className="Catalog">
            <Catalog_sidebar/>
            <div className="cards">
                {filteredProducts.map((product) => (
                    <article className="catalog-card" key={product.id}>
                        <Link to={`/product/${product.id}`}>
                            <img src={product.image} alt={product.name} className="Cards_photo"/>
                        </Link>
                        <p className="catalog-card-price">{product.price.toLocaleString("ru-RU")} ₽ / {product.unit}</p>
                        <h2 className="catalog-card-name">
                            <Link to={`/product/${product.id}`}>{product.name}</Link>
                        </h2>
                        <div className="catalog-card-specs">
                            {product.specifications.slice(0, 2).map((specification) => (
                                <p key={specification.name}>
                                    <span>{specification.name}: </span>{specification.value}
                                </p>
                            ))}
                        </div>
                        <div className="catalog-card-actions">
                            <button type="button" className="catalog-card-add">
                                <ShoppingBag size={16} aria-hidden="true" />
                                В корзину
                            </button>
                            <button type="button" className="catalog-card-icon" aria-label="Добавить к сравнению">
                                <ListPlus size={24} aria-hidden="true" />
                            </button>
                            <button type="button" className="catalog-card-icon" aria-label="Добавить в избранное">
                                <Heart size={24} aria-hidden="true" />
                            </button>
                        </div>
                    </article>
                ))}
            </div>
            </div>
        </section>
    )
}
export default Catalog