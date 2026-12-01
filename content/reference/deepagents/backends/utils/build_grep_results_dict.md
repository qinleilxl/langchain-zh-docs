---
source: https://reference.langchain.com/python/deepagents/backends/utils/build_grep_results_dict
title: build_grep_results_dict
kind: function
descriptionZh: 把结构化的 grep 匹配项按路径分组，转换为原有格式化器接受的字典。
qualifiedName: deepagents.backends.utils.build_grep_results_dict
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L1142
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

把结构化的 grep 匹配项按路径分组，转换为原有格式化器接受的字典。

## 签名 {#signature}

```python
def build_grep_results_dict(matches: list[GrepMatch]) -> dict[str, list[tuple[int, str]]]: ...
```

## 参数 {#parameters}

- <span id="matches"></span>`matches`：结构化的 `GrepMatch` 列表。

## 返回值 {#returns}

返回以文件路径为键的字典，值为 `(行号, 文本)` 元组列表；同一路径下保留原有匹配顺序。
