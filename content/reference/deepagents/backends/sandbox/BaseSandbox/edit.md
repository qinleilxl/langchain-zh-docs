---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/edit
title: edit
kind: method
descriptionZh: 匹配精确的字符串并替换。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.edit
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L1827
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

匹配精确的字符串并替换。

当原字符串和替换字符串合计不超过 `_EDIT_INLINE_MAX_BYTES` 字节时，通过 `execute()` 在沙箱端运行替换脚本，只需一次往返。数据较大时，将新旧字符串作为临时文件上传，再在沙箱端替换；待编辑文件不会离开沙箱。

`read()` 会把 CRLF 换行规范化为 LF，供模型处理。因此脚本会先匹配原样的 `old_string`，再尝试 CRLF 和 LF 变体，并对 `new_string` 应用同样的转换，以保留原有换行风格。对于混用换行符的文件，`replace_all=True` 只替换首个能匹配的风格，其他匹配可通过后续编辑处理。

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
