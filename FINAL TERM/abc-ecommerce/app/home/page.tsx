export default function Home() {
    return (
        <div className="page-container">
            <header>
                <p>ABC E-Commerce</p>
            </header>

            <nav aria-label="Main navigation">
                <a href="/home" className="active" aria-current="page">Home</a>
                <a href="/products">Products</a>
                <a href="/about">About</a>
            </nav>

            <main className="main-content">
                <section className="hero">
                    <span className="eyebrow">WELCOME TO OUR STORE</span>
                    <h1>Welcome to ABC E-Commerce</h1>
                    <p>Discover quality products at affordable prices.</p>
                    <a href="/products" className="btn">Explore Products</a>
                </section>
            </main>

            <footer>ABC Company | All Rights Reserved</footer>
        </div>
    );
}
