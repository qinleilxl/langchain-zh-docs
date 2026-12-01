---
source: https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/grep
title: grep
kind: method
descriptionZh: 在存储中的文件内搜索指定的字面文本。
qualifiedName: deepagents.backends.store.StoreBackend.grep
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py#L601
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

在存储中的文件内搜索指定的字面文本。

## 签名 {#signature}

```python
def grep(
    self,
    pattern: str,
    path: str | None = None,
    glob: str | None = None,
    *,
    max_count: int | None = None,
) -> GrepResult: ...
```

## 参数 {#parameters}

- <span id="pattern"></span>`pattern`：要查找的字面字符串，不作正则表达式解析。
- <span id="path"></span>`path`：要搜索的目录或文件。
- <span id="glob"></span>`glob`：可选的 glob 模式，只筛选文件名或路径，不筛选内容。
- <span id="max_count"></span>`max_count`：所有文件合计的匹配条数上限。为 `None` 时不设此上限；结果被截断时标记 `truncated=True`。

## 返回值 {#returns}

返回 `GrepResult`，其中包含匹配项或错误。
