'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 這裡是你的「商業邏輯」：根據溫度推薦衣服
  const getOutfitRecommendation = (temp: number) => {
    if (temp < 15)
      return {
        text: '寒流來襲！請穿羽絨衣 + 圍巾',
        link: 'https://shopee.tw/search?keyword=羽絨衣',
      }; // 換成你的導購連結
    if (temp < 22)
      return {
        text: '天氣微涼，適合風衣或針織衫',
        link: 'https://shopee.tw/search?keyword=風衣',
      };
    if (temp < 28)
      return {
        text: '舒適的一天，T-shirt 配薄外套',
        link: 'https://shopee.tw/search?keyword=薄外套',
      };
    return {
      text: '熱爆了！短袖短褲走起',
      link: 'https://shopee.tw/search?keyword=短袖',
    };
  };

  useEffect(() => {
    // 1. 取得使用者位置
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          // 2. 呼叫氣象 API (請換上你自己的 API Key)
          const apiKey = '79f4bf41139877405cb4c4e8db281b7d';
          try {
            const res = await fetch(
              `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&lang=zh_tw&appid=${apiKey}`
            );
            const data = await res.json();
            setWeather(data);
          } catch (err) {
            setError('無法取得天氣資訊');
          } finally {
            setLoading(false);
          }
        },
        () => {
          setError('請允許瀏覽器存取位置以獲得推薦');
          setLoading(false);
        }
      );
    } else {
      setError('瀏覽器不支援定位');
      setLoading(false);
    }
  }, []);

  if (loading)
    return (
      <div className="flex h-screen items-center justify-center">
        AI 分析天氣中...
      </div>
    );
  if (error)
    return (
      <div className="flex h-screen items-center justify-center text-red-500">
        {error}
      </div>
    );

  const recommendation = getOutfitRecommendation(weather.main.temp);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      {/* 這裡是 v0 生成的 UI 風格，我簡化放入 */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="p-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800">{weather.name}</h1>
          <div className="my-6">
            <span className="text-6xl font-extrabold text-blue-600">
              {Math.round(weather.main.temp)}°
            </span>
            <p className="text-gray-500 mt-2 text-lg">
              {weather.weather[0].description}
            </p>
          </div>

          <div className="bg-blue-50 p-6 rounded-2xl mb-6">
            <h2 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-2">
              AI 穿搭建議
            </h2>
            <p className="text-xl text-gray-800 font-medium leading-relaxed">
              {recommendation.text}
            </p>
          </div>

          <a
            href={recommendation.link}
            target="_blank"
            className="block w-full bg-black text-white py-4 rounded-xl font-bold text-lg hover:bg-gray-800 transition shadow-lg"
          >
            🔥 購買本日推薦穿搭
          </a>
        </div>
      </div>
    </main>
  );
}
