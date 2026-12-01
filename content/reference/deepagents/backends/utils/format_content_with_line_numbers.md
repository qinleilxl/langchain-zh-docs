---
source: https://reference.langchain.com/python/deepagents/backends/utils/format_content_with_line_numbers
title: format_content_with_line_numbers
kind: function
descriptionZh: 为文件内容添加行号。
qualifiedName: deepagents.backends.utils.format_content_with_line_numbers
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L363
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

为文件内容添加行号。

超过 `MAX_LINE_LENGTH` 的行分段，并使用续行编号（如 `5.1`、`5.2`）。行号标记与原始内容之间隔两个空格，避免把原文中的制表符与分隔符混淆。

## 签名 {#signature}

```python
def format_content_with_line_numbers(
    content: str | list[str],
    start_line: int = 1,
) -> str: ...
```

## 参数 {#parameters}

- <span id="content"></span>`content`：字符串或按行组成的字符串列表。
- <span id="start_line"></span>`start_line`：起始行号。

## 返回值 {#returns}

返回附有行号和续行编号的格式化文本。
