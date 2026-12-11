import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Mail, Shield, Sparkles, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import LearningIllustration from "../img/LearningIllustration.png";
import Header from "../layouts/Header";

export type UserIdentity = {
    name: string;
    email: string;
};

type IdentityPageProps = {
    initialIdentity: UserIdentity;
    onSaveIdentity: (identity: UserIdentity) => void;
    onBackToLastQuestion?: () => void;
    onSubmitSuccess?: (identity: UserIdentity) => void;
};

type FormErrors = {
    name?: string;
    email?: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function IdentityPage({
    initialIdentity,
    onSaveIdentity,
    onBackToLastQuestion,
    onSubmitSuccess,
}: IdentityPageProps) {
    const navigate = useNavigate();
    const [name, setName] = useState<string>(initialIdentity.name);
    const [email, setEmail] = useState<string>(initialIdentity.email);
    const [errors, setErrors] = useState<FormErrors>({});

    const validateForm = (): boolean => {
        const nextErrors: FormErrors = {};
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();

        if (!trimmedName) {
            nextErrors.name = "Nama lengkap wajib diisi.";
        }

        if (!trimmedEmail) {
            nextErrors.email = "Email wajib diisi.";
        } else if (!EMAIL_REGEX.test(trimmedEmail)) {
            nextErrors.email = "Format email tidak valid.";
        }

        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!validateForm()) return;

        const identity: UserIdentity = {
            name: name.trim(),
            email: email.trim(),
        };

        onSaveIdentity(identity);

        if (onSubmitSuccess) {
            onSubmitSuccess(identity);
        }
    };

    const handleBack = () => {
        if (onBackToLastQuestion) {
            onBackToLastQuestion();
            return;
        }
        navigate("/quiz", { state: { initialQuestion: 7 } });
    };

    return (
        <div className="page-wrapper">
            <Header />

            <main className="identity-main">
                <div className="container identity-grid">
                    <div className="identity-visual">
                        <img
                            src={LearningIllustration}
                            alt="Ilustrasi siswa belajar dengan tablet"
                            className="identity-illustration"
                        />
                    </div>

                    <div className="identity-card-wrap">
                        <section className="identity-card" aria-labelledby="identity-heading">
                            <div className="identity-card-icon" aria-hidden="true">
                                <Sparkles size={18} />
                            </div>

                            <h1 id="identity-heading" className="identity-title">
                                Satu Langkah Lagi!
                            </h1>
                            <p className="identity-subtitle">
                                Lengkapi data berikut untuk melihat hasil gaya belajarmu.
                            </p>

                            <form className="identity-form" onSubmit={handleSubmit} noValidate>
                                <div className="form-group">
                                    <label htmlFor="identity-name" className="form-label">
                                        Nama Lengkap
                                    </label>
                                    <div
                                        className={`input-wrapper ${
                                            errors.name ? "has-error" : ""
                                        }`}
                                    >
                                        <User size={16} className="input-icon" aria-hidden="true" />
                                        <input
                                            id="identity-name"
                                            type="text"
                                            value={name}
                                            onChange={(e) => {
                                                setName(e.target.value);
                                                if (errors.name) {
                                                    setErrors((prev) => ({ ...prev, name: undefined }));
                                                }
                                            }}
                                            placeholder="Masukkan nama lengkapmu"
                                            className="form-input"
                                            aria-invalid={Boolean(errors.name)}
                                        />
                                    </div>
                                    {errors.name && (
                                        <p className="form-error" role="alert">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label htmlFor="identity-email" className="form-label">
                                        Email
                                    </label>
                                    <div
                                        className={`input-wrapper ${
                                            errors.email ? "has-error" : ""
                                        }`}
                                    >
                                        <Mail size={16} className="input-icon" aria-hidden="true" />
                                        <input
                                            id="identity-email"
                                            type="email"
                                            value={email}
                                            onChange={(e) => {
                                                setEmail(e.target.value);
                                                if (errors.email) {
                                                    setErrors((prev) => ({
                                                        ...prev,
                                                        email: undefined,
                                                    }));
                                                }
                                            }}
                                            placeholder="nama@email.com"
                                            className="form-input"
                                            aria-invalid={Boolean(errors.email)}
                                        />
                                    </div>
                                    {errors.email && (
                                        <p className="form-error" role="alert">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <Button
                                    type="submit"
                                    text="Lihat Hasil Saya"
                                    variant="primary"
                                    icon={ArrowRight}
                                    iconPosition="right"
                                    className="identity-submit-btn"
                                />
                            </form>

                            <div className="identity-privacy">
                                <Shield size={15} className="identity-privacy-icon" aria-hidden="true" />
                                <p className="identity-privacy-text">
                                    Data ini hanya digunakan untuk demonstrasi kuis dan tidak akan
                                    disimpan atau dibagikan.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleBack}
                                className="identity-back-link"
                            >
                                <ArrowLeft size={15} aria-hidden="true" />
                                <span>Kembali ke pertanyaan terakhir</span>
                            </button>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}
