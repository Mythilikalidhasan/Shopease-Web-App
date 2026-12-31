import Layout from './Layout'

function ProductDetails() {

    return (

        <Layout>

            <div className="product-details">

                <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
                    alt="Headphones"
                />

                <div>

                    <h1>Wireless Headphones</h1>

                    <h2>₹1,500</h2>

                    <p>High quality wireless headphones.</p>

                    <h3>Select Quantity</h3>

                    <input type="number" min="1" defaultValue="1" />

                    <br />

                    <button>Add to Cart</button>

                    <button>Buy Now</button>

                </div>

            </div>

        </Layout>

    )

}

export default ProductDetails