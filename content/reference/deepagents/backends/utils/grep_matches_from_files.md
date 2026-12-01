---
source: https://reference.langchain.com/python/deepagents/backends/utils/grep_matches_from_files
title: grep_matches_from_files
kind: function
descriptionZh: 在内存中的文件映射内按字面文本搜索，返回结构化匹配项，不作正则匹配。
qualifiedName: deepagents.backends.utils.grep_matches_from_files
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L1091
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

在内存中的文件映射内按字面文本搜索，返回结构化匹配项，不作正则匹配。

设置 `max_count` 后最多返回该数量的匹配。只有发现更多匹配时才立即停止并标记 `truncated=True`；匹配数恰好达到上限且没有遗漏时，仍标记 `truncated=False`。

匹配器拒绝 `glob` 筛选模式时，在 `GrepResult.error` 中报告错误，不抛出异常。这让后端在作为工具调用时仍能向用户返回错误信息。

## 签名 {#signature}

```python
def grep_matches_from_files(
    files: dict[str, Any],
    pattern: str,
    path: str | None = None,
    glob: str | None = None,
    *,
    max_count: int | None = None,
) -> GrepResult: ...
```

## 参数 {#parameters}

- <span id="files"></span>`files`：从文件路径到文件数据的映射。以 Base64 保存的文件会跳过。
- <span id="pattern"></span>`pattern`：要查找的字面字符串。
- <span id="path"></span>`path`：可选的搜索路径，用于收窄搜索范围。
- <span id="glob"></span>`glob`：可选的路径筛选模式。
- <span id="max_count"></span>`max_count`：最多返回的匹配条数；为 `None` 时不设此上限。

## 返回值 {#returns}

返回 `GrepResult`，包含匹配项及其截断状态，或错误。
