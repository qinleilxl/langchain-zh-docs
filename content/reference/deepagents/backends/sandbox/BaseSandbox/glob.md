---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/glob
title: glob
kind: method
descriptionZh: 查找符合 glob 模式的文件，返回结构化的 GlobResult。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.glob
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L2120
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

查找符合 glob 模式的文件，返回结构化的 `GlobResult`。

返回绝对路径，便于文件系统权限检查按 `deny` 规则处理结果。

## 签名 {#signature}

```python
def glob(self, pattern: str, path: str | None = None) -> GlobResult: ...
```

## 参数 {#parameters}

- <span id="pattern"></span>`pattern`：用来匹配文件路径的 glob 模式。
- <span id="path"></span>`path`：搜索的起始目录。

## 返回值 {#returns}

返回匹配项或错误；不完整的搜索结果可带有截断标记。
