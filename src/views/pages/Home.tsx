import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/home/Hero";
import FeatureSection from "../components/home/Feature-Section";
import Footer from "../components/home/Footer";
import ChatbotWidget from "../components/Chatbot-Widget";
import About from "../components/home/About";
import TeamSection from "../components/home/Team-Section";
import ArticleSection from "../components/home/Article-Section";
import FeedbackSection from "../components/home/Feedback-Section";

const Home: React.FC = () => {
  return (
    <>
      <Navbar />
      <ChatbotWidget />
      <main className="bg-white w-full overflow-x-hidden">
        <Hero />
        <FeatureSection />
        <About />
        <TeamSection />
        <ArticleSection />
        <FeedbackSection />
      </main>
      <Footer />
    </>
  );
};

export default Home;
