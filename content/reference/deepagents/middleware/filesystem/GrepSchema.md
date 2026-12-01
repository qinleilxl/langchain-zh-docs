---
source: https://reference.langchain.com/python/deepagents/middleware/filesystem/GrepSchema
title: GrepSchema
kind: class
descriptionZh: grep 工具的输入结构。
qualifiedName: deepagents.middleware.filesystem.GrepSchema
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/filesystem.py#L1533
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

`grep` 工具的输入结构。

## 签名 {#signature}

```python
GrepSchema()
```

## 继承 {#extends}

`BaseModel`

## 字段与属性 {#properties}

- <span id="member-pattern-0"></span>[`pattern`](https://reference.langchain.com/python/deepagents/middleware/filesystem/GrepSchema/pattern)（`str`）：要搜索的字面文本，不是正则表达式。
- <span id="member-path-1"></span>[`path`](https://reference.langchain.com/python/deepagents/middleware/filesystem/GrepSchema/path)（`str | None = None`）：搜索目录，默认使用当前工作目录。
- <span id="member-glob-2"></span>[`glob`](https://reference.langchain.com/python/deepagents/middleware/filesystem/GrepSchema/glob)（`str | None = None`）：筛选要搜索的文件的 glob 模式，如 `*.py` 或 `*.ts`，不是正则。无 `/` 时按任意层级的文件名匹配；有 `/` 时按相对于搜索根目录的路径匹配，例如 `src/**/*.py`。这是工具内的文件筛选，不会调用另一个 `glob` 工具。并非所有后端都支持 `*.{ts,tsx}` 这样的花括号展开；分别按扩展名搜索更可靠。
- <span id="member-output_mode-3"></span>[`output_mode`](https://reference.langchain.com/python/deepagents/middleware/filesystem/GrepSchema/output_mode)（`Literal["files_with_matches", "content", "count"] = "files_with_matches"`）：返回文本的格式。`"files_with_matches"`（默认）每行输出一个有匹配结果的文件路径；`"content"` 按文件分组，在 `<path>:` 标题下以缩进的 `<line_number>: <line text>` 展示每条匹配行，不含上下文；`"count"` 每个文件输出一行 `<path>: <match_count>`。
- <span id="member-max_count-4"></span>[`max_count`](https://reference.langchain.com/python/deepagents/middleware/filesystem/GrepSchema/max_count)（`int | None = None`）：所有文件合计返回的最大匹配数，若填写必须大于零。未填写时使用配置中的默认值。如果达到上限后还有匹配项，结果会截断并标注；可缩小搜索范围来查找其余结果。
