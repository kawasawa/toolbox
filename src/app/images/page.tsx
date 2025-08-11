import ImageProcessor from '@/components/images/ImageProcessor'
import { getToolById } from '@/config/tools'

export default function ImagesPage() {
  const toolInfo = getToolById('images')
  
  return (
    <>
      {/* Page Header */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {toolInfo?.title || '画像処理ツール'}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              {toolInfo?.description || '画像のリサイズ、形式変換、圧縮を簡単に行えます。'}
            </p>
          </div>
        </div>
      </section>
      
      {/* Main Content */}
      <section className="pb-12 sm:pb-16 lg:pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <ImageProcessor />
          </div>
        </div>
      </section>
    </>
  )
}
