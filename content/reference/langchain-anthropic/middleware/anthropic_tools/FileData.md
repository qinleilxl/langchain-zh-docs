---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FileData"
title: "FileData"
kind: "class"
descriptionZh: "用于存储文件内容的数据结构。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.anthropic_tools.FileData"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/anthropic_tools.py#L47"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

用于存储文件内容的数据结构。


## 签名 {#signature}


~~~python
FileData()
~~~


## 继承 {#extends}

- `TypedDict`

## 构造函数 {#constructors}


~~~python
__init__(
    content: list[str],
    created_at: str,
    modified_at: str,
)
~~~

| 名称 | 类型 |
|---|---|
| `content` | `list[str]` |
| `created_at` | `str` |
| `modified_at` | `str` |

## 属性 {#properties}

- <span id="member-content-0"></span>[`content: list[str]Lines of the file.`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FileData/content)
- <span id="member-created_at-1"></span>[`created_at: strISO 8601 timestamp of file creation.`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FileData/created_at)
- <span id="member-modified_at-2"></span>[`modified_at: strISO 8601 timestamp of last modification.`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FileData/modified_at)
