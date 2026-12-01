---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/utils/strings/sanitize_for_postgres"
title: "sanitize_for_postgres"
qualifiedName: "langchain_core.utils.strings.sanitize_for_postgres"
descriptionZh: "删除或替换 PostgreSQL 文本字段不接受的 NUL 字符。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/strings.py#L49"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

删除或替换 PostgreSQL 文本字段不接受的 NUL 字符。

PostgreSQL 的文本字段不允许 NUL（`0x00`）字符；写入含此字符的文档可能触发 `psycopg.DataError`。此函数只处理 NUL，不执行数据库操作。

## 签名 {#signature}

~~~python
sanitize_for_postgres(text: str, replacement: str = "") -> str
~~~

## 参数 {#parameters}

- <span id="text"></span>`text`（`str`）：待处理的字符串。
- <span id="replacement"></span>`replacement`（`str`）：用于替换各个 NUL 字符的字符串；默认为空字符串，即删除这些字符。

## 返回值 {#returns}

`str`：已替换或删除 NUL 字符的文本。

## 示例 {#examples}

### 移除或替换 NUL 字符 {#example-1}

~~~pycon
>>> sanitize_for_postgres("Hello\\x00world")
'Helloworld'
>>> sanitize_for_postgres("Hello\\x00world", " ")
'Hello world'
~~~

原文代码保留为上游所写的两个反斜杠。实际运行时，应把输入里的 `\\x00` 写成单个反斜杠的 `\x00`，才能在 Python 字符串中产生 NUL 字符。
