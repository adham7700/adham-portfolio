import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Home, User, Code2, FolderKanban, Mail, Menu, X } from "lucide-react";
import { profile } from "../data/profile";

const navItems = [
    { id: "home", label: "home", to: "/", icon: Home },
    { id: "about", label: "about", hash: "about", icon: User },
    { id: "skills", label: "skills", hash: "skills", icon: Code2 },
    { id: "projects", label: "projects", to: "/projects", icon: FolderKanban },
    { id: "contact", label: "contact", hash: "contact", icon: Mail },
];

function Navbar() {
    const [open, setOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    const handleSectionClick = (hash) => {
        setOpen(false);
        if (location.pathname !== "/") {
            navigate(`/#${hash}`);
            return;
        }
        const el = document.getElementById(hash);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    const isItemActive = (item) => {
        if (item.to === "/projects") return location.pathname === "/projects";
        if (item.to === "/") return location.pathname === "/" && !location.hash;
        return location.pathname === "/" && location.hash === `#${item.hash}`;
    };

    return (
        <nav className="nav" aria-label="Primary Navigation">
            <Link
                to="/"
                className="logo"
                onClick={() => {
                    setOpen(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }}
            >
                <span className="logo-box">{"{A}"}</span>
                <span>{profile.shortName}</span>
            </Link>

            <ul className={open ? "links open" : "links"}>
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = isItemActive(item);

                    if (item.to) {
                        return (
                            <li key={item.id}>
                                <Link
                                    to={item.to}
                                    className={active ? "active" : ""}
                                    onClick={() => {
                                        setOpen(false);
                                        if (item.to === "/") {
                                            window.scrollTo({ top: 0, behavior: "smooth" });
                                        }
                                    }}
                                >
                                    <Icon size={13} className="nav-icon" />
                                    <span>{item.label}</span>
                                </Link>
                            </li>
                        );
                    }

                    return (
                        <li key={item.id}>
                            <button
                                type="button"
                                className={active ? "active" : ""}
                                onClick={() => handleSectionClick(item.hash)}
                            >
                                <Icon size={13} className="nav-icon" />
                                <span>{item.label}</span>
                            </button>
                        </li>
                    );
                })}
            </ul>

            <div className="nav-right">
                <a
                    href={profile.cvUrl}
                    download={profile.cvFileName}
                    className="online-pill"
                    title="Download Adham's CV"
                >
                    <i className="online-dot" />
                    online
                </a>

                <button
                    type="button"
                    className="burger"
                    aria-label="Toggle navigation menu"
                    aria-expanded={open}
                    onClick={() => setOpen((prev) => !prev)}
                >
                    {open ? <X size={18} /> : <Menu size={18} />}
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
