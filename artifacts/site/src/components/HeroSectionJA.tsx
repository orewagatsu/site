import { Button } from "@/components/ui/button";

export default function HeroSectionJA() {
  return (
    <div className="bg-gradient-to-r from-orange-400 via-amber-500 to-yellow-500 text-white">
      <div className="container mx-auto px-4 py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              いわき市の大人・社会人向け英会話
              <span className="block text-4xl md:text-5xl font-light text-orange-100 mt-2">
                ドリームイングリッシュ
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-orange-100 leading-relaxed font-light">
              いわき市で大人・社会人の英語学習をサポート。TEFL認定講師による<span className="font-semibold text-white">日常英会話・ビジネス英語・TOEIC対策</span>を、目標に合わせたマンツーマン・グループレッスンで学べます。
            </p>
            <div className="space-x-4">
              <Button
                size="lg"
                className="bg-white text-orange-600 hover:bg-orange-50 text-lg px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 font-semibold"
                onClick={() => (window.location.href = "/contact")}
              >
                🌟 無料相談を予約する
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-orange-300 to-yellow-300 rounded-2xl blur opacity-30"></div>
            <img
              src="/me.jpg"
              alt="ドリームイングリッシュの講師"
              className="relative mx-auto h-[450px] max-w-full rounded-2xl object-contain shadow-2xl border-4 border-white/20 md:h-[500px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}