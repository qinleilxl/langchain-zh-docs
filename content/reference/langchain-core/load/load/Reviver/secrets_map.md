---
title: "secrets_map"
kind: "attribute"
descriptionZh: "由调用者显式提供的密钥映射。"
qualifiedName: "langchain_core.load.load.Reviver.secrets_map"
source: "https://reference.langchain.com/python/langchain-core/load/load/Reviver/secrets_map"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L425"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

由调用者显式提供的密钥映射。

键是序列化记录引用的密钥标识符，值是密钥内容。未提供时为空字典；只应包含对象需要的值。

## 签名 {#signature}

~~~python
self.secrets_map = secrets_map or {}
~~~
