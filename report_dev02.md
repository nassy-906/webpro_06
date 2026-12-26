# 開発者向け仕様書：サッカーJ2リーグシステム

## 1. データ構造
配列変数 `j2league` に，J1リーグシステムと同一のプロパティ構成のオブジェクトを格納している（2026年シーズン基準の初期データ20件）．

| プロパティ名 | 型 | 説明 | 例 |
| :--- | :--- | :--- | :--- |
| `id` | Number | 連番の識別ID（1始まり） | `1` |
| `code` | String | チーム識別用の3文字コード | `"CON"` |
| `name` | String | チーム名 | `"北海道コンサドーレ札幌"` |
| `stadium` | String | ホームスタジアムおよび所在地 | `"大和ハウス プレミストドーム（北海道）"` |
| `place` | String | 過去最高順位（シーズン終了時点） | `"J1 4位"` |
| `color` | String | チームカラー | `"赤・黒"` |

## 2. ページ遷移・HTTPメソッドとリソース名

| 画面・操作 | HTTPメソッド | リソース名 | 遷移方法 | 操作後に表示する内容 |
| :--- | :--- | :--- | :--- | :--- |
| 一覧表示 | `GET` | `/j2league` | URL直接アクセス／各画面の「一覧に戻る」リンク | `j2league.ejs`（チーム一覧表） |
| 新規追加画面 | `GET` | `/j2league/create` | 一覧画面の「新規追加」リンクをクリック | `j2league_new.ejs`（新規登録フォーム） |
| 新規追加処理 | `POST` | `/j2league` | 新規追加画面の「登録」ボタンをクリック | 配列に追加後，`/j2league` へリダイレクト（一覧表示） |
| 詳細表示 | `GET` | `/j2league/:number` | 一覧画面のチーム名リンクをクリック | `j2league_detail.ejs`（チーム詳細情報） |
| 編集画面 | `GET` | `/j2league/edit/:number` | 詳細画面の「編集」リンクをクリック | `j2league_edit.ejs`（編集フォーム） |
| 更新処理 | `POST` | `/j2league/update/:number` | 編集画面の「登録」ボタンをクリック | 配列を更新後，`/j2league` へリダイレクト（一覧表示） |
| 削除処理 | `GET` | `/j2league/delete/:number` | 詳細画面の「削除」リンクをクリック | 配列から削除後，`/j2league` へリダイレクト（一覧表示） |

## 3. リソースごとの機能詳細
* `GET /j2league`: `j2league` 配列をテンプレート `j2league.ejs` に渡して一覧表を描画する．
* `GET /j2league/create`: `j2league_new.ejs` を描画し，新規チーム情報の入力フォームを表示する．
* `POST /j2league`: フォームから送信された `req.body`（`code`，`name`，`stadium`，`place`，`color`）を受け取り，`id` を `j2league.length + 1` として配列末尾に `push` する．処理完了後，`/j2league` へリダイレクトする．
* `GET /j2league/:number`: `j2league[number]` とインデックス `id` を `j2league_detail.ejs` に渡して詳細画面を描画する．
* `GET /j2league/edit/:number`: `j2league[number]` を初期値として `j2league_edit.ejs` に渡し，編集フォームを描画する．
* `POST /j2league/update/:number`: `j2league[number]` の各プロパティを `req.body` の値で上書き更新し，`/j2league` へリダイレクトする．
* `GET /j2league/delete/:number`: `j2league.splice(req.params.number, 1)` により対象要素を削除し，`/j2league` へリダイレクトする．