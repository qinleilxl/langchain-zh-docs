---
source: https://reference.langchain.com/python/deepagents/middleware/_message_eviction/ContentPreview
title: ContentPreview
kind: class
descriptionZh: 渲染后的预览及生成预览时省略了哪些内容的记录。
qualifiedName: deepagents.middleware._message_eviction.ContentPreview
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/_message_eviction.py#L64
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

渲染后的预览及生成预览时省略了哪些内容的记录。

这些标志由生成 `text` 的代码设置，而非从输出里推断；原始内容可能刚好有一行 `... [N lines truncated] ...`，不能把它当作真的截断标记。两个标志分别记录不同的内容损失，也可能同时为真，因此应分别检查。

## 签名 {#signature}

```python
ContentPreview(
    self,
    text: str,
    lines_omitted: bool,
    lines_clipped: bool,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    text: str,
    lines_omitted: bool,
    lines_clipped: bool,
) -> None
```

## 字段与属性 {#properties}

- <span id="member-text-0"></span>[`text`](https://reference.langchain.com/python/deepagents/middleware/_message_eviction/ContentPreview/text)（`str`）：带行号的预览文本。
- <span id="member-lines_omitted-1"></span>[`lines_omitted`](https://reference.langchain.com/python/deepagents/middleware/_message_eviction/ContentPreview/lines_omitted)（`bool`）：是否省略中间的整行，并在该处插入截断标记。
- <span id="member-lines_clipped-2"></span>[`lines_clipped`](https://reference.langchain.com/python/deepagents/middleware/_message_eviction/ContentPreview/lines_clipped)（`bool`）：是否至少有一行在 `PREVIEW_LINE_CHAR_LIMIT` 字符处被截短。
