---
source: https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/ls
title: ls
kind: method
descriptionZh: 列出指定目录中直接包含的文件与子目录，不递归。
qualifiedName: deepagents.backends.store.StoreBackend.ls
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py#L306
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

列出指定目录中直接包含的文件与子目录，不递归。

## 签名 {#signature}

```python
def ls(self, path: str) -> LsResult: ...
```

## 参数 {#parameters}

- <span id="path"></span>`path`：以 `/` 开头的绝对目录路径。

## 返回值 {#returns}

返回 `LsResult`，其 `entries` 中是 `FileInfo` 形式的字典。目录路径以 `/` 结尾，且 `is_dir=True`。
