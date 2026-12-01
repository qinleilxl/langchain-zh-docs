---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/delete
title: delete
kind: method
descriptionZh: 在沙箱中删除文件或目录。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.delete
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L2021
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

在沙箱中删除文件或目录。

删除前先检查路径是否存在，并将损坏的符号链接视为存在，以保持与 `FilesystemBackend`、`StateBackend` 一致的行为。探测无法区分路径不存在和无法读取元数据，例如无权搜索父目录。退出状态未知时，不认定路径不存在，仍尝试删除。

目录及内容会递归删除，可能在部分删除后失败。删除命令的退出状态非零时（例如权限不足），会报告失败。

## 签名 {#signature}

```python
def delete(self, file_path: str) -> DeleteResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：要删除的文件或目录的绝对路径。

## 返回值 {#returns}

返回 `DeleteResult`。成功时包含已删除的路径；路径不存在或删除失败时包含错误。
