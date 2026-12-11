import { useState } from "react";
import { Clock, Menu, Sparkles, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

type HeaderProps = {
    variant?: "quiz" | "landing";
    onNavigateSection?: (sectionId: string) => void;
    onStartQuiz: () => void;
};

const NAV_LINKS = [
    { label: "Beranda", id: "beranda" },
    { label: "Tentang", id: "tentang" },
    { label: "Manfaat", id: "manfaat" },
    { label: "Cara Kerja", id: "cara-kerja" },
];

export default function Header({ variant = "quiz", onNavigateSection, onStartQuiz }: HeaderProps) {
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleSectionClick = (id: string) => {
        setMobileMenuOpen(false);
        if (onNavigateSection) {
            onNavigateSection(id);
            return;
        }
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    // const handleStartQuiz = () => {
    //     setMobileMenuOpen(false);
    //     navigate("/quiz");
    // };

    if (variant === "landing") {
        return (
            <header className="landing-header">
                <div className="container header-inner">
                    <a
                        href="#beranda"
                        className="brand"
                        onClick={(e) => {
                            e.preventDefault();
                            handleSectionClick("beranda");
                        }}
                    >
                        <span className="brand-icon" aria-hidden="true">
                            <Sparkles size={18} />
                        </span>
                        <span className="brand-name">
                            Belajar<span className="brand-accent">Pas</span>
                        </span>
                    </a>

                    <nav className="landing-nav-desktop" aria-label="Navigasi utama">
                        {NAV_LINKS.map((link) => (
                            <a
                                key={link.id}
                                href={`#${link.id}`}
                                className="landing-nav-link"
                                onClick={(e) => {
                                    e.preventDefault();
                                    handleSectionClick(link.id);
                                }}
                            >
                                {link.label}
                            </a>
                        ))}
                        <Button
                            text="Mulai Kuis"
                            variant="primary"
                            onClick={onStartQuiz}
                            className="landing-nav-cta"
                        />
                    </nav>

                    <button
                        type="button"
                        className="landing-menu-toggle"
                        aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
                        aria-expanded={mobileMenuOpen}
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                    >
                        {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>

                {mobileMenuOpen && (
                    <nav className="landing-nav-mobile" aria-label="Navigasi mobile">
                        <div className="container landing-nav-mobile-inner">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.id}
                                    href={`#${link.id}`}
                                    className="landing-mobile-link"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleSectionClick(link.id);
                                    }}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <Button
                                text="Mulai Kuis"
                                variant="primary"
                                onClick={onStartQuiz}
                                className="landing-mobile-cta"
                            />
                        </div>
                    </nav>
                )}
            </header>
        );
    }

    return (
        <header className="site-header">
            <div className="container header-inner">
                <a href="/" className="brand">
                    <span className="brand-icon" aria-hidden="true">
                        <Sparkles size={18} />
                    </span>
                    <span className="brand-name">
                        Belajar<span className="brand-accent">Pas</span>
                    </span>
                </a>

                <div className="time-badge" aria-label="Estimasi waktu kuis 3 menit">
                    <Clock size={15} className="time-badge-icon" />
                    <span>± 3 menit</span>
                </div>
            </div>
        </header>
    );
}
