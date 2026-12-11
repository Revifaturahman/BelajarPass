import { ArrowRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import LearningIllustration from "../img/LearningIllustration.png";
import Footer from "./Footer";
import Header from "./Header";

export default function Main() {
    const navigate = useNavigate();

    const handleStartQuiz = () => {
        navigate("/quiz");
    };

    return (
        <div className="page-wrapper">
            <Header />

            <main className="hero-section">
                <div className="container hero-grid">
                    <div className="hero-content">
                        <div className="hero-badge">
                            <Sparkles size={14} className="hero-badge-icon" />
                            <span>Temukan cara belajar terbaikmu</span>
                        </div>

                        <h1 className="hero-title">
                            Kenali Gaya
                            <br />
                            <span className="hero-title-accent">
                                Belajarmu!
                                <span className="hero-underline" aria-hidden="true" />
                            </span>
                        </h1>

                        <p className="hero-description">
                            Setiap orang punya cara belajar yang unik. Jawab 8 pertanyaan singkat
                            dan temukan strategi belajar yang paling pas untukmu.
                        </p>

                        <ul className="hero-meta" aria-label="Informasi kuis">
                            <li>8 Pertanyaan</li>
                            <li>Gratis</li>
                            <li>Hasil Instan</li>
                        </ul>

                        <div className="hero-cta">
                            <Button
                                text="Mulai Kuis"
                                variant="primary"
                                icon={ArrowRight}
                                iconPosition="right"
                                onClick={handleStartQuiz}
                            />
                        </div>
                    </div>

                    <div className="hero-visual">
                        <img
                            src={LearningIllustration}
                            alt="Ilustrasi siswa belajar dengan tablet"
                            className="hero-illustration"
                        />
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
