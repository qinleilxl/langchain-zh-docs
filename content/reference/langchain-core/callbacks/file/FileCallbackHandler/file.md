---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/file"
title: "file"
qualifiedName: "langchain_core.callbacks.file.FileCallbackHandler.file"
descriptionZh: "供处理器写入的文本文件对象，以 UTF-8 编码打开。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/file.py#L75"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

供处理器写入的文本文件对象，以 UTF-8 编码打开。

## 签名 {#signature}

```python
self.file: TextIO = cast('TextIO', Path(self.filename).open(self.mode, encoding='utf-8'))
```
