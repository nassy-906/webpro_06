# 開発者向け仕様書：ご当地スーパーマーケットシステム

## 1. データ構造
配列変数 `supermarket` に，以下のプロパティを持つオブジェクトを格納している（初期データ10件）．

| プロパティ名 | 型 | 説明 | 例 |
| :--- | :--- | :--- | :--- |
| `id` | Number | 連番の識別ID（1始まり） | `1` |
| `code` | String | 店舗識別用の3文字コード | `"SCM"` |
| `name` | String | スーパーマーケット名 | `"セイコーマート"` |
| `first_store` | String | 第一店舗の所在地・発祥地 | `"北海道札幌市"` |
| `count` | Number | 店舗数 | `1189` |

## 2. ページ遷移・HTTPメソッドとリソース名

| 画面・操作 | HTTPメソッド | リソース名 | 遷移方法 | 操作後に表示する内容 |
| :--- | :--- | :--- | :--- | :--- |
| 一覧表示 | `GET` | `/supermarket` | URL直接アクセス／各画面の「一覧に戻る」リンク | `supermarket.ejs`（店舗一覧表） |
| 新規追加画面 | `GET` | `/supermarket/create` | 一覧画面の「新規追加」リンクをクリック | `supermarket_new.ejs`（新規登録フォーム） |
| 新規追加処理 | `POST` | `/supermarket` | 新規追加画面の「登録」ボタンをクリック | 配列に追加後，`/supermarket` へリダイレクト（一覧表示） |
| 詳細表示 | `GET` | `/supermarket/:number` | 一覧画面の店舗名リンクをクリック | `supermarket_detail.ejs`（店舗詳細情報） |
| 編集画面 | `GET` | `/supermarket/edit/:number` | 詳細画面の「編集」リンクをクリック | `supermarket_edit.ejs`（編集フォーム） |
| 更新処理 | `POST` | `/supermarket/update/:number` | 編集画面の「登録」ボタンをクリック | 配列を更新後，`/supermarket` へリダイレクト（一覧表示） |
| 削除処理 | `GET` | `/supermarket/delete/:number` | 詳細画面の「削除」リンクをクリック | 配列から削除後，`/supermarket` へリダイレクト（一覧表示） |

## 3. リソースごとの機能詳細
* `GET /supermarket`: `supermarket` 配列をテンプレート `supermarket.ejs` に渡して一覧表を描画する．
* `GET /supermarket/create`: `supermarket_new.ejs` を描画し，新規スーパーマーケット情報の入力フォームを表示する．
* `POST /supermarket`: フォームから送信された `req.body`（`code`，`name`，`first_store`，`count`）を受け取る．`count` は `Number()` で数値型に変換し，`id` を `supermarket.length + 1` として配列末尾に `push` する．処理完了後，`/supermarket` へリダイレクトする．
* `GET /supermarket/:number`: `supermarket[number]` とインデックス `id` を `supermarket_detail.ejs` に渡して詳細画面を描画する．
* `GET /supermarket/edit/:number`: `supermarket[number]` を初期値として `supermarket_edit.ejs` に渡し，編集フォームを描画する．
* `POST /supermarket/update/:number`: `supermarket[number]` の各プロパティを `req.body` の値で上書き更新する（`count` は `Number()` で数値変換）．処理完了後，`/supermarket` へリダイレクトする．
* `GET /supermarket/delete/:number`: `supermarket.splice(req.params.number, 1)` により対象要素を削除し，`/supermarket` へリダイレクトする．