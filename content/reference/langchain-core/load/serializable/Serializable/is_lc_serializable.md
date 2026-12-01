---
title: "is_lc_serializable"
kind: "method"
descriptionZh: "判断类是否允许序列化。"
qualifiedName: "langchain_core.load.serializable.Serializable.is_lc_serializable"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L139"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

判断类是否允许序列化。

仅继承 `Serializable` 不会自动启用序列化，以免意外写出不应序列化的对象。需要支持序列化的类应显式启用。

## 签名 {#signature}

~~~python
@classmethod
def is_lc_serializable(cls) -> bool
~~~

## 返回值 {#returns}

`bool`：该类是否允许序列化。基类默认返回 `False`。
