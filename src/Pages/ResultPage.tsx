import { Lightbulb, RotateCcw, Sparkles } from "lucide-react";
import { Navigate } from "react-router-dom";
import Button from "../components/Button";
import { questions, type LearningStyle } from "../data/Question";
import LearningIllustration from "../img/LearningIllustration.png";
import Header from "../layouts/Header";
import type { UserIdentity } from "./IdentityPage";

type ResultPageProps = {
    answers: (number | null)[];
    userIdentity: UserIdentity;
    onResetQuiz: () => void;
};

type StyleMeta = {
    label: string;
    description: string;
    tips: string[];
};

const STYLE_META: Record<LearningStyle, StyleMeta> = {
    visual: {
        label: "Visual",
        description:
            "Kamu belajar lebih nyaman melalui gambar, diagram, warna, dan informasi visual yang tertata.",
        tips: [
            "Gunakan mind map untuk merangkum materi.",
            "Tandai informasi penting dengan warna.",
            "Manfaatkan diagram dan infografis.",
        ],
    },
    auditory: {
        label: "Auditory",
        description:
            "Kamu belajar lebih nyaman melalui suara, penjelasan lisan, diskusi, dan mendengarkan informasi.",
        tips: [
            "Dengarkan podcast atau rekaman pembelajaran.",
            "Jelaskan kembali materi dengan suara keras.",
            "Ikuti diskusi atau belajar bersama teman.",
        ],
    },
    kinesthetic: {
        label: "Kinesthetic",
        description:
            "Kamu belajar lebih nyaman melalui praktik langsung, aktivitas, simulasi, dan pengalaman.",
        tips: [
            "Praktikkan materi melalui simulasi.",
            "Lakukan eksperimen atau latihan langsung.",
            "Gunakan metode belajar sambil melakukan aktivitas.",
        ],
    },
};

function formatCombinedLabels(styles: LearningStyle[]): string {
    const labels = styles.map((s) => STYLE_META[s].label);
    if (labels.length === 1) return labels[0];
    if (labels.length === 2) return `${labels[0]} & ${labels[1]}`;
    return `${labels.slice(0, -1).join(", ")} & ${labels[labels.length - 1]}`;
}

export default function ResultPage({
    answers,
    userIdentity,
    onResetQuiz,
}: ResultPageProps) {
    const hasUnanswered = answers.some((answer) => answer === null);
    if (hasUnanswered) {
        return <Navigate to="/quiz" replace />;
    }

    if (!userIdentity.name.trim() || !userIdentity.email.trim()) {
        return <Navigate to="/identity" replace />;
    }

    const scores: Record<LearningStyle, number> = {
        visual: 0,
        auditory: 0,
        kinesthetic: 0,
    };

    questions.forEach((question, index) => {
        const answerIndex = answers[index];
        if (answerIndex !== null) {
            const category = question.scores[answerIndex];
            if (category) {
                scores[category] += 1;
            }
        }
    });

    const maxScore = Math.max(scores.visual, scores.auditory, scores.kinesthetic);
    const topStyles = (["visual", "auditory", "kinesthetic"] as LearningStyle[]).filter(
        (style) => scores[style] === maxScore
    );

    const isCombination = topStyles.length > 1;
    const dominantLabel = formatCombinedLabels(topStyles);

    const resultDescription = isCombination
        ? `Kamu memiliki kombinasi gaya belajar ${dominantLabel} yang seimbang. Kamu bisa memadukan beberapa pendekatan belajar untuk hasil yang paling optimal.`
        : STYLE_META[topStyles[0]].description;

    const resultTips = isCombination
        ? topStyles.map((style) => STYLE_META[style].tips[0]).slice(0, 3)
        : STYLE_META[topStyles[0]].tips;

    const maxQuestions = questions.length;
    const breakdownRows = [
        { key: "visual", label: "Visual", value: scores.visual, barClass: "bar-visual" },
        { key: "auditory", label: "Auditori", value: scores.auditory, barClass: "bar-auditory" },
        { key: "kinesthetic", label: "Kinestetik", value: scores.kinesthetic, barClass: "bar-kinesthetic" },
    ];

    return (
        <div className="page-wrapper">
            <Header />

            <main className="result-main">
                <div className="container">
                    <div className="result-card">
                        <div className="result-hero">
                            <div className="result-hero-left">
                                <div className="result-badge">
                                    <Sparkles size={14} className="result-badge-icon" aria-hidden="true" />
                                    <span>Hasil kuismu sudah siap</span>
                                </div>

                                <p className="result-greeting">Hai, {userIdentity.name}!</p>

                                <h1 className="result-heading">
                                    Kamu adalah Pembelajar{" "}
                                    <span className="result-style-accent">{dominantLabel}!</span>
                                </h1>

                                <p className="result-description">{resultDescription}</p>

                                <div className="result-tips-section">
                                    <div className="result-tips-header">
                                        <Lightbulb size={18} className="result-tips-icon" aria-hidden="true" />
                                        <h2 className="result-tips-title">Tips belajar untukmu</h2>
                                    </div>

                                    <div className="result-tips-list">
                                        {resultTips.map((tip, index) => (
                                            <div key={index} className="result-tip-item">
                                                <span className="result-tip-number">{index + 1}</span>
                                                <span className="result-tip-text">{tip}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="result-hero-right">
                                <img
                                    src={LearningIllustration}
                                    alt="Ilustrasi hasil gaya belajar"
                                    className="result-illustration"
                                />
                            </div>
                        </div>

                        <div className="result-breakdown">
                            <div className="result-breakdown-left">
                                <h2 className="result-breakdown-title">Rincian jawabanmu</h2>
                                <p className="result-breakdown-subtitle">
                                    Total dari {maxQuestions} pertanyaan
                                </p>

                                <div className="result-bars">
                                    {breakdownRows.map((row) => {
                                        const percent = (row.value / maxQuestions) * 100;
                                        return (
                                            <div key={row.key} className="result-bar-row">
                                                <span className="result-bar-label">{row.label}</span>
                                                <div
                                                    className="result-bar-track"
                                                    role="progressbar"
                                                    aria-valuenow={row.value}
                                                    aria-valuemin={0}
                                                    aria-valuemax={maxQuestions}
                                                    aria-label={`${row.label}: ${row.value} dari ${maxQuestions}`}
                                                >
                                                    <div
                                                        className={`result-bar-fill ${row.barClass}`}
                                                        style={{ width: `${percent}%` }}
                                                    />
                                                </div>
                                                <span className="result-bar-value">{row.value}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="result-breakdown-right">
                                <Button
                                    text="Ulangi Kuis"
                                    variant="white"
                                    icon={RotateCcw}
                                    iconPosition="left"
                                    onClick={onResetQuiz}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
