---
source: https://reference.langchain.com/python/deepagents/backends/utils/sanitize_tool_call_id
title: sanitize_tool_call_id
kind: function
descriptionZh: 将工具调用 ID 转为长度受限、适合作为单段路径的字符串。
qualifiedName: deepagents.backends.utils.sanitize_tool_call_id
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L355
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

将工具调用 ID 转为长度受限、适合作为单段路径的字符串。

## 签名 {#signature}

```python
def sanitize_tool_call_id(tool_call_id: str) -> str: ...
```

## 参数 {#parameters}

- <span id="tool_call_id"></span>`tool_call_id`：原始工具调用 ID。

## 返回值 {#returns}

返回转换后的路径片段；超出长度限制时，返回以 `call-` 开头的 SHA-256 摘要形式。
