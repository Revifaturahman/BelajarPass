import { Eye, Hand, Volume2, type LucideIcon } from "lucide-react";

type LearningStyle = {
    icon: LucideIcon;
    title: string;
    desc: string;
};

const LearningData: LearningStyle[] = [
    {
        icon: Eye,
        title: "Visual",
        desc: "Belajar lewat gambar & warna",
    },
    {
        icon: Volume2,
        title: "Auditory",
        desc: "Belajar lewat suara & diskusi",
    },
    {
        icon: Hand,
        title: "Kinesthetic",
        desc: "Belajar lewat praktik langsung",
    },
];

export default function Footer() {
    return (
        <footer className="learning-section">
            <div className="container learning-inner">
                <div className="learning-header">
                    <p className="learning-label">TIGA GAYA BELAJAR</p>
                    <h2 className="learning-title">Kamu cenderung yang mana?</h2>
                </div>

                <div className="learning-grid">
                    {LearningData.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div key={item.title} className="learning-card">
                                <div className="learning-card-icon" aria-hidden="true">
                                    <Icon size={20} />
                                </div>
                                <div className="learning-card-body">
                                    <h3 className="learning-card-title">{item.title}</h3>
                                    <p className="learning-card-desc">{item.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </footer>
    );
}
