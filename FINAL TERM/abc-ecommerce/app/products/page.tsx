export default function Products() {
    return (
        <div className="page-container">
            <header>
                <p>ABC E-Commerce</p>
            </header>

            <nav aria-label="Main navigation">
                <a href="/home">Home</a>
                <a href="/products" className="active" aria-current="page">Products</a>
                <a href="/about">About</a>
            </nav>

            <main className="main-content">
                <section className="products-container">
                    <h1 className="page-title">Our Products</h1>
                    <p className="page-description">Explore our available products.</p>
                    <div className="table-wrap">
                        <table>
                            <thead>
                                <tr><th scope="col">ID</th><th scope="col">Name</th><th scope="col">Price (BDT)</th></tr>
                            </thead>
                            <tbody>
                                <tr><td>1</td><td>Apple</td><td>20</td></tr>
                                <tr><td>2</td><td>Bat</td><td>400</td></tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>

            <footer>ABC Company | All Rights Reserved</footer>
        </div>
    );
}
