---
source: https://reference.langchain.com/python/langchain-core/tools/base/BaseTool
title: BaseTool
kind: class
descriptionZh: 所有 LangChain 工具的抽象基类。
qualifiedName: langchain_core.tools.base.BaseTool
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L434
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

定义 LangChain 工具须实现的通用接口。Agent 可调用工具执行具体操作。

## 签名 {#signature}

```python
BaseTool(
    self,
    **kwargs: Any,
)
```

## 继承关系 {#extends}

- `RunnableSerializable[str | dict[str, Any] | ToolCall, Any]`

## 构造器 {#constructors}

```python
__init__(
    self,
    **kwargs: Any,
) -> None
```

| 名称 | 类型 |
| --- | --- |
| `kwargs` | `Any` |

## 属性 {#properties}

- `name`
- `description`
- `args_schema`
- `return_direct`
- `verbose`
- `callbacks`
- `tags`
- `metadata`
- `handle_tool_error`
- `handle_validation_error`
- `response_format`
- `extras`
- `model_config`
- `is_single_input`
- `args`
- `tool_call_schema`

## 方法 {#methods}

- [`model_copy()`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/model_copy)
- [`get_input_schema()`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/get_input_schema)
- [`invoke()`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/invoke)
- [`ainvoke()`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/ainvoke)
- [`run()`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/run)
- [`arun()`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/arun)
