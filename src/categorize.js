// カテゴリ定義
export const CATEGORIES = {
    politics: { name: 'Politics', color: '#AB9363' },
    business: { name: 'Business', color: '#6B8E5C' },
    society: { name: 'Society', color: '#B85C5C' },
    culture: { name: 'Culture', color: '#8B6BAA' },
    science: { name: 'Science', color: '#5C8BAA' },
    other: { name: 'Other', color: '#6B5938' },
  }
  
  // キーワードベースの分類ルール
  const KEYWORDS = {
    politics: [
      'election', 'president', 'government', 'minister', 'parliament',
      'congress', 'senator', 'war', 'diplomatic', 'embassy', 'treaty',
      'sanction', 'vote', 'policy', 'biden', 'trump', 'putin', 'xi jinping',
      'military', 'army', 'navy', 'protest', 'rally', 'democracy'
    ],
    business: [
      'stock', 'market', 'economy', 'business', 'company', 'finance',
      'investor', 'bank', 'trade', 'gdp', 'inflation', 'currency',
      'startup', 'ipo', 'revenue', 'profit', 'earnings', 'wall street',
      'tesla', 'apple', 'amazon', 'google', 'microsoft', 'meta',
      'cryptocurrency', 'bitcoin', 'ceo'
    ],
    society: [
      'crime', 'accident', 'disaster', 'fire', 'killed', 'death',
      'injured', 'arrest', 'police', 'court', 'trial', 'murder',
      'attack', 'shooting', 'flood', 'earthquake', 'hurricane',
      'storm', 'tornado', 'victim'
    ],
    culture: [
      'music', 'art', 'movie', 'film', 'sport', 'game', 'festival',
      'concert', 'album', 'actor', 'singer', 'band', 'culture',
      'fashion', 'celebrity', 'football', 'basketball', 'baseball',
      'soccer', 'olympic', 'tournament', 'championship'
    ],
    science: [
      'tech', 'technology', 'AI', 'artificial intelligence', 'science',
      'research', 'study', 'discover', 'space', 'NASA', 'satellite',
      'climate', 'innovation', 'breakthrough', 'medical',
      'medicine', 'vaccine', 'health', 'doctor', 'patient'
    ],
  }
  
  // 記事のタイトルからカテゴリを判定
  export function categorizeArticle(title) {
    if (!title) return 'other'
  
    const lowerTitle = title.toLowerCase()
  
    const scores = {}
    for (const [category, keywords] of Object.entries(KEYWORDS)) {
      scores[category] = 0
      for (const keyword of keywords) {
        if (lowerTitle.includes(keyword.toLowerCase())) {
          scores[category]++
        }
      }
    }
  
    let maxCategory = 'other'
    let maxScore = 0
    for (const [category, score] of Object.entries(scores)) {
      if (score > maxScore) {
        maxScore = score
        maxCategory = category
      }
    }
  
    return maxCategory
  }
  
  // カテゴリから色を取得
  export function getCategoryColor(category) {
    return CATEGORIES[category]?.color || CATEGORIES.other.color
  }