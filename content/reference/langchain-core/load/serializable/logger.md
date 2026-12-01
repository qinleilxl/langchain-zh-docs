---
title: "logger"
kind: "attribute"
descriptionZh: "序列化模块使用的 Python 日志记录器。"
qualifiedName: "langchain_core.load.serializable.logger"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/logger"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L19"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

序列化模块使用的 Python 日志记录器。

按当前模块名创建；例如提取对象的模块名或类名失败时，会记录调试信息。

## 签名 {#signature}

~~~python
logger = logging.getLogger(__name__)
~~~
