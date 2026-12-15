export default function About() {
    return (
        <div className="page-container">
            <header>
                <p>ABC E-Commerce</p>
            </header>

            <nav aria-label="Main navigation">
                <a href="/home">Home</a>
                <a href="/products">Products</a>
                <a href="/about" className="active" aria-current="page">About</a>
            </nav>

            <main className="main-content">
                <section className="about-container">
                    <h1 className="page-title">About ABC Company</h1>
                    <p>ABC E-Commerce is an online shopping platform that provides quality products at affordable prices.</p>
                    <h2>Our Mission</h2>
                    <p>Our mission is to provide a simple, convenient and reliable shopping experience for our customers.</p>
                    <h2>Our Vision</h2>
                    <p>Our vision is to become a trusted e-commerce platform for everyone.</p>
                </section>
            </main>

            <footer>ABC Company | All Rights Reserved</footer>
        </div>
    );
}
