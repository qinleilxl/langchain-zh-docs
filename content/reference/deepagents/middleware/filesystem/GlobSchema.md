---
source: https://reference.langchain.com/python/deepagents/middleware/filesystem/GlobSchema
title: GlobSchema
kind: class
descriptionZh: glob 工具的输入结构。
qualifiedName: deepagents.middleware.filesystem.GlobSchema
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/filesystem.py#L1516
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`glob` 工具的输入结构。

## 签名 {#signature}

```python
GlobSchema()
```

## 继承 {#extends}

`BaseModel`

## 字段与属性 {#properties}

- <span id="member-pattern-0"></span>[`pattern`](https://reference.langchain.com/python/deepagents/middleware/filesystem/GlobSchema/pattern)（`str`）：用于匹配文件的 glob 模式，如 `*.py`、`**/*.py` 或 `/subdir/**/*.md`。不含 `/` 的模式按任意层级的文件名匹配；含 `/` 的模式按相对于搜索根目录的路径匹配；以 `/` 开头则锚定在搜索根目录，例如 `/*.py` 只匹配根目录下的文件。以点开头的名称只在模式相应部分也以点开头时匹配。若希望按文件名在任意层级查找，请用 `*.py`；`**/*.py` 中的 `**` 不会进入 `.github` 等以点开头的目录。
- <span id="member-path-1"></span>[`path`](https://reference.langchain.com/python/deepagents/middleware/filesystem/GlobSchema/path)（`str | None = None`）：开始搜索的目录。未指定时使用后端的默认根目录。
