# 開発者向け仕様書：サッカーJ1リーグシステム

## 1. データ構造
配列変数 `j1league` に，以下のプロパティを持つオブジェクトを格納している（2026年シーズン基準の初期データ20件）．

| プロパティ名 | 型 | 説明 | 例 |
| :--- | :--- | :--- | :--- |
| `id` | Number | 連番の識別ID（1始まり） | `1` |
| `code` | String | チーム識別用の3文字コード | `"KAS"` |
| `name` | String | チーム名 | `"鹿島アントラーズ"` |
| `stadium` | String | ホームスタジアムおよび所在地 | `"メルカリスタジアム（茨城県）"` |
| `place` | String | 過去最高順位（シーズン終了時点） | `"優勝"` |
| `color` | String | チームカラー | `"ディープレッド"` |

## 2. ページ遷移・HTTPメソッドとリソース名

| 画面・操作 | HTTPメソッド | リソース名 | 遷移方法 | 操作後に表示する内容 |
| :--- | :--- | :--- | :--- | :--- |
| 一覧表示 | `GET` | `/j1league` | URL直接アクセス／各画面の「一覧に戻る」リンク | `j1league.ejs`（チーム一覧表） |
| 新規追加画面 | `GET` | `/j1league/create` | 一覧画面の「新規追加」リンクをクリック | `j1league_new.ejs`（新規登録フォーム） |
| 新規追加処理 | `POST` | `/j1league` | 新規追加画面の「登録」ボタンをクリック | 配列に追加後，`/j1league` へリダイレクト（一覧表示） |
| 詳細表示 | `GET` | `/j1league/:number` | 一覧画面のチーム名リンクをクリック | `j1league_detail.ejs`（チーム詳細情報） |
| 編集画面 | `GET` | `/j1league/edit/:number` | 詳細画面の「編集」リンクをクリック | `j1league_edit.ejs`（編集フォーム） |
| 更新処理 | `POST` | `/j1league/update/:number` | 編集画面の「登録」ボタンをクリック | 配列を更新後，`/j1league` へリダイレクト（一覧表示） |
| 削除処理 | `GET` | `/j1league/delete/:number` | 詳細画面の「削除」リンクをクリック | 配列から削除後，`/j1league` へリダイレクト（一覧表示） |

## 3. リソースごとの機能詳細
* `GET /j1league`: `j1league` 配列をテンプレート `j1league.ejs` に渡して一覧表を描画する．各チーム名には配列インデックス（`0` 始まり）を用いた詳細画面へのリンクを設定する．
* `GET /j1league/create`: `j1league_new.ejs` を描画し，新規チーム情報の入力フォームを表示する．
* `POST /j1league`: フォームから送信された `req.body`（`code`，`name`，`stadium`，`place`，`color`）を受け取り，`id` を `j1league.length + 1` として配列末尾に `push` する．処理完了後，`/j1league` へリダイレクトする．
* `GET /j1league/:number`: URLパラメータ `:number`（配列インデックス）に対応する要素 `j1league[number]` とインデックス `id` を `j1league_detail.ejs` に渡して描画する．
* `GET /j1league/edit/:number`: URLパラメータ `:number` に対応する要素 `j1league[number]` を初期値として `j1league_edit.ejs` に渡し，編集フォームを描画する．
* `POST /j1league/update/:number`: URLパラメータ `:number` が示す要素の各プロパティを `req.body` の値で上書き更新する．処理完了後，`/j1league` へリダイレクトする．
* `GET /j1league/delete/:number`: `j1league.splice(req.params.number, 1)` により対象要素を配列から削除する．処理完了後，`/j1league` へリダイレクトする．