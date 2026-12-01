---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/utils/function_calling/ToolDescription"
title: "ToolDescription"
qualifiedName: "langchain_core.utils.function_calling.ToolDescription"
descriptionZh: "描述可发送给 OpenAI API 的函数工具。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/function_calling.py#L77"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

描述可发送给 OpenAI API 的函数工具。

## 签名 {#signature}

~~~python
class ToolDescription(TypedDict):
    type: Literal["function"]
    function: FunctionDescription
~~~

## 继承关系 {#extends}

`TypedDict`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

~~~python
ToolDescription(
    *,
    type: Literal["function"],
    function: FunctionDescription,
)
~~~

结果是普通 Python 字典。下列键在静态类型检查中均为必需；`TypedDict` 不做运行时校验。

- `type`（`Literal['function']`）：工具类型，在此类型定义中固定为 `"function"`。
- `function`（`FunctionDescription`）：工具的函数定义，包含名称、说明和参数模式。

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain-core/utils/function_calling/ToolDescription/type)：工具类型，在此类型定义中固定为 `"function"`。
- <span id="member-function-1"></span>[`function`](https://reference.langchain.com/python/langchain-core/utils/function_calling/ToolDescription/function)：工具的函数定义，包含名称、说明和参数模式。
