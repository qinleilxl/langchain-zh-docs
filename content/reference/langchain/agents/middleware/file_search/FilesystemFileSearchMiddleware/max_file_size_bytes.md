---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/file_search/FilesystemFileSearchMiddleware/max_file_size_bytes"
title: "max_file_size_bytes"
qualifiedName: "langchain.agents.middleware.file_search.FilesystemFileSearchMiddleware.max_file_size_bytes"
descriptionZh: "Python 内容搜索后备实现使用的单文件大小上限，以字节计。构造参数 `max_file_size_mb` 每单位换算为 1,048,576 字节。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/file_search.py#L151"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

Python 内容搜索后备实现使用的单文件大小上限，以字节计。构造参数 `max_file_size_mb` 每单位换算为 1,048,576 字节。

## 签名 {#signature}

```python
self.max_file_size_bytes = max_file_size_mb * 1024 * 1024
```
