---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/aglob
title: aglob
kind: method
descriptionZh: glob() 的异步版本。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.aglob
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L2130
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`glob()`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/glob) 的异步版本。

通过 `aexecute()` 执行。远端脚本的 `TIME_BUDGET` 仅限制遍历时间，外层还用 `ASYNC_GLOB_TIMEOUT` 限制整个往返，避免沙箱无响应时一直等待。

## 签名 {#signature}

```python
async def aglob(self, pattern: str, path: str | None = None) -> GlobResult: ...
```

## 参数 {#parameters}

- <span id="pattern"></span>`pattern`：用来匹配文件路径的 glob 模式。
- <span id="path"></span>`path`：搜索的起始目录。

## 返回值 {#returns}

返回匹配项或错误；不完整的搜索结果可带有截断标记。
