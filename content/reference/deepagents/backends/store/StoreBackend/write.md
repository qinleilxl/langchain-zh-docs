---
source: https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/write
title: write
kind: method
descriptionZh: 将文本写入存储。
qualifiedName: deepagents.backends.store.StoreBackend.write
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py#L428
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

将文本写入存储。文件不存在时创建，已经存在时覆盖；覆盖时保留原创建时间戳。

## 签名 {#signature}

```python
def write(
    self,
    file_path: str,
    content: str,
) -> WriteResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：以 `/` 开头的绝对文件路径。
- <span id="content"></span>`content`：要写入的文本内容。

## 返回值 {#returns}

返回包含文件路径的 `WriteResult`。
