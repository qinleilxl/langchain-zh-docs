---
title: "lc_attributes"
kind: "property"
descriptionZh: "指定要纳入序列化关键字参数的附加属性。"
qualifiedName: "langchain_core.load.serializable.Serializable.lc_attributes"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L187"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

指定要纳入序列化关键字参数的附加属性。

属性以名称和值组成的字典提供，且必须能被构造函数接收。默认返回空字典。

## 签名 {#signature}

~~~python
@property
def lc_attributes(self) -> dict[str, Any]: ...
~~~
