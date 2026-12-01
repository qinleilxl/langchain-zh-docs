---
source: https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/write
title: write
kind: method
descriptionZh: 将文本写入文件。
qualifiedName: deepagents.backends.filesystem.FilesystemBackend.write
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/filesystem.py#L505
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

将文本写入文件。文件不存在时创建，已经存在时覆盖。

## 签名 {#signature}

```python
def write(
    self,
    file_path: str,
    content: str,
) -> WriteResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：要写入的文件路径。
- <span id="content"></span>`content`：要写入文件的文本。

## 返回值 {#returns}

返回 `WriteResult`。成功时提供 `path`，失败时提供 `error`。
