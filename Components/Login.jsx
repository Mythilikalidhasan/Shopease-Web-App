import Layout from './Layout'

function Login() {

    return (

        <Layout>

            <div className="login">

                <h1>Welcome Back!</h1>

                <p>Login to your ShopEase Account</p>

                <form>

                    <input
                        type="email"
                        placeholder="Enter Email"
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                    />

                    <button type="submit">Login</button>

                </form>

                <p>Don't have an account? Register</p>

            </div>

        </Layout>

    )

}

export default Login