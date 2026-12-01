---
title: "to_json_not_implemented"
kind: "method"
descriptionZh: "为当前对象生成不可序列化的占位记录。"
qualifiedName: "langchain_core.load.serializable.Serializable.to_json_not_implemented"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L306"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为当前对象生成不可序列化的占位记录。

该方法调用同名模块函数，以保留对象标识和能够取得的字符串表示。

## 签名 {#signature}

~~~python
def to_json_not_implemented(self) -> SerializedNotImplemented
~~~

## 返回值 {#returns}

`SerializedNotImplemented`：占位记录。
