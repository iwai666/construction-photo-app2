# GitHub Desktop を使ったデプロイ手順

GitHub Desktopを使って、簡単にアプリを公開できます。

## ステップ1: GitHub Desktopのインストール

1. 以下のリンクからGitHub Desktopをダウンロード：
   https://desktop.github.com/

2. ダウンロードしたファイルを実行してインストール

3. インストール後、GitHub Desktopを起動

4. GitHubアカウントでサインイン
   - 「File」→「Options」→「Accounts」→「Sign in」

## ステップ2: ローカルリポジトリを追加

1. GitHub Desktopで「File」→「Add local repository」をクリック

2. 「Choose...」ボタンをクリック

3. 以下のフォルダを選択：
   ```
   C:\Users\1028956\Desktop\antigravity
   ```

4. 「Add repository」をクリック

   ※ 「This directory does not appear to be a Git repository」というエラーが出た場合：
   - 「create a repository」リンクをクリック
   - 「Create repository」をクリック

## ステップ3: GitHubに公開

1. 画面上部の「Publish repository」ボタンをクリック

2. リポジトリの設定：
   - Name: `construction-photo-app`（または任意の名前）
   - Description: `施工写真台帳作成アプリ`（任意）
   - ✅ Keep this code private のチェックを**外す**（公開するため）

3. 「Publish repository」ボタンをクリック

4. アップロードが完了するまで待つ

## ステップ4: GitHub Pagesを有効化

1. GitHub Desktopで「Repository」→「View on GitHub」をクリック
   （ブラウザでリポジトリが開きます）

2. リポジトリページで「Settings」タブをクリック

3. 左メニューから「Pages」を選択

4. 「Source」セクションで：
   - Branch: **main** を選択
   - Folder: **/ (root)** を選択

5. 「Save」ボタンをクリック

6. ページ上部に緑色のバーが表示され、以下のようなURLが表示されます：
   ```
   Your site is ready to be published at https://あなたのユーザー名.github.io/construction-photo-app/
   ```

## ステップ5: 公開完了！

数分待つと、上記のURLでアプリにアクセスできるようになります。

---

## 更新方法

アプリを更新したい場合：

1. ファイルを編集

2. GitHub Desktopを開く

3. 左側に変更されたファイルが表示される

4. 下部の「Summary」に変更内容を入力（例：「レイアウト修正」）

5. 「Commit to main」ボタンをクリック

6. 上部の「Push origin」ボタンをクリック

7. 数分後、公開URLに反映されます

---

## トラブルシューティング

### GitHub Desktopがインストールできない
- Windows 10/11が必要です
- 管理者権限で実行してください

### リポジトリが公開されない
- Settings → Pages で「main」ブランチが選択されているか確認
- 数分待ってから再度アクセス

### URLにアクセスできない
- GitHub Pagesの有効化から5-10分待つ
- ブラウザのキャッシュをクリア（Ctrl + F5）

---

## 次のステップ

公開が完了したら：
1. URLを友人や同僚に共有
2. スマートフォンでもアクセス可能
3. ブックマークに追加して簡単にアクセス

楽しんでください！🎉
