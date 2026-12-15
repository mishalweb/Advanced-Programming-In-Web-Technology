import Link from "next/link";
export default function Navbar() {
   return (
<nav>
<p><Link href="/home">Home</Link></p>
<p><Link href="/products">Products</Link></p>
<p><Link href="/about">About</Link></p>
</nav>
   );
}
