'use client'

import { useRef } from 'react'
import { useImageProcessor } from '@/hooks/images/useImageProcessor'
import { useImageUrlLoader } from '@/hooks/images/useImageUrlLoader'
import { useFileInput } from '@/hooks/images/useFileInput'
import { OutputFormat } from '@/types/image'

export default function ImageProcessor() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const {
    originalImage,
    processedImageUrl,
    processedImage,
    loading,
    resizeWidth,
    resizeHeight,
    maintainAspectRatio,
    outputFormat,
    quality,
    canvasRef,
    handleFile,
    handleWidthChange,
    handleHeightChange,
    setMaintainAspectRatio,
    setOutputFormat,
    setQuality,
    processImage,
    copyToClipboard,
    downloadImage
  } = useImageProcessor()

  const {
    imageUrl,
    setImageUrl,
    urlError,
    loading: urlLoading,
    handleUrlLoad,
    clearUrlError
  } = useImageUrlLoader(handleFile)

  const {
    dragActive,
    handleFileSelect,
    handleDrag,
    handleDrop,
    handlePaste
  } = useFileInput(handleFile)

  return (
    <div className="space-y-8">
      {/* 画像アップロード */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
          画像を選択
        </h2>
        
        {/* ドラッグ&ドロップエリア */}
        <div
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
            dragActive
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="space-y-6">
            <div className="text-gray-500 dark:text-gray-400">
              <svg className="mx-auto h-16 w-16" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="text-xl font-medium text-gray-900 dark:text-white">
                ファイルをドラッグ&ドロップ
              </p>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                または下のボタンから選択
              </p>
            </div>
          </div>
        </div>

        {/* アクションボタン */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-blue-600 text-white px-4 py-3 rounded font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            ファイル選択
          </button>
          
          <button
            onClick={handlePaste}
            className="bg-white text-gray-900 border border-gray-300 px-4 py-3 rounded font-medium hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-gray-700 dark:text-white dark:border-gray-600 dark:hover:bg-gray-600 transition-colors"
          >
            クリップボードから
          </button>
          
          <div className="lg:col-span-2 space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="画像URL"
                value={imageUrl}
                onChange={(e) => {
                setImageUrl(e.target.value)
                if (urlError) clearUrlError() // エラーをクリア
              }}
                className="flex-1 border border-gray-300 rounded px-3 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
              <button
                onClick={handleUrlLoad}
                disabled={loading || urlLoading}
                className="bg-white text-gray-900 border border-gray-300 px-4 py-3 rounded font-medium hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:bg-gray-700 dark:text-white dark:border-gray-600 dark:hover:bg-gray-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                読み込み
              </button>
            </div>
            
            {/* URL エラーメッセージ */}
            {urlError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-md dark:bg-red-900/20 dark:border-red-800 dark:text-red-300">
                <div className="flex">
                  <svg className="w-5 h-5 text-red-500 dark:text-red-400 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="text-sm font-medium mb-1">画像の読み込みに失敗しました</p>
                    <p className="text-sm">{urlError}</p>
                  </div>
                </div>
              </div>
            )}
            
            {/* CORS についての説明 */}
            <div className="text-xs text-gray-500 dark:text-gray-400">
              <p>※ セキュリティ制限により、一部のWebサイトの画像は読み込めない場合があります。</p>
              <p>その場合は、画像を右クリック→「画像をコピー」してクリップボードから貼り付けてください。</p>
            </div>
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.heic"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* 画像が選択されている場合の処理設定 */}
      {originalImage && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 元画像表示 */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              元画像
            </h3>
            <div className="space-y-6">
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <img
                  src={originalImage.url}
                  alt="Original"
                  className="w-full h-auto max-h-64 object-contain mx-auto rounded"
                />
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300 space-y-2">
                <div className="flex justify-between">
                  <span>サイズ:</span>
                  <span className="font-medium">{originalImage.width} × {originalImage.height}px</span>
                </div>
                <div className="flex justify-between">
                  <span>形式:</span>
                  <span className="font-medium">{originalImage.format.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span>ファイルサイズ:</span>
                  <span className="font-medium">{(originalImage.size / 1024).toFixed(1)} KB</span>
                </div>
                {originalImage.file?.name.toLowerCase().endsWith('.heic') && (
                  <div className="mt-3 p-3 bg-blue-50 border border-blue-200 text-blue-800 rounded-md dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300">
                    <p className="text-xs font-medium">
                      ※ HEICファイルはJPEGに自動変換されました
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 設定パネル */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              画像設定
            </h3>
            
            <div className="space-y-8">
              {/* サイズ変更 */}
              <div className="space-y-4">
                <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                  サイズ変更
                </h4>
                <div className="space-y-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={maintainAspectRatio}
                      onChange={(e) => setMaintainAspectRatio(e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-3 text-sm text-gray-700 dark:text-gray-300">
                      アスペクト比を維持
                    </span>
                  </label>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        幅 (px)
                      </label>
                      <input
                        type="number"
                        value={resizeWidth}
                        onChange={(e) => handleWidthChange(e.target.value)}
                        className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        高さ (px)
                      </label>
                      <input
                        type="number"
                        value={resizeHeight}
                        onChange={(e) => handleHeightChange(e.target.value)}
                        className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* 出力形式 */}
              <div className="space-y-4">
                <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                  出力形式
                </h4>
                <select
                  value={outputFormat}
                  onChange={(e) => setOutputFormat(e.target.value as OutputFormat)}
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                >
                  <option value="png">PNG</option>
                  <option value="jpg">JPEG</option>
                  <option value="webp">WebP</option>
                  <option value="ico">ICO</option>
                </select>
              </div>

              {/* 圧縮設定 */}
              {(outputFormat === 'jpg' || outputFormat === 'webp') && (
                <div className="space-y-4">
                  <h4 className="text-lg font-medium text-gray-900 dark:text-white">
                    圧縮品質
                  </h4>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="10"
                      max="100"
                      step="5"
                      value={quality}
                      onChange={(e) => setQuality(Number(e.target.value))}
                      className="w-full accent-blue-600"
                    />
                    <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                      <span>低品質</span>
                      <span className="font-medium text-blue-600 dark:text-blue-400">{quality}%</span>
                      <span>高品質</span>
                    </div>
                  </div>
                </div>
              )}

              {/* 処理実行ボタン */}
              <button
                onClick={processImage}
                disabled={loading}
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? (
                  <div className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    処理中...
                  </div>
                ) : (
                  '画像を処理'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 処理結果 */}
      {processedImageUrl && processedImage && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            処理結果
          </h3>
          
          <div className="space-y-6">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <img
                src={processedImageUrl}
                alt="Processed"
                className="w-full h-auto max-h-64 object-contain mx-auto rounded"
              />
            </div>
            
            {/* 処理後の画像情報 */}
            <div className="text-sm text-gray-600 dark:text-gray-300 space-y-2">
              <div className="flex justify-between">
                <span>サイズ:</span>
                <span className="font-medium">{processedImage.width} × {processedImage.height}px</span>
              </div>
              <div className="flex justify-between">
                <span>形式:</span>
                <span className="font-medium">{processedImage.format.toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span>ファイルサイズ:</span>
                <span className="font-medium">{(processedImage.size / 1024).toFixed(1)} KB</span>
              </div>
              
              {/* 元画像との比較 */}
              {originalImage && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
                  <div className="flex justify-between">
                    <span>サイズ変更:</span>
                    <span className="font-medium">
                      {originalImage.width === processedImage.width && originalImage.height === processedImage.height 
                        ? '変更なし' 
                        : `${((processedImage.width * processedImage.height) / (originalImage.width * originalImage.height) * 100).toFixed(1)}%`
                      }
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>ファイルサイズ:</span>
                    <span className={`font-medium ${
                      processedImage.size < originalImage.size 
                        ? 'text-green-600 dark:text-green-400' 
                        : processedImage.size > originalImage.size
                        ? 'text-red-600 dark:text-red-400'
                        : ''
                    }`}>
                      {processedImage.size < originalImage.size && `↓ ${(100 - (processedImage.size / originalImage.size) * 100).toFixed(1)}%削減`}
                      {processedImage.size > originalImage.size && `↑ ${((processedImage.size / originalImage.size) * 100 - 100).toFixed(1)}%増加`}
                      {processedImage.size === originalImage.size && '変更なし'}
                      {processedImage.size < originalImage.size && ` (-${((originalImage.size - processedImage.size) / 1024).toFixed(1)}KB)`}
                      {processedImage.size > originalImage.size && ` (+${((processedImage.size - originalImage.size) / 1024).toFixed(1)}KB)`}
                    </span>
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={copyToClipboard}
                disabled={outputFormat !== 'png'}
                className={`px-6 py-3 rounded-lg font-medium focus:ring-2 focus:ring-offset-2 transition-colors ${
                  outputFormat === 'png'
                    ? 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed dark:bg-gray-600 dark:text-gray-400'
                }`}
              >
                クリップボードにコピー
              </button>
              
              <button
                onClick={downloadImage}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
              >
                ダウンロード
              </button>
            </div>
            
            {outputFormat !== 'png' && (
              <div className="p-4 bg-amber-50 border border-amber-200 text-amber-800 rounded-lg dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-300">
                <div className="flex">
                  <svg className="w-5 h-5 text-amber-500 dark:text-amber-400 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="font-medium mb-1">クリップボードへのコピーについて</p>
                    <p className="text-sm">
                      ブラウザの制約により、クリップボードにコピーできるのはPNG形式のみです。
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 非表示キャンバス */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  )
}
