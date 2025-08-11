import ToolCard from "@/components/home/ToolCard";
import { tools } from "@/config/tools";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              開発者のための
              <span className="text-blue-600"> ユーティリティツール</span>
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              日々の開発作業を効率化する便利なツールを提供します。
              シンプルで使いやすいインターフェースで、あなたの生産性を向上させます。
            </p>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
              利用可能なツール
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 利用可能なツール */}
              {tools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
              
              {/* 準備中のプレースホルダー（3つのカードを表示するため） */}
              {Array.from({ length: Math.max(0, 3 - tools.length) }).map((_, index) => (
                <ToolCard 
                  key={`placeholder-${index}`} 
                  tool={{
                    id: `placeholder-${index}`,
                    title: '準備中',
                    href: '#',
                    description: '新しいツールを開発中です',
                    icon: { viewBox: '0 0 24 24', path: 'M12 6v6m0 0v6m0-6h6m-6 0H6' },
                    tags: [],
                    isAvailable: false
                  }} 
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
