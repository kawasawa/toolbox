# デザインガイドライン

## ソフトウェア開発ユーティリティツール Web サイト

### 概要

このドキュメントは、ソフトウェア開発者向けユーティリティツールを提供する Web サイトのデザインルールを定義します。Apple Design Guidelines の原則に基づき、生成 AI による実装を前提とした Tailwind CSS クラスベースの設計指針を提供します。

---

## 1. カラーシステム

### 1.1 プライマリカラー

- **ブランドカラー**: Tailwind Blue 系統
  - Primary: `blue-600` (#2563eb)
  - Primary Light: `blue-500` (#3b82f6)
  - Primary Dark: `blue-700` (#1d4ed8)

### 1.2 セマンティックカラー

- **成功**: `green-600` (#16a34a)
- **警告**: `amber-500` (#f59e0b)
- **エラー**: `red-600` (#dc2626)
- **情報**: `blue-500` (#3b82f6)

### 1.3 ニュートラルカラー

- **Background**:
  - Light mode: `white` (#ffffff)
  - Dark mode: `gray-900` (#111827)
- **Surface**:
  - Light mode: `gray-50` (#f9fafb)
  - Dark mode: `gray-800` (#1f2937)
- **Text Primary**:
  - Light mode: `gray-900` (#111827)
  - Dark mode: `white` (#ffffff)
- **Text Secondary**:
  - Light mode: `gray-600` (#4b5563)
  - Dark mode: `gray-300` (#d1d5db)

### カラーシステム チェックリスト

- [ ] すべてのカラーが WCAG AA 基準（4.5:1 以上のコントラスト比）を満たしている
- [ ] ダークモード・ライトモード両方に対応している
- [ ] セマンティックカラーが適切に使い分けられている
- [ ] ブランドカラーが統一されている

---

## 2. タイポグラフィ

### 2.1 フォントファミリー

- **Primary**: Inter, system-ui, sans-serif
- **Monospace**: `font-mono` (ui-monospace, SFMono-Regular, "SF Mono", Monaco, Consolas)

### 2.2 フォントスケール

- **Display Large**: `text-6xl` (60px) - ヒーローセクション
- **Display Medium**: `text-5xl` (48px) - ページタイトル
- **Heading 1**: `text-4xl` (36px) - セクションタイトル
- **Heading 2**: `text-3xl` (30px) - サブセクション
- **Heading 3**: `text-2xl` (24px) - カードタイトル
- **Heading 4**: `text-xl` (20px) - コンポーネントタイトル
- **Body Large**: `text-lg` (18px) - 重要なボディテキスト
- **Body**: `text-base` (16px) - 標準ボディテキスト
- **Body Small**: `text-sm` (14px) - キャプション、補助テキスト
- **Caption**: `text-xs` (12px) - 注釈、ラベル

### 2.3 フォントウェイト

- **Regular**: `font-normal` (400)
- **Medium**: `font-medium` (500)
- **Semibold**: `font-semibold` (600)
- **Bold**: `font-bold` (700)

### 2.4 行間

- **Tight**: `leading-tight` (1.25) - ヘッディング用
- **Normal**: `leading-normal` (1.5) - ボディテキスト用
- **Relaxed**: `leading-relaxed` (1.625) - 長文用

### タイポグラフィ チェックリスト

- [ ] フォントサイズが階層的に設定されている
- [ ] 行間が読みやすさを考慮して設定されている
- [ ] コードブロックには monospace フォントが使用されている
- [ ] フォントウェイトが情報の重要度を反映している

---

## 3. 余白・間隔

### 3.1 スペーシングシステム

基準単位: 4px (Tailwind の 1 単位)

- **xs**: `1` (4px) - 要素内の最小間隔
- **sm**: `2` (8px) - 関連要素間
- **md**: `4` (16px) - セクション内要素間
- **lg**: `6` (24px) - セクション間
- **xl**: `8` (32px) - 大きなセクション間
- **2xl**: `12` (48px) - ページセクション間
- **3xl**: `16` (64px) - メジャーセクション間
- **4xl**: `24` (96px) - ヒーローセクション

### 3.2 コンテナとレイアウト

- **最大幅**: `max-w-7xl` (1280px)
- **コンテナパディング**: `px-4 sm:px-6 lg:px-8`
- **セクション縦間隔**: `py-12 sm:py-16 lg:py-20`

### 余白・間隔 チェックリスト

- [ ] 一貫したスペーシングシステムが使用されている
- [ ] レスポンシブデザインに対応した間隔設定になっている
- [ ] 視覚的階層が適切に表現されている
- [ ] コンテンツが読みやすい密度になっている

---

## 4. 角丸

### 4.1 角丸システム

- **None**: `rounded-none` (0px) - フォームフィールドの一部
- **Small**: `rounded-sm` (2px) - バッジ、小さなボタン
- **Default**: `rounded` (4px) - 標準ボタン、カード
- **Medium**: `rounded-md` (6px) - 大きめのカード
- **Large**: `rounded-lg` (8px) - モーダル、大きなカード
- **Extra Large**: `rounded-xl` (12px) - ヒーローカード
- **2XL**: `rounded-2xl` (16px) - 特別なコンテナ
- **Full**: `rounded-full` - アバター、FAB

### 角丸 チェックリスト

- [ ] 一貫した角丸システムが適用されている
- [ ] インタラクティブ要素に適切な角丸が設定されている
- [ ] ブランドの親しみやすさが表現されている

---

## 5. 影の効果

### 5.1 シャドウシステム

- **None**: `shadow-none` - フラットデザイン要素
- **Small**: `shadow-sm` - カードの軽微な立体感
- **Default**: `shadow` - 標準カード
- **Medium**: `shadow-md` - ボタン:hover 状態
- **Large**: `shadow-lg` - モーダル、ドロップダウン
- **Extra Large**: `shadow-xl` - 浮遊要素
- **2XL**: `shadow-2xl` - ヒーローセクション、重要なカード

### 5.2 影の使用原則

- 要素の階層を表現する
- インタラクションフィードバックを提供する
- 浮遊感や重要度を伝える

### 影の効果 チェックリスト

- [ ] 影が要素の階層を適切に表現している
- [ ] インタラクティブ要素にホバー効果がある
- [ ] 影の強さがコンテンツの重要度と一致している

---

## 6. コンポーネント設計

### 6.1 ボタン

#### プライマリボタン

```css
基本: bg-blue-600 text-white px-4 py-2 rounded font-medium
ホバー: hover:bg-blue-700
フォーカス: focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
無効: disabled:bg-gray-300 disabled:cursor-not-allowed
```

#### セカンダリボタン

```css
基本: bg-white text-gray-900 border border-gray-300 px-4 py-2 rounded font-medium
ホバー: hover:bg-gray-50
フォーカス: focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
```

#### テキストボタン

```css
基本: text-blue-600 px-2 py-1 rounded font-medium
ホバー: hover:text-blue-700 hover:bg-blue-50
フォーカス: focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
```

### 6.2 カード

#### 基本カード

```css
基本: bg-white rounded-lg shadow p-6 border border-gray-200
ダークモード: dark:bg-gray-800 dark:border-gray-700
ホバー: hover:shadow-md transition-shadow
```

#### 強調カード

```css
基本: bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-200
ダークモード: dark:from-blue-900/20 dark:to-indigo-900/20 dark:border-blue-800
```

### 6.3 フォーム要素

#### 入力フィールド

```css
基本: border border-gray-300 rounded px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500
エラー: border-red-500 focus:ring-red-500 focus:border-red-500
成功: border-green-500 focus:ring-green-500 focus:border-green-500
```

### 6.4 ナビゲーション

#### ヘッダー

```css
基本: bg-white/95 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50
ダークモード: dark:bg-gray-900/95 dark:border-gray-800
```

#### サイドバー

```css
基本: bg-gray-50 w-64 h-screen overflow-y-auto border-r border-gray-200
ダークモード: dark:bg-gray-800 dark:border-gray-700
```

### 6.5 フィードバック

#### エラーメッセージ

```css
基本: bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-md
ダークモード: dark:bg-red-900/20 dark:border-red-800 dark:text-red-300
アイコン: text-red-500 dark:text-red-400
```

#### 成功メッセージ

```css
基本: bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-md
ダークモード: dark:bg-green-900/20 dark:border-green-800 dark:text-green-300
アイコン: text-green-500 dark:text-green-400
```

#### 警告メッセージ

```css
基本: bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-md
ダークモード: dark:bg-amber-900/20 dark:border-amber-800 dark:text-amber-300
アイコン: text-amber-500 dark:text-amber-400
```

#### 情報メッセージ

```css
基本: bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-md
ダークモード: dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-300
アイコン: text-blue-500 dark:text-blue-400
```

#### ローディング状態

```css
スピナー: animate-spin h-5 w-5 border-2 border-gray-300 border-t-blue-600 rounded-full
スケルトン: animate-pulse bg-gray-200 dark:bg-gray-700 rounded
プログレスバー: bg-gray-200 dark:bg-gray-700 rounded-full h-2
プログレス進捗: bg-blue-600 h-2 rounded-full transition-all duration-300
```

### 6.6 トースト通知

#### 基本トースト

```css
基本: bg-white border border-gray-200 rounded-lg shadow-lg p-4 max-w-sm
ダークモード: dark:bg-gray-800 dark:border-gray-700
アニメーション: animate-in slide-in-from-right-full duration-300
終了アニメーション: animate-out slide-out-to-right-full duration-200
```

#### 成功トースト

```css
基本: bg-white border-l-4 border-l-green-500 rounded-lg shadow-lg p-4 max-w-sm
ダークモード: dark:bg-gray-800 dark:border-l-green-400
アイコン: text-green-500 dark:text-green-400
```

#### エラートースト

```css
基本: bg-white border-l-4 border-l-red-500 rounded-lg shadow-lg p-4 max-w-sm
ダークモード: dark:bg-gray-800 dark:border-l-red-400
アイコン: text-red-500 dark:text-red-400
```

#### トーストコンテナ

```css
基本: fixed top-4 right-4 z-50 space-y-2
レスポンシブ: sm:top-6 sm:right-6 sm:max-w-sm
```

### コンポーネント設計 チェックリスト

- [ ] 全コンポーネントにアクセシブルなフォーカス状態がある
- [ ] ダークモード対応がされている
- [ ] レスポンシブデザインに対応している
- [ ] 一貫したスタイルシステムが適用されている
- [ ] 適切なトランジション効果がある
- [ ] フィードバックメッセージが明確で理解しやすい
- [ ] ローディング状態が適切に表示される
- [ ] トースト通知がユーザーの操作を妨げない
- [ ] エラー・成功状態が色とアイコンで明確に区別される

---

## 7. アクセシビリティ配慮

### 7.1 カラーアクセシビリティ

- WCAG AA 準拠（コントラスト比 4.5:1 以上）
- 色覚多様性への配慮
- 色のみに依存しない情報伝達

### 7.2 キーボードナビゲーション

- 論理的なタブ順序
- 明確なフォーカス表示
- キーボードでのすべての機能へのアクセス

### 7.3 スクリーンリーダー対応

- 適切な ARIA ラベル
- セマンティックな HTML 構造
- ランドマークの適切な使用

### 7.4 レスポンシブアクセシビリティ

- タッチデバイスでの適切なタップ領域（44px 以上）
- ズーム対応（200%まで）
- 横向き・縦向き両対応

### アクセシビリティ チェックリスト

- [ ] すべてのインタラクティブ要素に ARIA ラベルがある
- [ ] キーボードでサイト全体を操作できる
- [ ] フォーカス状態が明確に視認できる
- [ ] カラーコントラストが WCAG AA 基準を満たしている
- [ ] スクリーンリーダーで内容が理解できる
- [ ] 動的コンテンツの変更が適切に通知される
- [ ] エラーメッセージが明確で理解しやすい

---

## 8. モーション・アニメーション

### 8.1 トランジション

- **Duration**:
  - 高速: `duration-150` (150ms) - ホバー効果
  - 標準: `duration-300` (300ms) - 標準トランジション
  - 緩慢: `duration-500` (500ms) - ページ遷移
- **Easing**: `ease-in-out` - 自然な動き

### 8.2 アニメーション原則

- 動きに意味を持たせる
- 過度なアニメーションを避ける
- reduced-motion を尊重する

### モーション チェックリスト

- [ ] アニメーションが機能的で意味がある
- [ ] prefers-reduced-motion に対応している
- [ ] 適切な速度とイージングが設定されている

---

## 9. グリッドシステム・レイアウト

### 9.1 グリッドシステム

- **コンテナ**: `container mx-auto`
- **グリッド**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- **フレックス**: `flex flex-col lg:flex-row gap-8`

### 9.2 ブレークポイント

- **sm**: 640px 以上
- **md**: 768px 以上
- **lg**: 1024px 以上
- **xl**: 1280px 以上
- **2xl**: 1536px 以上

### レイアウト チェックリスト

- [ ] レスポンシブデザインが適切に実装されている
- [ ] 全デバイスサイズで読みやすい
- [ ] コンテンツが論理的に配置されている

---

## 10. パフォーマンス考慮

### 10.1 最適化

- 必要最小限の CSS クラスの使用
- 画像の適切な最適化
- 不要なアニメーションの排除

### パフォーマンス チェックリスト

- [ ] 不要な CSS クラスが削除されている
- [ ] 画像が適切に最適化されている
- [ ] Core Web Vitals が良好

---

## 実装ガイドライン

### 生成 AI 向け指示

1. 上記デザインルールに従ってコンポーネントを作成する
2. 必ずダークモード対応を含める
3. アクセシビリティ属性を適切に設定する
4. レスポンシブデザインを考慮する
5. Tailwind CSS クラスのみを使用する
6. 一貫したスペーシングシステムを適用する

### 品質チェック

実装完了時には以下を確認：

- [ ] デザインシステムに準拠している
- [ ] アクセシビリティ基準を満たしている
- [ ] レスポンシブデザインが適切
- [ ] パフォーマンスが最適化されている
- [ ] ブランドの一貫性が保たれている

---

このガイドラインは、Apple Design Guidelines の原則に基づき、モダンな Web デザインのベストプラクティスを組み込んでいます。生成 AI による実装時には、このドキュメントを参照し、一貫性のある高品質なユーザーインターフェースを構築してください。
