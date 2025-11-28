# GitHub Pages デプロイ手順

このアプリをGitHub Pagesで公開する手順です。

## 前提条件

- GitHubアカウントを持っていること
- Gitがインストールされていること

## 手順

### 1. GitHubで新しいリポジトリを作成

1. [GitHub](https://github.com)にログイン
2. 右上の「+」→「New repository」をクリック
3. リポジトリ名を入力（例：`construction-photo-app`）
4. 「Public」を選択
5. 「Create repository」をクリック

### 2. ローカルでGitリポジトリを初期化

PowerShellまたはコマンドプロンプトで以下を実行：

```powershell
cd C:\Users\1028956\Desktop\antigravity

# Gitリポジトリを初期化
git init

# すべてのファイルを追加
git add .

# 最初のコミット
git commit -m "Initial commit: 施工写真台帳作成アプリ"

# GitHubリポジトリと接続（URLは自分のリポジトリに置き換える）
git remote add origin https://github.com/あなたのユーザー名/construction-photo-app.git

# mainブランチにプッシュ
git branch -M main
git push -u origin main
```

### 3. GitHub Pagesを有効化

1. GitHubのリポジトリページに移動
2. 「Settings」タブをクリック
3. 左メニューから「Pages」を選択
4. 「Source」で「main」ブランチを選択
5. 「Save」をクリック

### 4. 公開URLを確認

数分後、以下のURLでアクセス可能になります：

```
https://あなたのユーザー名.github.io/construction-photo-app/
```

## 更新方法

ファイルを変更した後、以下のコマンドで更新できます：

```powershell
git add .
git commit -m "更新内容の説明"
git push
```

## トラブルシューティング

### Gitがインストールされていない場合

[Git公式サイト](https://git-scm.com/downloads)からダウンロードしてインストールしてください。

### 認証エラーが出る場合

GitHubの個人アクセストークンを使用してください：
1. GitHub Settings → Developer settings → Personal access tokens
2. 「Generate new token」でトークンを作成
3. パスワードの代わりにトークンを使用

## より簡単な方法：GitHub Desktop

GUIツールを使いたい場合は、[GitHub Desktop](https://desktop.github.com/)をインストールして使用できます。

1. GitHub Desktopをインストール
2. 「Add」→「Add existing repository」
3. `C:\Users\1028956\Desktop\antigravity`を選択
4. 「Publish repository」をクリック
5. 上記の「手順3」でGitHub Pagesを有効化
