---
title: "dumps"
kind: "function"
descriptionZh: "将对象序列化为 JSON 字符串。"
qualifiedName: "langchain_core.load.dump.dumps"
source: "https://reference.langchain.com/python/langchain-core/load/dump/dumps"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/dump.py#L70"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将对象序列化为 JSON 字符串。

序列化时，含有 `'lc'` 键的普通字典会自动转义，以免被误判为 LangChain 序列化记录。反序列化时会移除转义标记，恢复普通字典。

## 签名 {#signature}

~~~python
def dumps(obj: Any, *, pretty: bool = False, **kwargs: Any) -> str
~~~

## 参数 {#parameters}

- <span id="obj"></span>`obj: Any`：要序列化的对象。
- <span id="pretty"></span>`pretty: bool`（默认 `False`）：是否以便于阅读的格式输出。为 `True` 时默认缩进两个空格，也可以通过 `indent` 指定缩进。
- <span id="kwargs"></span>`**kwargs: Any`：传给 `json.dumps()` 的额外关键字参数。

## 返回值 {#returns}

`str`：对象的 JSON 字符串表示。

## 异常 {#raises}

`ValueError`：传入了不支持的 `default` 关键字参数。
