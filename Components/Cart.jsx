import Layout from './Layout'

function Cart() {

    return (

        <Layout>

            <h1>Shopping Cart</h1>

            <div className="cart">

                <div className="cart-item">

                    <img
                        src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200"
                        alt="Headphones"
                    />

                    <div>

                        <h3>Headphones</h3>

                        <p>₹1500</p>

                        <input type="number" min="1" defaultValue="1" />

                        <button>Remove</button>

                    </div>

                </div>

                <div className="cart-summary">

                    <h2>Order Summary</h2>

                    <p>Subtotal: ₹1500</p>

                    <p>Delivery: ₹50</p>

                    <h3>Total: ₹1550</h3>

                    <button>Proceed to Checkout</button>

                </div>

            </div>

        </Layout>

    )

}

export default Cart