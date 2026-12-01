---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/grep
title: grep
kind: method
descriptionZh: 搜索文件中包含指定字面文本的位置。
qualifiedName: deepagents.backends.composite.CompositeBackend.grep
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L459
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

搜索文件中包含指定字面文本的位置。

搜索路径命中路由时，只搜索对应后端。传入 `"/"` 或 `None` 时搜索所有后端，其他路径只搜索默认后端。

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
- <span id="path"></span>`path`：限定搜索路径。为 `None` 或 `"/"` 时搜索所有后端。
- <span id="glob"></span>`glob`：可选的文件名筛选模式，例如 `"*.py"` 或 `"**/*.txt"`。筛选对象是文件名，不是文件内容。
- <span id="max_count"></span>`max_count`：所有后端合计的匹配条数上限。为 `None` 时不设此上限。当某条路由恰好用完预算时，会跳过其余路由并标记 `truncated=True`，即使剩余路由实际上没有匹配。这是保守标记，可能多报，不会漏报。

## 返回值 {#returns}

返回 `GrepResult`，包含匹配项或错误。

## 示例 {#examples}

```python
result = composite.grep("TODO", path="/memories/")
result = composite.grep("error", path="/")
result = composite.grep("import", path="/", glob="*.py")
```
