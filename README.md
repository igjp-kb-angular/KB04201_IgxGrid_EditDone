# IgxGrid  セル/行編集がコミットされた後に処理を行う

IgxGrid で、セルまたは行の編集がコミットされた後に処理を行うサンプルです。
IgxGrid の `cellEditDone` イベントと `rowEditDone` イベントは、編集がコミットされた後に発生します。
このサンプルでは、行編集を有効にしたグリッドで、これらのイベントのハンドラーからコンソールにメッセージを出力しています。

詳しい解説は、KB 記事「[IgxGrid  セル/行編集がコミットされた後に処理を行う](https://kb.jp.infragistics.com/?p=4201)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `rowEditable` を有効にした IgxGrid に、`cellEditDone` と `rowEditDone` のハンドラーを指定しています。
- [src/app/home/home.ts](src/app/home/home.ts): 各ハンドラーで、`cellEditDone` または `rowEditDone` をコンソールに出力しています。
- [src/app/home/localData.ts](src/app/home/localData.ts): グリッドに表示する従業員のデータです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

動作を確認するには、ブラウザーの開発者ツールでコンソールを開き、セルを編集して Enter キーを押してください。

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
