# VCT V4 プリセットカタログ

VCT Comment Builder向けの公開プリセット一覧です。

- `catalog.json` は公開ページとビルダーで共用します。項目ごとにID・名前・説明・V4の最低対応版・設定JSONの相対パスを定義します。ビルダーとOBSでの絞り込みに使う `layout` には、設定JSONと同じ値（`vertical-stack`、`popup`、`underbar`、`motion`）を指定します。
- `presets/` の各JSONはビルダーやOBS用V4の「設定JSON」に適用できます。
- 季節イベント向けの作例は `event` にイベント名を入れます。通常向けの作例とは別枠で表示します。
- 公開ページでは、イベントだけ、または表示方式で絞り込めます。表示方式で絞り込むと、通常枠とイベント枠の両方から該当する作例を表示します。
- `thumbnail` に `thumbnails/プリセットID.webp` 形式の相対パスを指定すると、公開ページ・ビルダー・OBSで同じ見本画像（16:9）を表示します。見本画像は配信表示用の画像素材とは別に管理します。
- 素材付きの作例では、設定JSONと素材画像を個別にダウンロードできます。
- 配信表示に生成画像を使用する作例は、一覧JSONの `aiAssets` を `true` にします。カタログに「AI画像素材」が表示されます。
- 「月あかりの台紙」「アンバー書斎」「ラムネスタンド」の生成画像は各作例用に作成した素材です。
- 「コメントバーガー」のバンズと具材4種には、組み込みimagegenでこの作例向けに生成した画像を使っています。
- 「聖夜のヒイラギ枠」の角飾りは、[VCT Christmas Stage FXの生成画像](https://github.com/Umetana/vcreatortools-one/tree/main/VCT_Christmas_StageFX_V3/assets)をWebPに変換したものです。権利表記は[素材のMITライセンス](assets/LICENSE-christmas.txt)を参照してください。
