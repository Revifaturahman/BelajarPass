import {
    ArrowRight,
    Award,
    BookOpen,
    CheckCircle2,
    CirclePlay,
    Compass,
    Eye,
    Hand,
    ListChecks,
    ScanSearch,
    Sparkles,
    Volume2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import LearningIllustration from "../img/LearningIllustration.png";
import Header from "../layouts/Header";

const PROBLEM_CARDS = [
    {
        icon: BookOpen,
        colorClass: "problem-icon-purple",
        title: "Sulit Memahami Materi",
        description:
            "Materi terasa sulit dipahami meskipun sudah dipelajari berulang kali.",
    },
    {
        icon: ScanSearch,
        colorClass: "problem-icon-amber",
        title: "Mudah Kehilangan Fokus",
        description:
            "Kesulitan mempertahankan konsentrasi ketika menggunakan metode belajar yang kurang sesuai.",
    },
    {
        icon: Compass,
        colorClass: "problem-icon-blue",
        title: "Belum Menemukan Metode yang Tepat",
        description:
            "Belum mengetahui pendekatan belajar yang paling nyaman untuk diri sendiri.",
    },
];

const BENEFIT_CARDS = [
    {
        icon: Eye,
        accentClass: "benefit-visual",
        title: "Visual",
        description:
            "Kamu cenderung lebih nyaman memahami informasi melalui gambar, diagram, warna, dan ilustrasi.",
        tags: ["Mind Map", "Diagram", "Infografis"],
    },
    {
        icon: Volume2,
        accentClass: "benefit-auditory",
        title: "Auditori",
        description:
            "Kamu cenderung lebih nyaman memahami informasi melalui suara, penjelasan lisan, dan diskusi.",
        tags: ["Diskusi", "Podcast", "Penjelasan Lisan"],
    },
    {
        icon: Hand,
        accentClass: "benefit-kinesthetic",
        title: "Kinestetik",
        description:
            "Kamu cenderung lebih nyaman memahami informasi melalui praktik langsung dan pengalaman.",
        tags: ["Praktik", "Eksperimen", "Simulasi"],
    },
];

const HOW_IT_WORKS_STEPS = [
    {
        number: "01",
        icon: CirclePlay,
        title: "Mulai Kuis",
        description:
            "Klik tombol mulai dan bersiap menjawab beberapa pertanyaan sederhana.",
    },
    {
        number: "02",
        icon: ListChecks,
        title: "Jawab 8 Pertanyaan",
        description:
            "Pilih jawaban yang paling menggambarkan kebiasaan dan preferensi belajarmu.",
    },
    {
        number: "03",
        icon: Award,
        title: "Dapatkan Hasil",
        description:
            "Kenali kecenderungan gaya belajarmu dan temukan tips belajar yang sesuai.",
    },
];

const FOOTER_LINKS = [
    { label: "Beranda", id: "beranda" },
    { label: "Tentang", id: "tentang" },
    { label: "Manfaat", id: "manfaat" },
    { label: "Cara Kerja", id: "cara-kerja" },
];

export default function LandingPage() {
    const navigate = useNavigate();

    const scrollToSection = (sectionId: string) => {
        const target = document.getElementById(sectionId);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    };

    const handleStartQuiz = () => {
        scrollToSection("lp-cta-section");
        navigate('/quiz')
    };

    return (
        <div className="landing-page">
            <Header variant="landing" onNavigateSection={scrollToSection} onStartQuiz={handleStartQuiz}/>

            {/* 1. Hero Section */}
            <section id="beranda" className="lp-hero">
                <div className="container lp-hero-grid">
                    <div className="lp-hero-content">
                        <div className="lp-badge">
                            <Sparkles size={14} className="lp-badge-icon" aria-hidden="true" />
                            <span>Kenali Potensi Belajarmu</span>
                        </div>

                        <h1 className="lp-hero-title">
                            Kenali <span className="lp-highlight">Gaya Belajarmu</span>, Temukan
                            Cara Belajar yang Tepat!
                        </h1>

                        <p className="lp-hero-desc">
                            Setiap orang memiliki cara belajar yang berbeda. Kenali kecenderungan
                            gaya belajarmu melalui kuis singkat dan temukan strategi belajar yang
                            lebih sesuai untukmu.
                        </p>

                        <ul className="lp-hero-meta" aria-label="Informasi kuis">
                            <li>
                                <CheckCircle2 size={15} className="lp-meta-icon" aria-hidden="true" />
                                <span>8 Pertanyaan</span>
                            </li>
                            <li>
                                <CheckCircle2 size={15} className="lp-meta-icon" aria-hidden="true" />
                                <span>Gratis</span>
                            </li>
                            <li>
                                <CheckCircle2 size={15} className="lp-meta-icon" aria-hidden="true" />
                                <span>Hasil Instan</span>
                            </li>
                        </ul>

                        <div className="lp-hero-actions">
                            <Button
                                text="Mulai Kuis Sekarang"
                                variant="primary"
                                icon={ArrowRight}
                                iconPosition="right"
                                onClick={handleStartQuiz}
                            />
                            <Button
                                text="Pelajari Lebih Lanjut"
                                variant="white"
                                onClick={() => scrollToSection("tentang")}
                            />
                        </div>
                    </div>

                    <div className="lp-hero-visual">
                        <div className="lp-illustration-wrap">
                            <img
                                src={LearningIllustration}
                                alt="Ilustrasi siswa belajar menggunakan laptop"
                                className="lp-illustration"
                            />
                            <div className="lp-floating-card">
                                <span className="lp-floating-check" aria-hidden="true">
                                    <CheckCircle2 size={16} />
                                </span>
                                <div>
                                    <p className="lp-floating-label">Kuis selesai</p>
                                    <p className="lp-floating-title">Gaya belajar ditemukan!</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Problem Section */}
            <section id="tentang" className="lp-problem">
                <div className="container">
                    <div className="lp-section-header">
                        <p className="lp-section-label">TANTANGAN BELAJAR</p>
                        <h2 className="lp-section-title">
                            Setiap Orang Punya Cara Belajar yang Berbeda
                        </h2>
                        <p className="lp-section-desc">
                            Pernah merasa sudah belajar lama, tetapi materi tetap sulit dipahami?
                            Mungkin kamu belum menemukan cara belajar yang paling sesuai.
                        </p>
                    </div>

                    <div className="lp-cards-grid">
                        {PROBLEM_CARDS.map((card) => {
                            const Icon = card.icon;
                            return (
                                <article key={card.title} className="lp-problem-card">
                                    <div
                                        className={`lp-problem-icon ${card.colorClass}`}
                                        aria-hidden="true"
                                    >
                                        <Icon size={20} />
                                    </div>
                                    <h3 className="lp-card-title">{card.title}</h3>
                                    <p className="lp-card-desc">{card.description}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 3. Benefits Section */}
            <section id="manfaat" className="lp-benefits">
                <div className="container">
                    <div className="lp-section-header">
                        <p className="lp-section-label">KENALI DIRIMU</p>
                        <h2 className="lp-section-title">
                            Kenali Cara Belajarmu Bersama BelajarPas
                        </h2>
                        <p className="lp-section-desc">
                            BelajarPas membantu kamu mengenali kecenderungan gaya belajar dan
                            memberikan rekomendasi tips belajar yang bisa kamu coba.
                        </p>
                    </div>

                    <div className="lp-cards-grid">
                        {BENEFIT_CARDS.map((card) => {
                            const Icon = card.icon;
                            return (
                                <article
                                    key={card.title}
                                    className={`lp-benefit-card ${card.accentClass}`}
                                >
                                    <div className="lp-benefit-top-bar" aria-hidden="true" />
                                    <div className="lp-benefit-icon" aria-hidden="true">
                                        <Icon size={20} />
                                    </div>
                                    <h3 className="lp-card-title">{card.title}</h3>
                                    <p className="lp-card-desc">{card.description}</p>
                                    <div className="lp-benefit-tags">
                                        {card.tags.map((tag) => (
                                            <span key={tag} className="lp-tag">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 4. How It Works */}
            <section id="cara-kerja" className="lp-how">
                <div className="container">
                    <div className="lp-section-header">
                        <p className="lp-section-label">PROSES SEDERHANA</p>
                        <h2 className="lp-section-title">Cara Kerjanya Mudah!</h2>
                        <p className="lp-section-desc">
                            Hanya membutuhkan beberapa menit untuk mengenali kecenderungan gaya
                            belajarmu.
                        </p>
                    </div>

                    <div className="lp-steps-grid">
                        {HOW_IT_WORKS_STEPS.map((step) => {
                            const Icon = step.icon;
                            return (
                                <div key={step.number} className="lp-step-item">
                                    <div className="lp-step-icon-wrap">
                                        <span className="lp-step-badge">{step.number}</span>
                                        <div className="lp-step-icon" aria-hidden="true">
                                            <Icon size={24} />
                                        </div>
                                    </div>
                                    <h3 className="lp-step-title">{step.title}</h3>
                                    <p className="lp-step-desc">{step.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 5. Call To Action */}
            <section id="lp-cta-section" className="lp-cta-section">
                <div className="container">
                    <div className="lp-cta-card">
                        <span className="lp-cta-decor lp-cta-circle-tl" aria-hidden="true" />
                        <span className="lp-cta-decor lp-cta-circle-br" aria-hidden="true" />
                        <span className="lp-cta-decor lp-cta-dot-tr" aria-hidden="true" />
                        <span className="lp-cta-decor lp-cta-dot-bl" aria-hidden="true" />

                        <div className="lp-cta-icon" aria-hidden="true">
                            <Sparkles size={18} />
                        </div>

                        <h2 className="lp-cta-title">
                            Sudah Siap Mengenali Gaya Belajarmu?
                        </h2>
                        <p className="lp-cta-desc">
                            Mulai perjalanan belajarmu dengan memahami cara belajar yang paling
                            nyaman untukmu.
                        </p>

                        <Button
                            text="Mulai Kuis Sekarang"
                            variant="white"
                            icon={ArrowRight}
                            iconPosition="right"
                            onClick={handleStartQuiz}
                            className="lp-cta-btn"
                        />

                        <p className="lp-cta-meta">Gratis • 8 Pertanyaan • Hanya 3 Menit</p>
                    </div>
                </div>
            </section>

            {/* 6. Footer */}
            <footer className="lp-footer">
                <div className="container lp-footer-inner">
                    <div className="lp-footer-top">
                        <div className="lp-footer-brand-col">
                            <a
                                href="#beranda"
                                className="lp-footer-brand"
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection("beranda");
                                }}
                            >
                                <span className="brand-icon" aria-hidden="true">
                                    <Sparkles size={16} />
                                </span>
                                <span className="lp-footer-brand-name">BelajarPas</span>
                            </a>
                            <p className="lp-footer-desc">
                                Bantu temukan cara belajar yang lebih sesuai dengan mengenali
                                kecenderungan gaya belajarmu.
                            </p>
                        </div>

                        <nav className="lp-footer-nav" aria-label="Menu footer">
                            {FOOTER_LINKS.map((link) => (
                                <a
                                    key={link.id}
                                    href={`#${link.id}`}
                                    className="lp-footer-link"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollToSection(link.id);
                                    }}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                    </div>

                    <div className="lp-footer-bottom">
                        <p className="lp-footer-copy">
                            © 2026 BelajarPas. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
