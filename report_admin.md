# 管理者向け仕様書

## 1. システム概要
本システムは，Node.js（Express）およびテンプレートエンジン（EJS）を用いて構築されたWebアプリケーションである．以下の3つのシステムを単一のサーバー（`app5.js`）上で稼働させている．

* サッカーJ1リーグ所属チーム管理システム（`/j1league`）
* サッカーJ2リーグ所属チーム管理システム（`/j2league`）
* ご当地スーパーマーケット管理システム（`/supermarket`）

## 2. サービスの起動・停止方法
1. ターミナルを開き，`app5.js` が配置されているディレクトリへ移動する．
2. 以下のコマンドを実行してサーバーを起動する．
   ```bash
   node app5.js
   ```
3. サーバーを停止する場合は，ターミナル上で `Ctrl + C` を押す．

## 3. ファイル構成
```text
├── app5.js
└── views/
    ├── j1league.ejs            # J1 一覧画面
    ├── j1league_detail.ejs     # J1 詳細画面
    ├── j1league_edit.ejs       # J1 編集画面
    ├── j1league_new.ejs        # J1 新規登録画面
    ├── j2league.ejs            # J2 一覧画面
    ├── j2league_detail.ejs     # J2 詳細画面
    ├── j2league_edit.ejs       # J2 編集画面
    ├── j2league_new.ejs        # J2 新規登録画面
    ├── supermarket.ejs         # スーパー 一覧画面
    ├── supermarket_detail.ejs  # スーパー 詳細画面
    ├── supermarket_edit.ejs    # スーパー 編集画面
    └── supermarket_new.ejs     # スーパー 新規登録画面
```

