---
source: https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/delete
title: delete
kind: method
descriptionZh: 删除文件系统中的文件或目录。
qualifiedName: deepagents.backends.filesystem.FilesystemBackend.delete
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/filesystem.py#L604
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

删除文件系统中的文件或目录。

普通文件直接删除，目录及其内容递归删除。符号链接只移除链接本身，不跟随到目标。

## 签名 {#signature}

```python
def delete(self, file_path: str) -> DeleteResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：要删除的文件或目录路径。

## 返回值 {#returns}

返回 `DeleteResult`。成功时包含已删除的路径；路径不存在或删除失败时返回错误。递归删除可能在移除部分内容后失败，例如某个子项不可写。
