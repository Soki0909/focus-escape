# Focus Escape

## 概要
`Focus Escape` は、Webページ上でフォーカスが特定要素に閉じ込められたときに、`Ctrl + [` で強制的にフォーカス解除（blur）できる Chrome 拡張です。

## 主な特徴
- `Ctrl + [` をキャプチャフェーズで検知し、ページ側のハンドラより先に処理
- 日本語キーボードを考慮し、`event.key === "["` と `event.code === "BracketLeft"` の両方をサポート
- 追加権限なしの最小構成（Content Script のみ）
- すべてのURLで動作（`<all_urls>`）

## インストール（開発 / 手元で試す）
### 開発
1. リポジトリを clone します。
2. `manifest.json` / `content/content.js` を編集します。

### 手元で試す
1. Chrome で `chrome://extensions` を開きます。
2. 右上の「デベロッパーモード」をONにします。
3. 「パッケージ化されていない拡張機能を読み込む」をクリックします。
4. この拡張のフォルダ（リポジトリ直下）を選択します。

## 使い方
1. 任意のWebページを開きます。
2. 入力欄やモーダル等でフォーカスが抜けなくなった状態を作ります。
3. `Ctrl + [` を押すと、現在アクティブな要素のフォーカスが解除されます。

## 主要ファイル構成
```text
.
├─ manifest.json
└─ content/
   └─ content.js
```

## 開発メモ / カスタマイズポイント
- ショートカット判定は `content/content.js` の `isFocusEscapeShortcut` を編集してください。
- 対象サイトを限定したい場合は `manifest.json` の `content_scripts.matches` を変更してください。
- 現在は `Ctrl` 前提です。`Cmd` 対応が必要な場合は `event.metaKey` の扱いを追加してください。

## よくある問題と対処
- `Ctrl + [` が効かない
  - 日本語配列では別キーに割り当てられている場合があります。`content/content.js` の判定を環境に合わせて調整してください。
- 一部ページで反応がない
  - `chrome://` や拡張ページなど、Chrome の制限で Content Script が動作しないページがあります。
- フォーカスがすぐ戻る
  - ページ側スクリプトが強制再フォーカスしている可能性があります。必要であればキー連打運用か、該当サイト専用の分岐を追加してください。

## ライセンス

[MIT License](LICENSE)
