---
title: "to_json"
kind: "method"
descriptionZh: "生成对象的 LangChain 序列化记录。"
qualifiedName: "langchain_core.load.serializable.Serializable.to_json"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L228"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

生成对象的 LangChain 序列化记录。

可序列化的对象生成包含类标识符和构造关键字参数的记录。已声明的密钥值替换为引用；未启用序列化的对象生成占位记录。若需要 JSON 字符串，应使用 `dumps()`。

## 签名 {#signature}

~~~python
def to_json(self) -> SerializedConstructor | SerializedNotImplemented
~~~

## 返回值 {#returns}

`SerializedConstructor | SerializedNotImplemented`：构造记录或不可序列化的占位记录。

## 异常 {#raises}

`ValueError`：类仍使用已弃用的 `lc_namespace` 或 `lc_serializable` 属性。
