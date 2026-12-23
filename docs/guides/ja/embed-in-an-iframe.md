---
title: iframe で埋め込む
section: how-to
order: 15
description: 自分のスクリプトを動かせないページにも、埋め込みページの iframe 1つで遊べる卓を置けます。
---

埋め込みページの iframe を使えば、自分でコードを書く必要はありません。コンピューターと遊べるメキシカントレインの卓が1つ入り、ページのスタイルとは分かれたままになります。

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

## 補足

- iframe には `title` と大きさを指定してください。人数が多い卓は枠より高くなり、枠の中でスクロールします。
- 枠の中では何も保存せず、ほかのサイトから何も読み込みません。
