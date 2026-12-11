import { useState } from "react";
import "./App.css";

import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import { questions } from "./data/Question";
import IdentityPage, { type UserIdentity } from "./Pages/IdentityPage";
import LandingPage from "./Pages/LandingPage";
import QuestionPage from "./Pages/QuestionPage";
import ResultPage from "./Pages/ResultPage";

function AppRoutes() {
  const navigate = useNavigate();
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    Array(questions.length).fill(null)
  );
  const [userIdentity, setUserIdentity] = useState<UserIdentity>({
    name: "",
    email: "",
  });

  const handleSelectAnswer = (questionIndex: number, optionIndex: number) => {
    setAnswers((prev) => {
      const updated = [...prev];
      updated[questionIndex] = optionIndex;
      return updated;
    });
  };

  const handleNavigateToResult = (_identity: UserIdentity) => {
    navigate("/result");
  };

  const handleResetQuiz = () => {
    setAnswers(Array(questions.length).fill(null));
    setUserIdentity({ name: "", email: "" });
    navigate("/");
  };

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/quiz"
        element={
          <QuestionPage
            answers={answers}
            onSelectAnswer={handleSelectAnswer}
          />
        }
      />
      <Route
        path="/identity"
        element={
          <IdentityPage
            initialIdentity={userIdentity}
            onSaveIdentity={setUserIdentity}
            onSubmitSuccess={handleNavigateToResult}
          />
        }
      />
      <Route
        path="/result"
        element={
          <ResultPage
            answers={answers}
            userIdentity={userIdentity}
            onResetQuiz={handleResetQuiz}
          />
        }
      />
      <Route path="*" element={<LandingPage />} />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
