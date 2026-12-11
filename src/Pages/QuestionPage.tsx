import { useState } from "react";
import { ArrowLeft, ArrowRight, Eye, Hand, Volume2, type LucideIcon } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Button from "../components/Button";
import { questions, type LearningStyle } from "../data/Question";
import Header from "../layouts/Header";

const styleIcons: Record<LearningStyle, LucideIcon> = {
    visual: Eye,
    auditory: Volume2,
    kinesthetic: Hand,
};

type QuestionPageProps = {
    answers: (number | null)[];
    onSelectAnswer: (questionIndex: number, optionIndex: number) => void;
};

type LocationState = {
    initialQuestion?: number;
} | null;

export default function QuestionPage({ answers, onSelectAnswer }: QuestionPageProps) {
    const navigate = useNavigate();
    const location = useLocation();
    const state = location.state as LocationState;

    const [currentQuestion, setCurrentQuestion] = useState<number>(() => {
        if (
            typeof state?.initialQuestion === "number" &&
            state.initialQuestion >= 0 &&
            state.initialQuestion < questions.length
        ) {
            return state.initialQuestion;
        }
        return 0;
    });

    const question = questions[currentQuestion];
    const selectedAnswer = answers[currentQuestion];
    const isFirstQuestion = currentQuestion === 0;
    const isLastQuestion = currentQuestion === questions.length - 1;
    const progressPercent = ((currentQuestion + 1) / questions.length) * 100;

    const answerOptions = [
        question.answer_1,
        question.answer_2,
        question.answer_3,
    ];

    const handleSelectAnswer = (optionIndex: number) => {
        onSelectAnswer(currentQuestion, optionIndex);
    };

    const handlePrevious = () => {
            if (!isFirstQuestion) {
                setCurrentQuestion((prev) => prev - 1);
            }
        };

        const handleFinishQuiz = async () => {
        const allAnswered = answers.every(
            (answer) => answer !== null
        );

        if (!allAnswered) {
            await Swal.fire({
                icon: "warning",
                title: "Belum Selesai",
                text: "Silakan jawab semua pertanyaan terlebih dahulu.",
                confirmButtonText: "OK",
                confirmButtonColor: "#524ce2",
            });
            return;
        }

        await Swal.fire({
            icon: "success",
            title: "Kuis Selesai!",
            text: "Selamat! Kamu telah menyelesaikan 8 pertanyaan BelajarPas. Silakan lengkapi nama dan email untuk melihat hasil gaya belajarmu.",
            confirmButtonText: "Lanjutkan",
            confirmButtonColor: "#524ce2",
        });

        navigate("/identity");
    };

    const handleNext = () => {
        if (selectedAnswer === null) return;

        if (isLastQuestion) {
            handleFinishQuiz();
            return;
        }

        setCurrentQuestion((prev) => prev + 1);
    };

    return (
        <div className="page-wrapper">
            <Header />

            <main className="quiz-main">
                <div className="quiz-container">
                    <div className="quiz-progress-block">
                        <div className="quiz-progress-header">
                            <div>
                                <p className="quiz-step-text">
                                    Pertanyaan {currentQuestion + 1} dari {questions.length}
                                </p>
                                <p className="quiz-step-subtext">
                                    Pilih jawaban yang paling menggambarkan dirimu
                                </p>
                            </div>
                            <span className="quiz-progress-percent">
                                {Math.round(progressPercent)}%
                            </span>
                        </div>

                        <div
                            className="quiz-progress-track"
                            role="progressbar"
                            aria-valuenow={Math.round(progressPercent)}
                            aria-valuemin={0}
                            aria-valuemax={100}
                        >
                            <div
                                className="quiz-progress-fill"
                                style={{ width: `${progressPercent}%` }}
                            />
                        </div>
                    </div>

                    <section className="quiz-card" aria-live="polite">
                        <p className="quiz-category">{question.category}</p>
                        <h1 className="quiz-question">{question.question}</h1>

                        <div className="quiz-options" role="radiogroup" aria-label={question.question}>
                            {answerOptions.map((optionText, index) => {
                                const styleKey = question.scores[index];
                                const Icon = styleIcons[styleKey];
                                const isSelected = selectedAnswer === index;

                                return (
                                    <button
                                        key={index}
                                        type="button"
                                        role="radio"
                                        aria-checked={isSelected}
                                        onClick={() => handleSelectAnswer(index)}
                                        className={`quiz-option ${isSelected ? "is-selected" : ""}`}
                                    >
                                        <span className="quiz-option-icon" aria-hidden="true">
                                            <Icon size={18} />
                                        </span>

                                        <span className="quiz-option-text">{optionText}</span>

                                        <span className="quiz-option-radio" aria-hidden="true">
                                            {isSelected && <span className="quiz-option-radio-dot" />}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    <div className="quiz-nav">
                        <Button
                            text="Sebelumnya"
                            variant="white"
                            icon={ArrowLeft}
                            iconPosition="left"
                            onClick={handlePrevious}
                            disabled={isFirstQuestion}
                            className="quiz-nav-prev"
                        />

                        <Button
                            text={isLastQuestion ? "Selesai" : "Lanjut"}
                            variant="primary"
                            icon={ArrowRight}
                            iconPosition="right"
                            onClick={handleNext}
                            disabled={selectedAnswer === null}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}
