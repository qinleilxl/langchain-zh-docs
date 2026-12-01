---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/agrep
title: agrep
kind: method
descriptionZh: grep() 的异步版本。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.agrep
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L2093
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`grep()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/grep) 的异步版本。

通过 `aexecute()` 执行，并设有异步超时保护。

## 签名 {#signature}

```python
async def agrep(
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
- <span id="path"></span>`path`：要搜索的目录或文件；默认为 `"."`。
- <span id="glob"></span>`glob`：可选的 glob 筛选模式。不含 `/` 的模式（如 `'*.py'`）通过 `grep --include` 匹配任意深度的基本文件名；含 `/` 的模式（如 `'src/**/*.py'`）由 Python 在进程中匹配相对于搜索根目录的路径。
- <span id="max_count"></span>`max_count`：所有文件合计的匹配条数上限。传入 `None` 时不设上限；达到限制时停止搜索并标记 `truncated=True`。

## 返回值 {#returns}

返回 `GrepResult`，成功时包含一组 `GrepMatch` 字典，失败时设置 `error`。
