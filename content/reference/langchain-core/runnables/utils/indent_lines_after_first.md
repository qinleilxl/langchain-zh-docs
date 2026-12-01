---
source: https://reference.langchain.com/python/langchain-core/runnables/utils/indent_lines_after_first
title: indent_lines_after_first
kind: function
descriptionZh: 缩进除第一行以外的各行文本。
qualifiedName: langchain_core.runnables.utils.indent_lines_after_first
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/utils.py#L454
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

缩进除第一行以外的各行文本。

## 签名 {#signature}

```python
def indent_lines_after_first(text: str, prefix: str) -> str:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="text"></span>`text` | `str` | 是 | 需要缩进的文本。 |
| <span id="prefix"></span>`prefix` | `str` | 是 | 用于确定应缩进多少空格。 |

## 返回值 {#returns}

`str`

完成缩进后的文本。
