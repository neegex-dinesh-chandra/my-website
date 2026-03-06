import Link from 'next/link'
export default function Navbar() {
  return (
    <nav className="navbar">
      
      <div>
        <a href="/">Home</a>
        <a href="#projects">Projects</a>
        <a href="/contact">Contact</a>
        <Link href="/blog/">Blog</Link>
        <Link href="/blog/dinesh/">Blog Inner</Link>
        <Link href="/counter/">Counter</Link>
        <Link href="/register/">Registration</Link>
        <Link href="/login/">Login</Link>
      </div>
    </nav>
  );
}