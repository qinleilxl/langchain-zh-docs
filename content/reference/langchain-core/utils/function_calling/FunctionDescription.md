---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/utils/function_calling/FunctionDescription"
title: "FunctionDescription"
qualifiedName: "langchain_core.utils.function_calling.FunctionDescription"
descriptionZh: "描述可发送给大语言模型（LLM）的可调用函数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/function_calling.py#L64"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

描述可发送给大语言模型（LLM）的可调用函数。

## 签名 {#signature}

~~~python
class FunctionDescription(TypedDict):
    name: str
    description: str
    parameters: dict[str, Any]
~~~

## 继承关系 {#extends}

`TypedDict`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

~~~python
FunctionDescription(
    *,
    name: str,
    description: str,
    parameters: dict[str, Any],
)
~~~

结果是普通 Python 字典。下列键在静态类型检查中均为必需；`TypedDict` 不做运行时校验。

- `name`（`str`）：传给模型的函数名称。
- `description`（`str`）：向模型说明函数的用途。
- `parameters`（`dict[str, Any]`）：描述函数参数的 JSON Schema 字典。

## 属性 {#properties}

- <span id="member-name-0"></span>[`name`](https://reference.langchain.com/python/langchain-core/utils/function_calling/FunctionDescription/name)：传给模型的函数名称。
- <span id="member-description-1"></span>[`description`](https://reference.langchain.com/python/langchain-core/utils/function_calling/FunctionDescription/description)：向模型说明函数的用途。
- <span id="member-parameters-2"></span>[`parameters`](https://reference.langchain.com/python/langchain-core/utils/function_calling/FunctionDescription/parameters)：描述函数参数的 JSON Schema 字典。
