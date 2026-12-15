export default function Products() {
    return (
        <div>
            <header>
                <p>ABC Ecommerce</p>
            </header>

            <nav>
                <a href="/home">Home</a><br />
                <a href="/products">Products</a><br />
                <a href="/about">About</a>
            </nav>

            <table border={1}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>1</td>
                        <td>Apple</td>
                        <td>20</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>Bat</td>
                        <td>400</td>
                    </tr>
                </tbody>
            </table>

            <footer>
                ABC Company
            </footer>
        </div>
    )
}
