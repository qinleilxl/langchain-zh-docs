---
source: https://reference.langchain.com/python/deepagents/backends/utils/to_posix_path
title: to_posix_path
kind: function
descriptionZh: 将反斜杠统一改为正斜杠，供 PurePosixPath 使用。
qualifiedName: deepagents.backends.utils.to_posix_path
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L822
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

将反斜杠统一改为正斜杠，供 `PurePosixPath` 使用。

Windows 后端返回的原生路径可能含反斜杠。`PurePosixPath` 会把它们当作文件名字符，导致 `PurePosixPath(r"C:\a\b").name` 返回整个字符串，而不是 `"b"`，因此需要先规范化。

这是一种尽力而为的转换：POSIX 文件名中的字面反斜杠也会被替换。不能只根据当前进程的 `os.sep` 转换，因为非 Windows 进程也可能收到 Windows 路径。

## 签名 {#signature}

```python
def to_posix_path(path: str) -> str: ...
```

## 参数 {#parameters}

- <span id="path"></span>`path`：可能含反斜杠作为分隔符的路径。

## 返回值 {#returns}

返回将每个反斜杠替换为 `/` 后的路径。只使用正斜杠的输入保持不变。
