---
title: "get_lc_namespace"
kind: "method"
descriptionZh: "返回 LangChain 对象的序列化命名空间。"
qualifiedName: "langchain_core.load.serializable.Serializable.get_lc_namespace"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L152"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

返回 LangChain 对象的序列化命名空间。

默认按 `'.'` 拆分 `cls.__module__`。例如 `langchain_openai.chat_models` 会得到 `["langchain_openai", "chat_models"]`。`lc_id()` 使用该列表构造序列化标识符。

新的合作方集成包不应重写此方法。对于模块路径已经反映包名的类，默认行为即可。一些旧包（如 `langchain-openai` 和 `langchain-anthropic`）仍保留类似 `["langchain", "chat_models", "openai"]` 的历史命名空间，以兼容集成拆出主包之前生成的记录。新包不应照搬这些重写。

反序列化路径的映射由 [`SERIALIZABLE_MAPPING`](https://reference.langchain.com/python/langchain-core/load/mapping/SERIALIZABLE_MAPPING) 单独处理。

## 签名 {#signature}

~~~python
@classmethod
def get_lc_namespace(cls) -> list[str]
~~~

## 返回值 {#returns}

`list[str]`：命名空间的各个部分。
