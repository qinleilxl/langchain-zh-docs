---
source: https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/aedit
title: aedit
kind: method
descriptionZh: edit() 的异步版本。
qualifiedName: deepagents.backends.composite.CompositeBackend.aedit
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/composite.py#L764
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

[`edit()`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend/edit) 的异步版本。

## 签名 {#signature}

```python
async def aedit(
    self,
    file_path: str,
    old_string: str,
    new_string: str,
    replace_all: bool = False,
) -> EditResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：以 `/` 开头的绝对文件路径。
- <span id="old_string"></span>`old_string`：要查找并替换的原字符串。
- <span id="new_string"></span>`new_string`：用于替换的字符串。
- <span id="replace_all"></span>`replace_all`：为 `True` 时要求替换所有匹配项。

## 返回值 {#returns}

返回 `EditResult`，其中保留后端给出的替换次数 `occurrences` 或错误 `error`。有结果路径时，`path` 使用调用方传入的原始路径。
