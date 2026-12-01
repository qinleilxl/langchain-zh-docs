---
source: https://reference.langchain.com/python/deepagents/backends/store/StoreBackend/delete
title: delete
kind: method
descriptionZh: 从存储中删除文件或目录。
qualifiedName: deepagents.backends.store.StoreBackend.delete
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/store.py#L556
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

从存储中删除文件或目录。精确匹配 `file_path` 的键和以 `file_path + "/"` 为前缀的键均会删除，因此目录会递归处理。路径中的 `*` 等通配字符按字面处理。

## 签名 {#signature}

```python
def delete(self, file_path: str) -> DeleteResult: ...
```

## 参数 {#parameters}

- <span id="file_path"></span>`file_path`：要删除的文件或目录路径。

## 返回值 {#returns}

返回 `DeleteResult`。成功时包含传入的 `file_path`；若没有该路径或其下的键，则返回错误。
