---
source: https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/glob
title: glob
kind: method
descriptionZh: 查找符合 glob 模式的文件。
qualifiedName: deepagents.backends.filesystem.FilesystemBackend.glob
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/filesystem.py#L1323
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

查找符合 glob 模式的文件。匹配沿用各后端共享的约定，与 grep 的文件筛选一致：

- 不含 `/` 的模式匹配 `path` 下任意深度的基本文件名，例如 `'*.py'` 可以匹配子目录中的 Python 文件。
- 含 `/` 的模式匹配相对于 `path` 的路径，支持 `**`；开头的 `/` 将匹配锚定在搜索根目录。
- 若要匹配以点开头的名称，模式的相应片段必须显式以 `.` 开头。`**` 不进入以点开头的目录，所以 `'*.yml'` 可以匹配 `.github/workflows/ci.yml`，而 `'**/*.yml'` 不可以。

## 签名 {#signature}

```python
def glob(self, pattern: str, path: str | None = None) -> GlobResult: ...
```

## 参数 {#parameters}

- <span id="pattern"></span>`pattern`：要匹配的 glob 模式，例如 `'*.py'`、`'**/*.txt'` 或 `'src/**/*.py'`。
- <span id="path"></span>`path`：搜索根目录，默认使用构造时设定的 `root_dir`（即后端的 `cwd`）。

## 返回值 {#returns}

返回匹配文件组成的 `GlobResult`。遍历超出时间预算时，返回部分结果，并设 `truncated=True`、`truncation_reason="budget"`。匹配器拒绝模式时，返回 `GlobResult(error=..., matches=None)`，不抛出异常。
