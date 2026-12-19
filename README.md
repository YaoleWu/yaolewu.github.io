# wuyaole

[English](https://yaolewu.github.io/) · [简体中文](https://yaolewu.github.io/zh/) · [GitHub profile](https://github.com/YaoleWu)

My personal site features [inference benchmarks](https://yaolewu.github.io/#performance), merged contributions and [Repository Memory](https://github.com/YaoleWu/repository-memory). Expand a result to see the workload and trade-offs, or follow the PR number to the upstream discussion.

## Local preview

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [the English page](http://127.0.0.1:8000/) or [the Chinese page](http://127.0.0.1:8000/zh/). There is no build step.

## Updating the site

Edit [index.html](index.html) and [zh/index.html](zh/index.html) together. Both pages share styles, icons and interaction code. Keep section IDs identical so readers can switch languages without losing their place. The benchmark section records PR status on the date shown. The [GitHub profile](https://github.com/YaoleWu/YaoleWu) refreshes its list of open PRs daily.

The desk illustration was generated with OpenAI image generation using my earlier profile artwork as a reference.
