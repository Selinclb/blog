interface StrapiArticle {
  id: number
  attributes: {
    title: string
    subtitle: string
    content: string
    author: string
    publishedAt: string
    category: string
    image?: {
      data?: {
        attributes: {
          url: string
          alternativeText?: string
        }
      }
    }
  }
}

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

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_STRAPI_TOKEN

// Transform Strapi article to our Article interface
function transformStrapiArticle(strapiArticle: StrapiArticle): Article {
  const { attributes } = strapiArticle
  return {
    id: strapiArticle.id,
    title: attributes.title,
    subtitle: attributes.subtitle,
    content: attributes.content,
    author: attributes.author,
    date: new Date(attributes.publishedAt).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    }),
    category: attributes.category,
    image: attributes.image?.data?.attributes.url ? `${STRAPI_URL}${attributes.image.data.attributes.url}` : undefined,
  }
}

// Fetch articles from Strapi
export async function fetchArticles(): Promise<Article[]> {
  try {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    }

    if (STRAPI_TOKEN) {
      headers.Authorization = `Bearer ${STRAPI_TOKEN}`
    }

    const response = await fetch(`${STRAPI_URL}/api/articles?populate=image&sort=publishedAt:desc`, {
      headers,
      next: { revalidate: 60 }, // Revalidate every minute
    })

    if (!response.ok) {
      throw new Error(`Failed to fetch articles: ${response.status}`)
    }

    const data = await response.json()
    return data.data.map(transformStrapiArticle)
  } catch (error) {
    console.error("Error fetching articles from Strapi:", error)
    // Return fallback data if Strapi is not available
    return getFallbackArticles()
  }
}

// Fallback articles for development/offline mode
function getFallbackArticles(): Article[] {
  return [
    {
      id: 1,
      title: "Modern Web Development",
      subtitle: "The Future of Digital Experiences",
      content:
        "Web development has evolved dramatically over the past decade. From simple static pages to complex, interactive applications, the landscape continues to shift with new technologies and methodologies. React, Next.js, and modern CSS frameworks have revolutionized how we build user interfaces. The emphasis on performance, accessibility, and user experience has never been greater. Developers now have access to powerful tools that enable rapid prototyping and deployment, making it easier than ever to bring ideas to life.",
      author: "Sarah Johnson",
      date: "December 2024",
      category: "Technology",
      image: "/modern-web-development.png",
    },
    {
      id: 2,
      title: "Design Systems Revolution",
      subtitle: "Building Consistent User Experiences",
      content:
        "Design systems have become the backbone of modern product development. They provide a unified language between designers and developers, ensuring consistency across all touchpoints. Companies like Airbnb, Shopify, and Google have pioneered comprehensive design systems that scale across hundreds of products. The key to a successful design system lies in its flexibility and maintainability. It should evolve with the product while maintaining core principles and visual identity.",
      author: "Michael Chen",
      date: "December 2024",
      category: "Design",
      image: "/design-system-components-ui.png",
    },
    {
      id: 3,
      title: "AI in Creative Industries",
      subtitle: "Transforming How We Create",
      content:
        "Artificial Intelligence is reshaping creative industries in unprecedented ways. From generating artwork to composing music, AI tools are becoming indispensable for creators. However, the relationship between human creativity and AI assistance remains complex. The most successful implementations combine human intuition with AI capabilities, creating hybrid workflows that enhance rather than replace human creativity. The future lies in understanding how to leverage these tools while maintaining authentic creative expression.",
      author: "Emma Rodriguez",
      date: "December 2024",
      category: "Innovation",
      image: "/ai-artificial-intelligence-creative-art.png",
    },
    {
      id: 4,
      title: "Sustainable Technology",
      subtitle: "Building for Tomorrow",
      content:
        "The tech industry is increasingly focused on sustainability and environmental responsibility. Green computing, energy-efficient algorithms, and sustainable hardware design are becoming priorities. Companies are investing in renewable energy for data centers and developing software that minimizes resource consumption. The challenge lies in balancing performance with environmental impact, creating solutions that are both powerful and responsible.",
      author: "David Park",
      date: "December 2024",
      category: "Environment",
      image: "/sustainable-technology-green-computing.png",
    },
  ]
}
