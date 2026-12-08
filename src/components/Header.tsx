import { useState } from 'react';
import { NavLink } from 'react-router';

const links: Array<
    | { label: string; to: string }
    | { label: string; href: string }
> = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about-me' },
    { label: 'Projects', to: '/projects' },
    { label: 'Photography', href: 'https://www.keyvah.photography' },
    { label: 'Experience', to: '/experience' },
  ]

function Header() {
    const [menuOpen, setMenuOpen] = useState(false)
    return (
        <header className="bg-retro-black text-white sticky top-0 z-50">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                <NavLink to="/" className="font-semibold tracking-tight">
                    <img src="/ck_icon.svg" alt="Logo" className="h-12 w-12 brightness-0 invert" />
                </NavLink>

                <button
                    type="button"
                    className="md:hidden"
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={menuOpen}
                    aria-controls="site-navigation"
                    onClick={() => setMenuOpen((open) => !open)}
                    >
                    {menuOpen ? '✕' : '☰'}
                </button>

                <nav aria-label="Main navigation" className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-4 bg-retro-black p-4 md:static md:flex md:flex-row md:items-center md:gap-6 md:bg-transparent md:p-0`} id="site-navigation">
                    {links.map((link) => 'href' in link ? (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="text-stone-400 hover:text-white"
                            target='_blank'
                        >
                            {link.label}
                        </a>
                    ) : (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            onClick={() => setMenuOpen(false)}
                            className={({ isActive }) =>
                                isActive ? 'font-semibold text-white' : 'text-stone-400 hover:text-white'
                            }
                        >
                            {link.label}
                        </NavLink>
                    ))}
                    <a
                        href="https://www.linkedin.com/in/caoimhemalone/"
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => setMenuOpen(false)}
                        className="text-stone-400 hover:text-white"
                    >
                        Contact
                    </a>
                </nav>
            </div>
        </header>
    )
}

export default Header;
