---
source: https://reference.langchain.com/python/deepagents/backends/utils/check_empty_content
title: check_empty_content
kind: function
descriptionZh: 检查文件内容是否为空或只含空白字符。
qualifiedName: deepagents.backends.utils.check_empty_content
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L438
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

检查文件内容是否为空或只含空白字符。

## 签名 {#signature}

```python
def check_empty_content(content: str) -> str | None: ...
```

## 参数 {#parameters}

- <span id="content"></span>`content`：要检查的文本。

## 返回值 {#returns}

为空时返回 `EMPTY_CONTENT_WARNING`，其他情况返回 `None`。
