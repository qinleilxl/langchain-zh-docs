---
source: https://reference.langchain.com/python/deepagents/backends/utils/format_grep_matches
title: format_grep_matches
kind: function
descriptionZh: 使用已有的展示规则格式化结构化的 grep 匹配项。
qualifiedName: deepagents.backends.utils.format_grep_matches
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L1150
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

使用已有的展示规则格式化结构化的 grep 匹配项。

`content` 模式下，如果匹配项带有上下文行，则一并显示这些行。

## 签名 {#signature}

```python
def format_grep_matches(
    matches: list[GrepMatch],
    output_mode: Literal["files_with_matches", "content", "count"],
) -> str: ...
```

## 参数 {#parameters}

- <span id="matches"></span>`matches`：待格式化的 `GrepMatch` 列表。
- <span id="output_mode"></span>`output_mode`：输出文件路径（`"files_with_matches"`）、匹配内容（`"content"`）或匹配数（`"count"`）。

## 返回值 {#returns}

返回格式化的字符串。没有匹配时返回 `"No matches found"`。
