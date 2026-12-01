---
source: https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/edit
title: edit
kind: method
descriptionZh: 通过替换字符串的匹配项编辑存储中的文本文件。
qualifiedName: deepagents.backends.store.StoreBackend.edit
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py#L474
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

通过替换字符串的匹配项编辑存储中的文本文件。以 Base64 保存的二进制文件不支持文本替换。

## 签名 {#signature}

```python
def edit(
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
- <span id="replace_all"></span>`replace_all`：为 `True` 时替换全部匹配；为 `False` 时只允许恰好匹配一次。

## 返回值 {#returns}

返回 `EditResult`。成功时提供 `path` 和替换次数 `occurrences`，失败时提供 `error`。
