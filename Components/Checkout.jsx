import Layout from './Layout'

function Checkout() {

    return (

        <Layout>

            <h1>Checkout</h1>

            <div className="checkout">

                <div>

                    <h2>Delivery Information</h2>

                    <input type="text" placeholder="Full Name" />

                    <input type="text" placeholder="Address" />

                    <input type="text" placeholder="City" />

                    <input type="text" placeholder="Pincode" />

                    <input type="tel" placeholder="Phone Number" />

                    <h2>Payment Method</h2>

                    <label>
                        <input type="radio" name="payment" />
                        Cash on Delivery
                    </label>

                    <br />

                    <label>
                        <input type="radio" name="payment" />
                        UPI
                    </label>

                    <br />

                    <button>Place Order</button>

                </div>

                <div>

                    <h2>Order Summary</h2>

                    <p>Subtotal: ₹1500</p>

                    <p>Delivery: ₹50</p>

                    <h3>Total: ₹1550</h3>

                </div>

            </div>

        </Layout>

    )

}

export default Checkout