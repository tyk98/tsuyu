import { useRef, useEffect, useState, useMemo } from 'react'
import Globe from 'react-globe.gl'
import { getCountryCoordinates } from './countryCoordinates'
import { categorizeArticle, getCategoryColor } from './categorize'

const testPins = [
  {
    id: 1,
    lat: 35.6762,
    lng: 139.6503,
    city: 'Tokyo',
    color: '#AB9363',
    title: '東京のテストニュース'
  },
  {
    id: 2,
    lat: 40.7128,
    lng: -74.0060,
    city: 'New York',
    color: '#6B8E5C',
    title: 'New York Business News'
  },
  {
    id: 3,
    lat: 51.5074,
    lng: -0.1278,
    city: 'London',
    color: '#5C8BAA',
    title: 'London Science News'
  }
]

function App() {
  const globeRef = useRef()

  const [phase, setPhase] = useState('logo')
  const [progress, setProgress] = useState(0)
  const [shootingStars, setShootingStars] = useState([])
  const [newsData, setNewsData] = useState([])
  const [hoveredPin, setHoveredPin] = useState(null)

  // フェーズ管理：ロゴ → ロード画面
  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase('loading')
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  // プログレスバーの進行
  useEffect(() => {
    if (phase !== 'loading') return

    let current = 0
    const duration = 5000
    const interval = 50
    const increment = (100 / duration) * interval

    const progressTimer = setInterval(() => {
      current += increment
      if (current >= 100) {
        current = 100
        setProgress(100)
        clearInterval(progressTimer)

        setTimeout(() => {
          setPhase('arrival')

          if (globeRef.current) {
            globeRef.current.pointOfView({
              lat: 35.6762,
              lng: 139.6503,
              altitude: 4.0
            }, 0)
          }

          setTimeout(() => {
            if (globeRef.current) {
              globeRef.current.pointOfView({
                lat: 35.6762,
                lng: 139.6503,
                altitude: 2.5
              }, 2000)
            }

            setTimeout(() => {
              setPhase('ready')

              if (globeRef.current) {
                const controls = globeRef.current.controls()
                controls.autoRotate = true
                controls.autoRotateSpeed = 0.3
              }
            }, 2000)
          }, 500)
        }, 500)
      } else {
        setProgress(current)
      }
    }, interval)

    return () => clearInterval(progressTimer)
  }, [phase])

  // 流れ星の管理
  useEffect(() => {
    if (phase !== 'ready') return

    const checkForShootingStar = setInterval(() => {
      if (Math.random() < 0.3) {
        const newStar = {
          id: Date.now() + Math.random(),
          startTop: Math.random() * 50,
          startLeft: Math.random() * 70 + 10,
          angle: 30 + Math.random() * 30,
          distance: 200 + Math.random() * 150
        }
        setShootingStars(prev => [...prev, newStar])

        setTimeout(() => {
          setShootingStars(prev => prev.filter(s => s.id !== newStar.id))
        }, 2000)
      }
    }, 8000)

    return () => clearInterval(checkForShootingStar)
  }, [phase])

  // GDELTからニュースデータを取得
  useEffect(() => {
    if (phase !== 'ready') return

    const fetchNews = async () => {
      try {
        const params = new URLSearchParams({
          query: 'sourcelang:eng',
          mode: 'ArtList',
          format: 'json',
          maxrecords: '100',
          timespan: '24h',
          sort: 'hybridrel'
        })

        const response = await fetch(`/api/gdelt?${params}`)
        const data = await response.json()

        console.log('=== GDELT データ ===')
        console.log('取得した記事数:', data.articles?.length || 0)

        setNewsData(data.articles || [])
      } catch (error) {
        console.error('GDELTからのデータ取得に失敗:', error)
      }
    }

    fetchNews()
  }, [phase])

  // ピンのホバー状態に応じて自動回転を制御
  useEffect(() => {
    if (!globeRef.current) return
    if (phase !== 'ready') return

    const controls = globeRef.current.controls()
    if (hoveredPin) {
      // ピンにホバー中は自動回転を停止
      controls.autoRotate = false
    } else {
      // ホバーが外れたら自動回転を再開
      controls.autoRotate = true
      controls.autoRotateSpeed = 0.3
    }
  }, [hoveredPin, phase])

  // GDELTのデータをピン用に変換
  const newsPins = useMemo(() => {
    if (!newsData || newsData.length === 0) return []

    const pins = []
    const countryGroups = {}

    newsData.forEach((article, index) => {
      const country = article.sourcecountry
      const coords = getCountryCoordinates(country)

      if (!coords) return

      if (!countryGroups[country]) {
        countryGroups[country] = 0
      }
      countryGroups[country]++

      const offset = countryGroups[country] - 1
      const angleOffset = (offset * 37) % 360
      const radiusOffset = Math.min(offset * 0.5, 3)

      const lat = coords.lat + Math.cos(angleOffset * Math.PI / 180) * radiusOffset
      const lng = coords.lng + Math.sin(angleOffset * Math.PI / 180) * radiusOffset

      // カテゴリ分類
      const category = categorizeArticle(article.title)
      const color = getCategoryColor(category)

      pins.push({
        id: `${country}-${index}`,
        lat,
        lng,
        city: country,
        title: article.title,
        url: article.url,
        domain: article.domain,
        seendate: article.seendate,
        category,
        color
      })
    })

    // カテゴリ別の件数をコンソールに表示
    const categoryCount = {}
    pins.forEach(p => {
      categoryCount[p.category] = (categoryCount[p.category] || 0) + 1
    })
    console.log('生成されたピン数:', pins.length)
    console.log('カテゴリ別:', categoryCount)

    return pins
  }, [newsData])

  const displayPins = newsPins.length > 0 ? newsPins : testPins

  const stars = Array.from({ length: 150 }, (_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 2 + 0.3,
    opacity: Math.random() * 0.8 + 0.2,
    delay: Math.random() * 5
  }))

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      margin: 0,
      padding: 0,
      backgroundColor: '#1D1D1B',
      overflow: 'hidden',
      position: 'relative',
      fontFamily: 'Georgia, serif'
    }}>

      {/* フェーズ1: ロゴ表示 */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1D1D1B',
        opacity: phase === 'logo' ? 1 : 0,
        pointerEvents: phase === 'logo' ? 'auto' : 'none',
        transition: 'opacity 1s ease-out',
      }}>
        <div style={{
          color: '#E8DCC4',
          fontFamily: 'Georgia, serif',
          fontWeight: 300,
          fontSize: '64px',
          letterSpacing: '-0.02em',
          animation: phase === 'logo' ? 'logoFade 1.8s ease-out' : 'none'
        }}>
          tsuyu
        </div>
      </div>

      {/* フェーズ2: ロード画面 */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 90,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#1D1D1B',
        opacity: phase === 'loading' ? 1 : 0,
        pointerEvents: phase === 'loading' ? 'auto' : 'none',
        transition: 'opacity 0.5s ease-out'
      }}>
        <div style={{
          color: '#E8DCC4',
          fontFamily: 'Georgia, serif',
          fontWeight: 300,
          fontSize: '32px',
          letterSpacing: '-0.01em',
          marginBottom: '60px'
        }}>
          tsuyu
        </div>

        <div style={{
          position: 'relative',
          width: '480px',
          maxWidth: '80vw'
        }}>
          <div style={{
            width: '100%',
            height: '1px',
            backgroundColor: 'rgba(171, 147, 99, 0.2)',
            position: 'relative'
          }}>
            <div style={{
              width: `${progress}%`,
              height: '100%',
              backgroundColor: '#AB9363',
              transition: 'width 0.05s linear',
              boxShadow: '0 0 8px rgba(171, 147, 99, 0.6)'
            }} />
          </div>

          <div style={{
            position: 'absolute',
            top: '-18px',
            left: `${progress}%`,
            fontSize: '24px',
            transition: 'left 0.05s linear',
            filter: 'drop-shadow(0 0 8px rgba(171, 147, 99, 0.4))',
            animation: 'rocketWobble 0.6s ease-in-out infinite'
          }}>
            🚀
          </div>
        </div>

        <div style={{
          color: '#6B5938',
          fontFamily: 'monospace',
          fontSize: '12px',
          letterSpacing: '0.2em',
          marginTop: '32px',
          opacity: 0.8
        }}>
          {String(Math.floor(progress)).padStart(3, '0')}%
        </div>

        <div style={{
          color: '#6B5938',
          fontFamily: 'Georgia, serif',
          fontStyle: 'italic',
          fontSize: '13px',
          letterSpacing: '0.05em',
          marginTop: '16px',
          opacity: 0.6
        }}>
          {progress < 30 && 'preparing for takeoff...'}
          {progress >= 30 && progress < 70 && 'entering the atmosphere...'}
          {progress >= 70 && progress < 100 && 'arriving at orbit...'}
          {progress >= 100 && 'welcome.'}
        </div>
      </div>

      {/* 星空背景 */}
      <div style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 1,
        opacity: phase === 'arrival' || phase === 'ready' ? 1 : 0,
        transition: 'opacity 1.5s ease-out'
      }}>
        {stars.map(star => (
          <div
            key={star.id}
            style={{
              position: 'absolute',
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              backgroundColor: '#AB9363',
              borderRadius: '50%',
              opacity: star.opacity,
              animation: `twinkle 4s ease-in-out ${star.delay}s infinite`
            }}
          />
        ))}

        {shootingStars.map(star => (
          <div
            key={star.id}
            style={{
              position: 'absolute',
              top: `${star.startTop}%`,
              left: `${star.startLeft}%`,
              width: '80px',
              height: '1.5px',
              background: 'linear-gradient(90deg, transparent 0%, rgba(215, 184, 122, 0.8) 60%, #FFFFFF 100%)',
              transform: `rotate(${star.angle}deg)`,
              transformOrigin: 'left center',
              animation: 'shootingStar 1.5s ease-out forwards',
              filter: 'drop-shadow(0 0 6px rgba(215, 184, 122, 0.9))',
              borderRadius: '50%'
            }}
          />
        ))}
      </div>

      {/* 地球儀 */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        opacity: phase === 'arrival' || phase === 'ready' ? 1 : 0,
        transition: 'opacity 1.5s ease-out'
      }}>
        <Globe
          ref={globeRef}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
          backgroundColor="rgba(0,0,0,0)"
          showAtmosphere={true}
          atmosphereColor="#AB9363"
          atmosphereAltitude={0.15}

          pointsData={phase === 'ready' ? displayPins : []}
          pointLat={d => d.lat}
          pointLng={d => d.lng}
          pointColor={d => d.color}
          pointAltitude={0.02}
          pointRadius={0.3}
          pointLabel={d => `
            <div style="
              background: rgba(29, 29, 27, 0.95);
              color: #E8DCC4;
              padding: 10px 14px;
              border-radius: 4px;
              border: 1px solid ${d.color};
              font-family: Georgia, serif;
              font-size: 13px;
              max-width: 320px;
            ">
              <div style="color: ${d.color}; font-size: 10px; letter-spacing: 0.15em; margin-bottom: 6px;">
                ${(d.category || 'other').toUpperCase()} · ${(d.city || '').toUpperCase()}
              </div>
              <div style="line-height: 1.4;">${d.title || ''}</div>
              ${d.domain ? `<div style="color: #6B5938; font-size: 10px; margin-top: 6px; letter-spacing: 0.1em;">${d.domain}</div>` : ''}
            </div>
          `}
          onPointHover={pin => setHoveredPin(pin)}
          onPointClick={d => {
            if (d.url) {
              window.open(d.url, '_blank')
            }
          }}
        />
      </div>

      {/* UI要素 */}
      <div style={{
        opacity: phase === 'ready' ? 1 : 0,
        transition: 'opacity 1s ease-out 0.5s',
        pointerEvents: phase === 'ready' ? 'auto' : 'none'
      }}>
        <div style={{
          position: 'absolute',
          top: '24px',
          left: '28px',
          zIndex: 10,
          color: '#E8DCC4',
          fontFamily: 'Georgia, serif',
          fontSize: '24px',
          fontWeight: 300,
          letterSpacing: '-0.01em'
        }}>
          tsuyu
        </div>

        <div style={{
          position: 'absolute',
          top: '28px',
          right: '28px',
          zIndex: 10,
          color: '#6B5938',
          fontFamily: 'monospace',
          fontSize: '10px',
          letterSpacing: '0.15em',
          textAlign: 'right',
          opacity: 0.7
        }}>
          TSUYU.EARTH<br/>v.0.1
        </div>

        <div style={{
          position: 'absolute',
          bottom: '24px',
          left: '28px',
          zIndex: 10,
          color: '#6B5938',
          fontFamily: 'monospace',
          fontSize: '10px',
          letterSpacing: '0.15em',
          opacity: 0.7
        }}>
          — ASAKUSA · TOKYO —<br/>
          35.6762°N, 139.6503°E
        </div>

        {/* カテゴリ凡例（左下、座標の上） */}
        <div style={{
          position: 'absolute',
          bottom: '80px',
          left: '28px',
          zIndex: 10,
          fontFamily: 'monospace',
          fontSize: '10px',
          letterSpacing: '0.15em',
          opacity: 0.7,
          display: 'flex',
          flexDirection: 'column',
          gap: '4px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#AB9363' }} />
            <span style={{ color: '#AB9363' }}>POLITICS</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6B8E5C' }} />
            <span style={{ color: '#6B8E5C' }}>BUSINESS</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#B85C5C' }} />
            <span style={{ color: '#B85C5C' }}>SOCIETY</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#8B6BAA' }} />
            <span style={{ color: '#8B6BAA' }}>CULTURE</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#5C8BAA' }} />
            <span style={{ color: '#5C8BAA' }}>SCIENCE</span>
          </div>
        </div>

        <div style={{
          position: 'absolute',
          bottom: '24px',
          right: '28px',
          zIndex: 10,
          color: '#6B5938',
          fontFamily: 'monospace',
          fontSize: '10px',
          letterSpacing: '0.15em',
          textAlign: 'right',
          opacity: 0.7
        }}>
          {displayPins.length} SIGNALS<br/>
          {hoveredPin ? 'PAUSED' : 'LIVE'}
        </div>
      </div>

      {/* アニメーション定義 */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.9; }
        }

        @keyframes logoFade {
          0%   { opacity: 0; }
          100% { opacity: 1; }
        }

        @keyframes rocketWobble {
          0%   { transform: translate(-50%, 0) rotate(45deg); }
          25%  { transform: translate(-50%, -4px) rotate(48deg); }
          50%  { transform: translate(-50%, 0) rotate(45deg); }
          75%  { transform: translate(-50%, 3px) rotate(42deg); }
          100% { transform: translate(-50%, 0) rotate(45deg); }
        }

        @keyframes shootingStar {
          0% {
            opacity: 0;
            margin-left: 0;
            margin-top: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            margin-left: 250px;
            margin-top: 150px;
          }
        }
      `}</style>
    </div>
  )
}

export default App