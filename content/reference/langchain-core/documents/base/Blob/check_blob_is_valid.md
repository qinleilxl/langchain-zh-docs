---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/documents/base/Blob/check_blob_is_valid"
title: "check_blob_is_valid"
qualifiedName: "langchain_core.documents.base.Blob.check_blob_is_valid"
descriptionZh: "确认提供了数据或路径中的至少一项。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/base.py#L149"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

确认提供了数据或路径中的至少一项。

## 签名 {#signature}

```python
def check_blob_is_valid(
    cls,
    values: dict[str, Any],
) -> Any:
    ...
```

这是在模型字段验证前运行的 Pydantic 验证器。它检查 `values` 是否有 `data` 或 `path` 键；如果两个键都不存在则抛出 `ValueError`，否则返回传入的值。
