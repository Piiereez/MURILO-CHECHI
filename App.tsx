import { useState } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { AllArticlesPage } from "./components/AllArticlesPage";
import { ServicesSection } from "./components/ServicesSection";
import { ArticlesSection } from "./components/ArticlesSection";
import { AboutSection } from "./components/AboutSection";
import { Footer } from "./components/Footer";
import { ArticlePage } from "./components/ArticlePage";

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'article' | 'allArticles'>('home');
  const [currentArticleId, setCurrentArticleId] = useState<number | null>(null);
  const [previousPage, setPreviousPage] = useState<'home' | 'allArticles'>('home');

  const handleReadArticle = (articleId: number) => {
    // Validação de segurança
    if (typeof articleId !== 'number' || articleId < 1 || articleId > 6) {
      console.warn('Invalid article ID:', articleId);
      return;
    }
    
    setPreviousPage(currentPage as 'home' | 'allArticles');
    setCurrentArticleId(articleId);
    setCurrentPage('article');
    window.scrollTo(0, 0);
  };

  const handleViewAllArticles = () => {
    setCurrentPage('allArticles');
    setCurrentArticleId(null);
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setCurrentArticleId(null);
    window.scrollTo(0, 0);
  };

  const handleNavigateToSection = (sectionId: string) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setCurrentArticleId(null);
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleBackFromArticle = () => {
    setCurrentPage(previousPage);
    setCurrentArticleId(null);
    window.scrollTo(0, 0);
  };

  // Página de artigo com verificação de segurança
  if (currentPage === 'article' && currentArticleId !== null) {
    return (
      <div className="min-h-screen">
        <Header 
          onHomeClick={handleBackToHome} 
          onArticlesClick={handleViewAllArticles} 
          onLogoClick={handleBackToHome} 
          onNavigateToSection={handleNavigateToSection} 
        />
        <ArticlePage 
          articleId={currentArticleId} 
          onBack={handleBackFromArticle}
        />
        <Footer />
      </div>
    );
  }

  // Página de todos os artigos
  if (currentPage === 'allArticles') {
    return (
      <div className="min-h-screen">
        <Header 
          onHomeClick={handleBackToHome} 
          onArticlesClick={handleViewAllArticles} 
          onLogoClick={handleBackToHome} 
          onNavigateToSection={handleNavigateToSection} 
        />
        <AllArticlesPage 
          onBack={handleBackToHome}
          onReadArticle={handleReadArticle}
        />
        <Footer />
      </div>
    );
  }

  // Página inicial
  return (
    <div className="min-h-screen">
      <Header 
        onHomeClick={handleBackToHome} 
        onArticlesClick={handleViewAllArticles} 
        onLogoClick={handleBackToHome} 
        onNavigateToSection={handleNavigateToSection} 
      />
      <HeroSection />
      <ServicesSection />
      <ArticlesSection 
        onReadArticle={handleReadArticle} 
        onViewAllArticles={handleViewAllArticles}
      />
      <AboutSection />
      <Footer />
    </div>
  );
}