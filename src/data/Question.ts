export type LearningStyle = "visual" | "auditory" | "kinesthetic";

export type Question = {
  category: string;
  question: string;
  answer_1: string;
  answer_2: string;
  answer_3: string;
  scores: LearningStyle[];
};

export const questions: Question[] = [
  {
    category: "MEMAHAMI MATERI BARU",
    question: "Ketika mempelajari materi baru, cara apa yang paling membantu Anda?",
    answer_1: "Melihat gambar, diagram, atau ilustrasi.",
    answer_2: "Mendengarkan penjelasan dari orang lain.",
    answer_3: "Mencoba langsung melalui praktik.",
    scores: ["visual", "auditory", "kinesthetic"],
  },
  {
    category: "MENGINGAT INFORMASI",
    question: "Bagaimana cara Anda paling mudah mengingat informasi?",
    answer_1: "Mengingat bentuk, warna, atau tulisan.",
    answer_2: "Mengingat suara atau penjelasan yang didengar.",
    answer_3: "Mengingat pengalaman saat melakukan sesuatu.",
    scores: ["visual", "auditory", "kinesthetic"],
  },
  {
    category: "PERSIAPAN UJIAN",
    question: "Ketika mempersiapkan ujian, metode belajar apa yang Anda pilih?",
    answer_1: "Membuat rangkuman, mind map, dan catatan berwarna.",
    answer_2: "Membaca materi dengan suara keras atau mendengarkan rekaman.",
    answer_3: "Mengerjakan latihan soal dan simulasi secara langsung.",
    scores: ["visual", "auditory", "kinesthetic"],
  },
  {
    category: "KETERAMPILAN BARU",
    question: "Ketika ingin mempelajari keterampilan baru, apa yang Anda lakukan?",
    answer_1: "Melihat tutorial berupa gambar atau video demonstrasi.",
    answer_2: "Mendengarkan instruksi atau penjelasan terlebih dahulu.",
    answer_3: "Langsung mencoba dan mempraktikkannya sendiri.",
    scores: ["visual", "auditory", "kinesthetic"],
  },
  {
    category: "MENGATASI KESULITAN",
    question: "Apa yang biasanya Anda lakukan ketika kesulitan memahami pelajaran?",
    answer_1: "Mencari diagram, ilustrasi, atau contoh visual.",
    answer_2: "Bertanya kepada orang lain dan mendengarkan penjelasannya.",
    answer_3: "Mencoba mengerjakan atau mempraktikkan contoh tersebut.",
    scores: ["visual", "auditory", "kinesthetic"],
  },
  {
    category: "LINGKUNGAN BELAJAR",
    question: "Lingkungan belajar seperti apa yang paling Anda sukai?",
    answer_1: "Tempat dengan catatan, poster, dan materi visual yang tertata.",
    answer_2: "Tempat yang memungkinkan saya berdiskusi atau mendengarkan penjelasan.",
    answer_3: "Tempat yang memungkinkan saya bergerak dan melakukan aktivitas.",
    scores: ["visual", "auditory", "kinesthetic"],
  },
  {
    category: "MENERIMA PENJELASAN",
    question: "Bagaimana Anda lebih suka menerima penjelasan dari seorang guru?",
    answer_1: "Melalui presentasi, diagram, dan tulisan di papan.",
    answer_2: "Melalui penjelasan lisan dan diskusi.",
    answer_3: "Melalui demonstrasi dan praktik langsung.",
    scores: ["visual", "auditory", "kinesthetic"],
  },
  {
    category: "MEMPRAKTIKKAN MATERI",
    question: "Bagaimana cara Anda paling suka mempraktikkan materi yang sudah dipelajari?",
    answer_1: "Membuat rangkuman visual atau diagram materi.",
    answer_2: "Menjelaskan kembali materi kepada orang lain.",
    answer_3: "Melakukan eksperimen atau latihan secara langsung.",
    scores: ["visual", "auditory", "kinesthetic"],
  },
];
