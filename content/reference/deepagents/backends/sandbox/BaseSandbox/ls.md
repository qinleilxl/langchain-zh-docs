---
source: https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox/ls
title: ls
kind: method
descriptionZh: 使用沙箱中的 os.scandir() 读取目录，返回带文件元数据的结构化列表。
qualifiedName: deepagents.backends.sandbox.BaseSandbox.ls
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/sandbox.py#L1703
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

使用沙箱中的 `os.scandir()` 读取目录，返回带文件元数据的结构化列表。

## 签名 {#signature}

```python
def ls(self, path: str) -> LsResult: ...
```

## 参数 {#parameters}

- <span id="path"></span>`path`：以 `/` 开头的绝对目录路径。

## 返回值 {#returns}

返回 `LsResult`，其中包含目录条目或错误。
