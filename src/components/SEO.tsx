import React, { useEffect } from 'react'

interface SEOProps {
  title: string
  description?: string
  keywords?: string
}

export const SEO: React.FC<SEOProps> = ({ 
  title, 
  description = "Premium mobile golf simulator hire for weddings, birthdays, bachelor parties, corporate events, and community celebrations. Real Golf. Real Fun. Anywhere.",
  keywords = "mobile golf simulator, golf booking, golf simulator hire, event hire, luxury golf simulator, broken tees, golf party, wedding entertainment"
}) => {
  useEffect(() => {
    document.title = `${title} | Broken Tees Mobile Fun`
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]')
    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.setAttribute('name', 'description')
      document.head.appendChild(metaDescription)
    }
    metaDescription.setAttribute('content', description)

    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]')
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta')
      metaKeywords.setAttribute('name', 'keywords')
      document.head.appendChild(metaKeywords)
    }
    metaKeywords.setAttribute('content', keywords)
  }, [title, description, keywords])

  return null
}

export default SEO
