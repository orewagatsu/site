import { BookOpen, Users, Globe, Target } from "lucide-react";

export default function ContentSectionJA() {
  const sections = [
    {
      id: "about",
      title: "いわき市の大人・社会人向け英会話スクール",
      content:
        "ドリームイングリッシュは、いわき市で大人・社会人の英語学習をサポートする英会話スクールです。仕事で使うビジネス英語、TOEIC対策、日常英会話まで、目標やレベルに合わせた実践的なレッスンをご案内します。無料相談・体験レッスンを受付中です。",
    },
    {
      id: "philosophy",
      title: "大人の目標に合わせた実践的な英語学習",
      content:
        "仕事で英語を使いたい方、会話力を身につけたい方、TOEICの目標スコアを目指す方をサポートします。ビジネスシーンや日常会話など、目的と現在のレベルに合わせて学習内容をご相談いただけます。",
    },
    {
      id: "programs",
      title: "大人向けの英会話・英語レッスン",
      content:
        "ビジネス英語、日常英会話、TOEIC対策に対応し、マンツーマン・グループのレッスン形式をご案内しています。いわき市で大人向けの英会話教室をお探しの方は、まずは無料相談・体験レッスンについてお問い合わせください。",
    },
  ];

  const features = [
    {
      icon: <BookOpen className="w-10 h-10 text-orange-500" />,
      title: "ネイティブ講師",
      description: "TEFL認定のネイティブスピーカーが丁寧に指導",
    },
    {
      icon: <Users className="w-10 h-10 text-amber-500" />,
      title: "少人数制レッスン",
      description: "一人ひとりに合わせた丁寧な指導",
    },
    {
      icon: <Globe className="w-10 h-10 text-orange-500" />,
      title: "ビジネス英語",
      description: "実務で使える英語コミュニケーション力を習得",
    },
    {
      icon: <Target className="w-10 h-10 text-amber-500" />,
      title: "TOEIC対策",
      description: "スコアアップのための実践的なトレーニング",
    },
  ];

  return (
    <div className="bg-gradient-to-b from-white to-orange-50 py-20">
      <div className="container mx-auto px-4">
        {/* Features Grid */}
        <div className="grid md:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <div key={index} className="text-center group hover:transform hover:scale-105 transition-all duration-300">
              <div className="flex justify-center mb-6 p-4 bg-gradient-to-br from-orange-100 to-amber-100 rounded-full w-20 h-20 mx-auto items-center group-hover:shadow-lg transition-shadow">
                {feature.icon}
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-800">{feature.title}</h3>
              <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Content Sections */}
        <div className="space-y-16">
          {sections.map((section, index) => (
            <div key={section.id} className="max-w-4xl mx-auto text-center">
              <div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-orange-100">
                <h2 className="text-4xl font-bold mb-8 text-gray-800 leading-tight">
                  {section.title}
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed font-light">
                  {section.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}