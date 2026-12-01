---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/close"
title: "close"
qualifiedName: "langchain_core.callbacks.file.FileCallbackHandler.close"
descriptionZh: "如果文件已打开，就关闭它。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/file.py#L116"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

如果文件已打开，就关闭它。

此方法可以安全地重复调用，只会关闭当前处于打开状态的文件。

## 签名 {#signature}

```python
def close(
    self,
) -> None:
    ...
```
