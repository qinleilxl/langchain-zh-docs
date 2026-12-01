---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/file_search/FilesystemFileSearchMiddleware/root_path"
title: "root_path"
qualifiedName: "langchain.agents.middleware.file_search.FilesystemFileSearchMiddleware.root_path"
descriptionZh: "文件搜索限制在此根目录内。中间件在初始化时将给定路径解析为绝对路径。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/file_search.py#L149"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

文件搜索限制在此根目录内。中间件在初始化时将给定路径解析为绝对路径。

## 签名 {#signature}

```python
self.root_path = Path(root_path).resolve()
```
