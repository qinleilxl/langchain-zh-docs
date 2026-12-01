---
title: "secrets_from_env"
kind: "attribute"
descriptionZh: "是否允许从环境变量读取密钥。"
qualifiedName: "langchain_core.load.load.Reviver.secrets_from_env"
source: "https://reference.langchain.com/python/langchain-core/load/load/Reviver/secrets_from_env"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py#L424"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

是否允许从环境变量读取密钥。

当标识符在 `secrets_map` 中不存在时，只有启用了此项才会查找环境变量。默认 `False`；处理不可信数据时应保持关闭。

## 签名 {#signature}

~~~python
self.secrets_from_env = secrets_from_env
~~~
