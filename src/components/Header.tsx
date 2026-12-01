import { NavLink } from 'react-router';

const links = [
    { label: 'Home', to: '/' },
    { label: 'Projects', to: '/projects' },
    { label: 'Photography', to: '/photography' },
    { label: 'Experience', to: '/experience' },
    { label: 'Contact', to: '/contact' },
  ]

function Header() {
    return (
        <header className="bg-retro-black text-white sticky top-0 z-50">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                <NavLink to="/" className="font-semibold tracking-tight">
                    <img src="/ck_icon.svg" alt="Logo" className="h-12 w-12 brightness-0 invert" />
                </NavLink>

                <nav aria-label="Main navigation" className="flex gap-5 text-lg font-medium">
                    {links.map((link) => (
                        <NavLink
                        key={link.to}
                        to={link.to}
                        className={({ isActive }) =>
                        isActive
                        ? 'font-semibold text-white'
                        : 'text-stone-400 hover:text-white'
                        }
                    >
                        {link.label}
                    </NavLink>
                    ))}
                </nav>
            </div>
        </header>
    )
}

export default Header;
