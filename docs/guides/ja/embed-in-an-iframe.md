---
title: iframe で埋め込む
section: how-to
order: 15
description: 自分のスクリプトを動かせないページにも、埋め込みページの iframe 1つで遊べる卓を置けます。
---

埋め込みページの iframe を使えば、自分でコードを書く必要はありません。コンピューターを相手に遊ぶメキシカントレインの卓が1つ入っていて、ページのスタイルとも切り離されます。

[デモ](https://johnmorrisdotca.github.io/domino/?lang=ja)で「導入方法」を開き、「自分のページに入れる」へ進みます。セット、人数、ルール、シードを選びます。幅を決めて「iframe」タブを選ぶと、卓を試せます。「コードをコピー」を押して、自分のページに貼り付けます。

ほかのタブでは、同じ手牌を配るためのコードを見られます。プレビューで「次の手」を押すと、1手ずつ進みます。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Domino in an iframe</title>
  </head>
  <body>
<iframe
  src="https://johnmorrisdotca.github.io/domino/embed.html?set=9&amp;players=3&amp;length=full&amp;doubles=one&amp;mexican=any&amp;seed=2026&amp;lang=en"
  title="Mexican Train: Domino"
  width="480"
  height="660"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>
  </body>
</html>
```

## アドレス

| キー | 値 | 指定しない場合 |
| --- | --- | --- |
| `set` | `9`、`12`、`15` | `12` |
| `players` | `2`〜`8` | `4` |
| `length` | `short`、`full` | `short` |
| `doubles` | `one`、`chain` | `one` |
| `mexican` | `any`、`own-first` | `any` |
| `seed` | 1以上の整数 | `2026` |
| `lang` | `en`、`ja`、`fr` | `en` |
| `theme` | `light`、`dark` | 読む人の端末の設定 |

## 注意

- iframe には `title` と大きさを付けます。人数が多いと卓が枠より高くなり、枠の中でスクロールします。
- この iframe は何も保存せず、ほかのサイトから何も読み込みません。
