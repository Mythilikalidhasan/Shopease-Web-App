import Layout from './Layout'
import ProductCard from './ProductCard'

function ProductPage() {

    const products = [

        {
            id: 1,
            name: "Headphones",
            price: 1500,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
        },

        {
            id: 2,
            name: "Watch",
            price: 2500,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
        },

        {
            id: 3,
            name: "Shoes",
            price: 2000,
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
        }

    ]

    return (

        <Layout>

            <h1>Our Products</h1>

            <div className="product-page">

                <aside>

                    <h3>Filters</h3>

                    <label>
                        <input type="checkbox" /> Electronics
                    </label>

                    <br />

                    <label>
                        <input type="checkbox" /> Fashion
                    </label>

                    <br />

                    <label>
                        <input type="checkbox" /> Accessories
                    </label>

                </aside>

                <div className="product-container">

                    {products.map((product) => (

                        <ProductCard
                            key={product.id}
                            name={product.name}
                            price={product.price}
                            image={product.image}
                        />

                    ))}

                </div>

            </div>

        </Layout>

    )

}

export default ProductPage