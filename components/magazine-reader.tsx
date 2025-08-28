"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { fetchArticles } from "@/lib/strapi"

interface Article {
  id: number
  title: string
  subtitle: string
  content: string
  author: string
  date: string
  image?: string
  category: string
}

export default function MagazineReader() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [flipDirection, setFlipDirection] = useState<"next" | "prev" | null>(null)

  useEffect(() => {
    async function loadArticles() {
      try {
        setLoading(true)
        const fetchedArticles = await fetchArticles()
        setArticles(fetchedArticles)
        setError(null)
      } catch (err) {
        setError("Failed to load articles")
        console.error("Error loading articles:", err)
      } finally {
        setLoading(false)
      }
    }

    loadArticles()
  }, [])

  const nextPage = () => {
    if (currentPage < articles.length - 1 && !isAnimating) {
      setIsAnimating(true)
      setFlipDirection("next")
      setTimeout(() => {
        setCurrentPage(currentPage + 1)
        setIsAnimating(false)
        setFlipDirection(null)
      }, 800)
    }
  }

  const prevPage = () => {
    if (currentPage > 0 && !isAnimating) {
      setIsAnimating(true)
      setFlipDirection("prev")
      setTimeout(() => {
        setCurrentPage(currentPage - 1)
        setIsAnimating(false)
        setFlipDirection(null)
      }, 800)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#1a1a1a" }}>
        <div className="text-white text-xl">Loading articles...</div>
      </div>
    )
  }

  if (error || articles.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#1a1a1a" }}>
        <div className="text-white text-xl">
          {error || "No articles found. Please check your Strapi configuration."}
        </div>
      </div>
    )
  }

  const currentArticle = articles[currentPage]
  const nextArticle = articles[currentPage + 1]

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: "#1a1a1a" }}>
      <div className="relative max-w-7xl w-full">
        {/* Navigation Arrows */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-8 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white border border-white/20 backdrop-blur-sm"
          onClick={prevPage}
          disabled={currentPage === 0 || isAnimating}
        >
          <ChevronLeft className="h-8 w-8" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="absolute right-8 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/60 text-white border border-white/20 backdrop-blur-sm"
          onClick={nextPage}
          disabled={currentPage === articles.length - 1 || isAnimating}
        >
          <ChevronRight className="h-8 w-8" />
        </Button>

        {/* Magazine Double Page Spread */}
        <div className="book-container perspective-1000">
          <div
            className={`book-wrapper ${isAnimating ? "flipping" : ""} ${flipDirection === "next" ? "flip-next" : flipDirection === "prev" ? "flip-prev" : ""}`}
          >
            {/* Book Spine and Shadow */}
            <div className="book-spine"></div>

            <div className="magazine-spread-container">
              {/* Left Page */}
              <div className="magazine-page left-page" style={{ backgroundColor: "#ffffff" }}>
                <div className="page-content">
                  {/* Header */}
                  <div className="text-center mb-6 border-b border-gray-200 pb-3">
                    <div className="text-sm font-bold text-gray-800 mb-1 tracking-wider">DIGITAL MAGAZINE</div>
                    <div className="text-xs text-gray-600">
                      Issue #{currentPage + 1} • {currentArticle.date}
                    </div>
                  </div>

                  {/* Left Page Content */}
                  <article className="space-y-4">
                    {/* Category Badge */}
                    <div className="inline-block">
                      <span className="px-3 py-1 text-xs font-bold bg-black text-white rounded-none uppercase tracking-wider">
                        {currentArticle.category}
                      </span>
                    </div>

                    {/* Title */}
                    <div className="space-y-2">
                      <h1 className="text-3xl md:text-4xl font-black text-black leading-tight text-balance">
                        {currentArticle.title}
                      </h1>
                      <h2 className="text-lg md:text-xl text-gray-700 font-light italic text-pretty">
                        {currentArticle.subtitle}
                      </h2>
                    </div>

                    {/* Author and Date */}
                    <div className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                      <span>By {currentArticle.author}</span>
                      <span>•</span>
                      <span>{currentArticle.date}</span>
                    </div>

                    {/* Image */}
                    {currentArticle.image && (
                      <div className="my-6">
                        <img
                          src={currentArticle.image || "/placeholder.svg"}
                          alt={currentArticle.title}
                          className="w-full h-48 md:h-56 object-cover shadow-lg"
                        />
                      </div>
                    )}
                  </article>

                  {/* Footer */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex justify-between items-center text-xs text-gray-500 border-t border-gray-200 pt-3">
                      <span className="font-medium">Page {currentPage * 2 + 1}</span>
                      <span>© 2024 Digital Magazine</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Page */}
              <div className="magazine-page right-page" style={{ backgroundColor: "#ffffff" }}>
                <div className="page-content">
                  {/* Header */}
                  <div className="text-center mb-6 border-b border-gray-200 pb-3">
                    <div className="text-sm font-bold text-gray-800 mb-1 tracking-wider">DIGITAL MAGAZINE</div>
                    <div className="text-xs text-gray-600">
                      Issue #{currentPage + 1} • {currentArticle.date}
                    </div>
                  </div>

                  {/* Right Page Content */}
                  <article className="space-y-4">
                    {/* Content */}
                    <div className="prose prose-lg max-w-none">
                      <p className="text-black leading-relaxed text-pretty text-base font-light first-letter:text-5xl first-letter:font-black first-letter:float-left first-letter:mr-2 first-letter:mt-1">
                        {currentArticle.content}
                      </p>
                    </div>

                    {/* Next Article Preview */}
                    {nextArticle && (
                      <div className="mt-8 p-4 bg-gray-50 border-l-4 border-black">
                        <div className="text-xs text-gray-600 uppercase tracking-wider mb-2">Next Article</div>
                        <h3 className="text-lg font-bold text-black mb-1">{nextArticle.title}</h3>
                        <p className="text-sm text-gray-700 italic">{nextArticle.subtitle}</p>
                        <div className="text-xs text-gray-500 mt-2">By {nextArticle.author}</div>
                      </div>
                    )}
                  </article>

                  {/* Footer */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex justify-between items-center text-xs text-gray-500 border-t border-gray-200 pt-3">
                      <span>© 2024 Digital Magazine</span>
                      <span className="font-medium">Page {currentPage * 2 + 2}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page Indicator */}
        <div className="flex justify-center mt-8 gap-3">
          {articles.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all border-2 ${
                index === currentPage
                  ? "bg-white border-white scale-125"
                  : "bg-transparent border-white/50 hover:border-white hover:bg-white/20"
              }`}
              onClick={() => {
                if (!isAnimating && index !== currentPage) {
                  setIsAnimating(true)
                  setFlipDirection(index > currentPage ? "next" : "prev")
                  setTimeout(() => {
                    setCurrentPage(index)
                    setIsAnimating(false)
                    setFlipDirection(null)
                  }, 800)
                }
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        
        .book-container {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        .book-wrapper {
          position: relative;
          transform-style: preserve-3d;
          /* Smoother transition with better easing */
          transition: transform 0.8s cubic-bezier(0.23, 1, 0.32, 1);
        }
        
        .book-spine {
          position: absolute;
          left: 50%;
          top: 0;
          width: 16px;
          height: 100%;
          background: linear-gradient(to right, #2a2a2a, #404040, #2a2a2a);
          border-radius: 4px;
          box-shadow: 0 0 12px rgba(0,0,0,0.4);
          z-index: 15;
          transform: translateX(-50%);
        }
        
        .magazine-spread-container {
          position: relative;
          display: flex;
          transform-style: preserve-3d;
        }
        
        .magazine-page {
          width: 500px;
          max-width: 45vw;
          aspect-ratio: 3/4;
          position: relative;
          box-shadow: 
            0 0 0 1px rgba(0,0,0,0.1),
            8px 8px 24px rgba(0,0,0,0.3),
            4px 4px 12px rgba(0,0,0,0.2);
          overflow: hidden;
        }
        
        .left-page {
          border-radius: 8px 0 0 8px;
          z-index: 10;
        }
        
        .right-page {
          border-radius: 0 8px 8px 0;
          z-index: 10;
        }
        
        .page-content {
          padding: 2.5rem;
          height: 100%;
          position: relative;
          background: linear-gradient(135deg, #ffffff 0%, #fafafa 100%);
        }
        
        .flipping .magazine-spread-container {
          animation: spreadFlip 0.8s ease-in-out forwards;
        }
        
        .flip-next .magazine-spread-container {
          transform-origin: center center;
          animation: spreadFlipNext 0.8s ease-in-out forwards;
        }
        
        .flip-prev .magazine-spread-container {
          transform-origin: center center;
          animation: spreadFlipPrev 0.8s ease-in-out forwards;
        }
        
        @keyframes spreadFlipNext {
          0% { transform: rotateY(0deg) scale(1); }
          /* More subtle rotation and scaling for smoother effect */
          50% { transform: rotateY(-8deg) scale(0.98); }
          100% { transform: rotateY(0deg) scale(1); }
        }
        
        @keyframes spreadFlipPrev {
          0% { transform: rotateY(0deg) scale(1); }
          /* More subtle rotation and scaling for smoother effect */
          50% { transform: rotateY(8deg) scale(0.98); }
          100% { transform: rotateY(0deg) scale(1); }
        }
        
        @media (max-width: 768px) {
          .magazine-page {
            width: 45vw;
            max-width: none;
          }
          
          .page-content {
            padding: 1.5rem;
          }
          
          .book-spine {
            width: 8px;
          }
        }
        
        @media (max-width: 640px) {
          .magazine-spread-container {
            flex-direction: column;
          }
          
          .magazine-page {
            width: 90vw;
            max-width: 90vw;
          }
          
          .left-page {
            border-radius: 8px 8px 0 0;
            margin-bottom: -1px;
          }
          
          .right-page {
            border-radius: 0 0 8px 8px;
          }
          
          .book-spine {
            top: 50%;
            left: 0;
            right: 0;
            width: 100%;
            height: 8px;
            transform: translateY(-50%);
          }
        }
      `}</style>
    </div>
  )
}
