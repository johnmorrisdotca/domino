---
title: Embed in an iframe
section: how-to
order: 15
description: Show a table to play on a page that cannot run your script, with one iframe of the embed page.
---

An iframe of the embed page needs no code of your own. It holds one table of Mexican Train to play against the computers, and keeps it apart from your page's styles.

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

## The address

| Key | Values | Without it |
| --- | --- | --- |
| `set` | `9`, `12`, `15` | `12` |
| `players` | `2` to `8` | `4` |
| `length` | `short`, `full` | `short` |
| `doubles` | `one`, `chain` | `one` |
| `mexican` | `any`, `own-first` | `any` |
| `seed` | a whole number above 0 | `2026` |
| `lang` | `en`, `ja`, `fr` | `en` |
| `theme` | `light`, `dark` | the reader's device |

## Notes

- Give the frame a `title` and a size. A table of many players is taller than the frame, and scrolls inside it.
- The frame stores nothing and loads nothing from another site.
