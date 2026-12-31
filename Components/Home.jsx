import Layout from './Layout'
import ProductCard from './ProductCard'

function HomePage() {

    const products = [

        {
            id: 1,
            name: "Headphones",
            price: 1500,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
        },

        {
            id: 2,
            name: "Smart Watch",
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

            <section className="hero">

                <h1>Welcome to ShopEase</h1>

                <p>Discover Products You Love</p>

                <button>Shop Now</button>

            </section>

            <section>

                <h2>Featured Products</h2>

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

            </section>

        </Layout>

    )

}

export default HomePage