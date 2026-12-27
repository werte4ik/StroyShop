import { Link, useParams } from "react-router-dom"
import Card from "../Components/Card"
import products from "../data/products"

const ProductPage = () => {
    const { productId } = useParams()
    const product = products.find((item) => item.id === productId)

    if (!product) {
        return (
            <main className="product-not-found">
                <h1>Товар не найден</h1>
                <Link to="/catalog/vibrators">Вернуться в каталог</Link>
            </main>
        )
    }

    return <Card product={product} />
}

export default ProductPage
