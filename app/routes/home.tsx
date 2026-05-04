import type { Route } from "./+types/home";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import { resumes } from "./constants";
import ResumeCard from "./components/ResumeCard";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "ResumeIQ" },
    { name: "description", content: "smart feedback for your deam job" },
  ];
}

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover">
      <Navbar />
      {isClient && window.puter?.ai?.chat?.()}

      <section className="main-section">
        <div className="page-heading py-16">
          <h1> Track Your Application & Resume Ratings</h1>
          <h2>Review your submission and check AI-powered feedback</h2>
        </div>

        {resumes.length > 0 && (
          <div className="resumes-section">
            {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
