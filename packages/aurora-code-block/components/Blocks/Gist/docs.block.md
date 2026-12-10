---
block: gistBlock
title: Gist Block
---

Embeds a [GitHub Gist](https://gist.github.com/), whole or one of its files, with an optional caption.

### Fields

- `gistId`: the user and the id of the Gist, as in `user/0123abcd`.
- `file`: the name of one file of the Gist, to show only that file.
- `caption_title` and `caption_description`: the caption below the Gist.
- `blockWidth`, `align` and `size`: the width of the block in the page, its alignment (`left`, `center` or `right`) and its size (`s`, `m` or `l`).

### Example

```json
{
  "@type": "gistBlock",
  "gistId": "user/0123abcd",
  "file": "docker-compose.yml"
}
```
