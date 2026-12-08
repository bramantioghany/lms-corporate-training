import Button from "./Button";

export default function Navbar({ brand, links }) {
  return (
    <header className="sticky top-0 z-10 border-b bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="text-xl font-bold text-brand-900">{brand}</a>
        <ul className="hidden gap-6 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-slate-600 hover:text-brand-600">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <Button href="#">Sign In</Button>
      </nav>
    </header>
  );
}