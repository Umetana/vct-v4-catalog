# プリセット制作・登録ガイド

制作の基準は VCT Comment Builder 4.3.0。既存作例と正式版の表示・設定仕様を参照し、ビルダーで設定を適用してから書き出す。

## 制作セッションへの依頼文

> VCT Comment Builder 4.3.0向けのプリセットを制作してください。設定JSON、公開カタログ登録用JSON（1件分）、16:9のWebP見本を提出してください。配信で使う素材があれば、ファイルと出典・利用条件も添えてください。登録用JSONはこのガイドの例に合わせ、テーマは既存IDから選んでください。制作クレジットは確認できる担当と役割を記録してください。

## ファイルと項目

- `presets/<id>.json` は通常の設定JSON。表示設定と素材の参照先を保存する。従来どおり `schemaVersion: 1` を使用する。
- 登録用JSONは `catalog.json` の `presets` に入る1件分。固有ID、表示方式、名前、説明、最低対応版、設定パス、見本パスを記入する。モーション表示は `layout: "motion"`、最低対応版は `4.2.0`。
- 縦書きは `popup.writing` または `motion.writing` に `"vertical"` を指定します。縦書き、画像回転、カード内追加余白を使う場合の最低対応版は `4.3.0` です。
- `themes` は任意。ルートの `themeLabels` にあるIDから1〜3個選ぶ。季節イベント名は既存の `event` に記載する。
- `credits` は任意で最大8件。要素に `name` と `role` を入れる。役割は `preset-design`、`image-generation`、`svg-code`、`editing`。素材に対する担当の場合は `asset` に `assets[].path` と同じ値を入れる。必要に応じて `sourceUrl`（HTTPS）、`license`、`attribution` を記載し、従来の `source` も使用できる。
- `aiAssets: true` は配信表示に使う生成画像素材がある場合に指定する。見本画像だけに使った場合は省略する。
- 比較企画用の `comparisonGroup` は、共通課題をカタログ管理側で確認できた場合に使う。ルートの `comparisonGroups` にID・表示名 `name`・共通依頼文 `brief` を登録する。比較表示は今後の対応。
- カタログの `catalogVersion` は1。旧形式から項目を増やしたカタログでも、現行のビルダーで選択・適用できることを確認する。

## 登録例

以下は項目の記入例。制作元や素材情報は実際に確認できた内容を使う。

~~~json
{
  "id": "sample-meteor",
  "layout": "motion",
  "name": "流星の軌跡",
  "description": "青紫の粒を引きながら斜めに落ちるコメントカード。",
  "minVersion": "4.2.0",
  "path": "presets/sample-meteor.json",
  "thumbnail": "thumbnails/sample-meteor.webp",
  "themes": ["digital", "fantasy"],
  "credits": [
    { "name": "Codex", "role": "preset-design" }
  ]
}
~~~

登録後は検索・テーマ絞り込みと、正式版ビルダーでの読み込み・適用を確認する。PushとPagesの反映確認は公開指示に従う。
