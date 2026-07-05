# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## プロジェクト概要

Vite + React 19 で構築された最小構成のフロントエンドプロジェクト（`create-vite` の react テンプレート）。ビルドツールとして Vite、Linter として ESLint（Flat Config）を使用している。

## よく使うコマンド

```bash
npm run dev       # 開発サーバーを起動（HMR有効）
npm run build     # 本番用ビルド（distディレクトリに出力）
npm run preview   # ビルド済み成果物をローカルでプレビュー
npm run lint      # ESLintでコードをチェック
```

テストフレームワークは導入されていない。

## アーキテクチャ

- エントリーポイントは [src/main.jsx](src/main.jsx)。`StrictMode` でラップした `App` コンポーネントを `#root` にマウントする。
- ルートコンポーネントは [src/App.jsx](src/App.jsx) の単一コンポーネントのみで構成されており、コンポーネント分割はまだ行われていない。
- スタイルはコンポーネント単位のCSS（[src/App.css](src/App.css)）とグローバルCSS（[src/index.css](src/index.css)）に分かれている。
- アイコンは `public/icons.svg` にSVGスプライトとしてまとめられ、`<use href="/icons.svg#xxx-icon">` で参照する。
- ESLint設定（[eslint.config.js](eslint.config.js)）は Flat Config形式で、`eslint-plugin-react-hooks` と `eslint-plugin-react-refresh`（Vite向け）のルールを含む。`dist` ディレクトリはlint対象外。

## ブランチ運用ルール

GitHub Flowをベースとする。

- `main` ブランチを唯一の長期ブランチとし、常にデプロイ可能な状態を保つ。
- 作業は `main` からブランチを切り、完了したらPull Requestを作成して `main` にマージする。
- マージ後、不要になった作業ブランチは削除する。

### ブランチ命名規則

`種別/内容` の形式で命名する。

- `feature/xxx`: 新機能の追加
- `fix/xxx`: バグ修正
- `chore/xxx`: 設定変更や依存関係の更新など、機能に影響しない作業
- `refactor/xxx`: 挙動を変えないリファクタリング

`内容` の部分は英語のケバブケース（例: `feature/add-login-button`）で、変更内容が分かる簡潔な文字列にする。
