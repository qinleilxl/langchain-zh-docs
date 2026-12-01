---
title: "DISALLOW_LOAD_FROM_PATH"
kind: "attribute"
descriptionZh: "不允许仅按记录中的路径导入的命名空间。"
qualifiedName: "langchain_core.load.load.DISALLOW_LOAD_FROM_PATH"
source: "https://reference.langchain.com/python/langchain-core/load/load/DISALLOW_LOAD_FROM_PATH"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L152"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

不允许仅按记录中的路径导入的命名空间。

对于这些命名空间，类路径必须能在序列化映射中查到，否则不予还原。

## 签名 {#signature}

~~~python
DISALLOW_LOAD_FROM_PATH = [
    "langchain_community",
    "langchain",
]
~~~
