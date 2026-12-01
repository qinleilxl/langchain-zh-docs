---
title: "lc_secrets"
kind: "property"
descriptionZh: "构造参数名称到密钥标识符的映射。"
qualifiedName: "langchain_core.load.serializable.Serializable.lc_secrets"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L179"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

构造参数名称到密钥标识符的映射。

例如 `{"openai_api_key": "OPENAI_API_KEY"}`。序列化时，对应的密钥值会以引用替换。基类默认返回空字典。

## 签名 {#signature}

~~~python
@property
def lc_secrets(self) -> dict[str, str]: ...
~~~
