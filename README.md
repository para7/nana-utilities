[![build](https://github.com/para7/nana-utilities/actions/workflows/actions.yml/badge.svg)](https://github.com/para7/nana-utilities/actions/workflows/actions.yml)

# Nana Utilities

https://para7.github.io/nana-utilities/

よくある便利ツールセット

サーバー非使用の、ブラウザで完結した動作が特徴。= 静的ホスティング可能

## Visual Regression Test

`playwright/vrt/` で各画面のスクリーンショットを撮り、コミット済みのベースライン（`playwright/vrt/__screenshots__/`）と比較する。
目的は「意図した画面だけが変わったか」を PR のファイル一覧で確認することで、見た目の正しさは判定しない。

| したいこと                                     | コマンド          |
| ---------------------------------------------- | ----------------- |
| 変更が入った画面を確認する                     | `pnpm vrt`        |
| 変更を受け入れてベースラインを撮り直す         | `pnpm vrt:update` |
| 失敗した差分を見る（expected / actual / diff） | `pnpm vrt:report` |

- 描画の環境差をなくすため Docker（`linux/amd64` 固定の Playwright イメージ）で撮る。ホストの Playwright で直接走らせない。
- PR では CI が撮り直し、差分があれば `chore(vrt): ベースライン画像を撮り直す` をブランチに積む。触っていない画面が差分に出ていないかはレビューで見る。
- 撮影対象を増やすときは `playwright/vrt/screens.ts` に 1 行足す。`name` はファイル名になるので理由なく変えない。

設計の経緯は room.nanaket.dev の `docs/wiki/vrt.md` と同じ。
