// 国名 → 緯度経度の対応表
// GDELTの sourcecountry フィールドの値に合わせている
export const countryCoordinates = {
    // 北米
    'United States': { lat: 39.8283, lng: -98.5795 },
    'Canada': { lat: 56.1304, lng: -106.3468 },
    'Mexico': { lat: 23.6345, lng: -102.5528 },
  
    // 南米
    'Brazil': { lat: -14.2350, lng: -51.9253 },
    'Argentina': { lat: -38.4161, lng: -63.6167 },
    'Chile': { lat: -35.6751, lng: -71.5430 },
    'Colombia': { lat: 4.5709, lng: -74.2973 },
    'Peru': { lat: -9.1900, lng: -75.0152 },
    'Venezuela': { lat: 6.4238, lng: -66.5897 },
  
    // ヨーロッパ
    'United Kingdom': { lat: 55.3781, lng: -3.4360 },
    'Germany': { lat: 51.1657, lng: 10.4515 },
    'France': { lat: 46.2276, lng: 2.2137 },
    'Italy': { lat: 41.8719, lng: 12.5674 },
    'Spain': { lat: 40.4637, lng: -3.7492 },
    'Netherlands': { lat: 52.1326, lng: 5.2913 },
    'Belgium': { lat: 50.5039, lng: 4.4699 },
    'Switzerland': { lat: 46.8182, lng: 8.2275 },
    'Sweden': { lat: 60.1282, lng: 18.6435 },
    'Norway': { lat: 60.4720, lng: 8.4689 },
    'Denmark': { lat: 56.2639, lng: 9.5018 },
    'Finland': { lat: 61.9241, lng: 25.7482 },
    'Poland': { lat: 51.9194, lng: 19.1451 },
    'Russia': { lat: 61.5240, lng: 105.3188 },
    'Ukraine': { lat: 48.3794, lng: 31.1656 },
    'Greece': { lat: 39.0742, lng: 21.8243 },
    'Portugal': { lat: 39.3999, lng: -8.2245 },
    'Ireland': { lat: 53.4129, lng: -8.2439 },
    'Austria': { lat: 47.5162, lng: 14.5501 },
    'Czech Republic': { lat: 49.8175, lng: 15.4730 },
    'Romania': { lat: 45.9432, lng: 24.9668 },
    'Turkey': { lat: 38.9637, lng: 35.2433 },
  
    // アジア
    'Japan': { lat: 36.2048, lng: 138.2529 },
    'China': { lat: 35.8617, lng: 104.1954 },
    'South Korea': { lat: 35.9078, lng: 127.7669 },
    'India': { lat: 20.5937, lng: 78.9629 },
    'Indonesia': { lat: -0.7893, lng: 113.9213 },
    'Thailand': { lat: 15.8700, lng: 100.9925 },
    'Vietnam': { lat: 14.0583, lng: 108.2772 },
    'Philippines': { lat: 12.8797, lng: 121.7740 },
    'Malaysia': { lat: 4.2105, lng: 101.9758 },
    'Singapore': { lat: 1.3521, lng: 103.8198 },
    'Taiwan': { lat: 23.6978, lng: 120.9605 },
    'Hong Kong': { lat: 22.3193, lng: 114.1694 },
    'Pakistan': { lat: 30.3753, lng: 69.3451 },
    'Bangladesh': { lat: 23.6850, lng: 90.3563 },
    'Sri Lanka': { lat: 7.8731, lng: 80.7718 },
    'Myanmar': { lat: 21.9162, lng: 95.9560 },
    'Cambodia': { lat: 12.5657, lng: 104.9910 },
    'Nepal': { lat: 28.3949, lng: 84.1240 },
    'Kazakhstan': { lat: 48.0196, lng: 66.9237 },
  
    // 中東
    'Israel': { lat: 31.0461, lng: 34.8516 },
    'Saudi Arabia': { lat: 23.8859, lng: 45.0792 },
    'United Arab Emirates': { lat: 23.4241, lng: 53.8478 },
    'Iran': { lat: 32.4279, lng: 53.6880 },
    'Iraq': { lat: 33.2232, lng: 43.6793 },
    'Egypt': { lat: 26.8206, lng: 30.8025 },
    'Qatar': { lat: 25.3548, lng: 51.1839 },
    'Kuwait': { lat: 29.3117, lng: 47.4818 },
    'Jordan': { lat: 30.5852, lng: 36.2384 },
    'Lebanon': { lat: 33.8547, lng: 35.8623 },
    'Syria': { lat: 34.8021, lng: 38.9968 },
  
    // アフリカ
    'South Africa': { lat: -30.5595, lng: 22.9375 },
    'Nigeria': { lat: 9.0820, lng: 8.6753 },
    'Kenya': { lat: -0.0236, lng: 37.9062 },
    'Ethiopia': { lat: 9.1450, lng: 40.4897 },
    'Morocco': { lat: 31.7917, lng: -7.0926 },
    'Algeria': { lat: 28.0339, lng: 1.6596 },
    'Tunisia': { lat: 33.8869, lng: 9.5375 },
    'Ghana': { lat: 7.9465, lng: -1.0232 },
    'Tanzania': { lat: -6.3690, lng: 34.8888 },
    'Uganda': { lat: 1.3733, lng: 32.2903 },
    'Zimbabwe': { lat: -19.0154, lng: 29.1549 },
  
    // オセアニア
    'Australia': { lat: -25.2744, lng: 133.7751 },
    'New Zealand': { lat: -40.9006, lng: 174.8860 },
  
    // その他
    'Cuba': { lat: 21.5218, lng: -77.7812 },
    'Iceland': { lat: 64.9631, lng: -19.0208 },
    'Afghanistan': { lat: 33.9391, lng: 67.7100 },
  }
  
  // 国名から座標を取得するヘルパー関数
  export function getCountryCoordinates(countryName) {
    return countryCoordinates[countryName] || null
  }