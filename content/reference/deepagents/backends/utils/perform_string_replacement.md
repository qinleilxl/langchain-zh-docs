---
source: https://reference.langchain.com/python/deepagents/backends/utils/perform_string_replacement
title: perform_string_replacement
kind: function
descriptionZh: 替换字符串，并检查原字符串的匹配次数。
qualifiedName: deepagents.backends.utils.perform_string_replacement
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L697
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

替换字符串，并检查原字符串的匹配次数。

拒绝空的待替换字符串，以及找不到匹配的情况。若待替换字符串末尾多了换行符而原文没有相应的文件末尾换行符，会明确提示，不会放宽匹配规则。

## 签名 {#signature}

```python
def perform_string_replacement(
    content: str,
    old_string: str,
    new_string: str,
    replace_all: bool = False,
) -> tuple[str, int] | str: ...
```

## 参数 {#parameters}

- <span id="content"></span>`content`：原文。
- <span id="old_string"></span>`old_string`：要查找并替换的字符串。
- <span id="new_string"></span>`new_string`：替换后的字符串。
- <span id="replace_all"></span>`replace_all`：是否替换所有匹配项。为 `False` 时必须恰好匹配一次。

## 返回值 {#returns}

成功时返回 `(new_content, occurrences)`；失败时返回错误消息字符串。
