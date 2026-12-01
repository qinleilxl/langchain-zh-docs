---
source: https://reference.langchain.com/python/langchain-core/tools/convert/tool
title: tool
kind: function
descriptionZh: 把 Python 函数或 Runnable 转换成 LangChain 工具。
qualifiedName: langchain_core.tools.convert.tool
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/convert.py#L77
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

可直接转换可调用对象，也可作为带参数或不带参数的装饰器使用。除非显式禁用，否则会从函数推断输入模式。

**要求：** 建议为函数参数写类型注解，以便正确推断模式。函数可接受多个参数，返回值的类型不限；必要时会进行序列化。若要将 `Runnable` 转为工具，必须提供字符串名称。

**保留名称：** 避免把工具参数命名为 `config`、`run_manager` 和 `callbacks`，因为这些名称与 LangChain 调用工具时注入的值冲突。`config` 会被注入的 `RunnableConfig` 遮盖，导致调用报错；`run_manager` 和 `callbacks` 则会被排除在生成的模式之外。需要访问状态、上下文、存储或运行配置时，可添加 [`ToolRuntime`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime) 参数。

## 签名 {#signature}

```python
tool(
    name_or_callable: str | Callable[..., Any] | None = None,
    runnable: Runnable[Any, Any] | None = None,
    *args: Any,
    description: str | None = None,
    return_direct: bool = False,
    args_schema: ArgsSchema | None = None,
    infer_schema: bool = True,
    response_format: Literal['content', 'content_and_artifact'] = 'content',
    parse_docstring: bool = False,
    error_on_invalid_docstring: bool = True,
    extras: dict[str, Any] | None = None,
) -> BaseTool | Callable[[Callable[..., Any] | Runnable[Any, Any]], BaseTool]
```

## 参数 {#parameters}

| 参数 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `name_or_callable` | `str \| Callable[..., Any] \| None` | 否 | 工具名，或要转为工具的可调用对象。指定名字时会覆盖函数名。只能以位置参数传入。 默认： `None`。 |
| `runnable` | `Runnable[Any, Any] \| None` | 否 | 要转为工具的 `Runnable`，必须以位置参数传入。 默认： `None`。 |
| `description` | `str \| None` | 否 | 工具描述。取值优先级为：显式传入的 `description`、函数的文档字符串、`args_schema` 的描述。 默认： `None`。 |
| `*args` | `Any` | 否 | 额外的位置参数；此处必须为空。 |
| `return_direct` | `bool` | 否 | 是否直接返回工具结果并结束 Agent 循环。 默认： `False`。 |
| `args_schema` | `ArgsSchema \| None` | 否 | 显式指定的参数模式。 默认： `None`。 |
| `infer_schema` | `bool` | 否 | 是否从函数签名推断参数模式。启用后，生成的工具可通过 `run()` 接收字典输入。 默认： `True`。 |
| `response_format` | `Literal['content', 'content_and_artifact']` | 否 | 为 `'content'` 时，返回值用作 `ToolMessage` 的消息内容；为 `'content_and_artifact'` 时，返回值必须为 `(content, artifact)` 二元组。 默认： `'content'`。 |
| `parse_docstring` | `bool` | 否 | 与 `infer_schema` 同时启用时，尝试从 Google 风格的文档字符串提取参数说明。 默认： `False`。 |
| `error_on_invalid_docstring` | `bool` | 否 | 启用 `parse_docstring` 时，决定是否在 Google 风格文档字符串无效时抛出 `ValueError`。 默认： `True`。 |
| `extras` | `dict[str, Any] \| None` | 否 | 提供方专用扩展。聊天模型构造请求载荷时应处理已知字段，例如 Anthropic 的 `cache_control`、`defer_loading` 或 `input_examples`。 默认： `None`。 |

## 返回值 {#returns}

`BaseTool | Callable[[Callable[..., Any] | Runnable[Any, Any]], BaseTool]`

返回工具实例，或返回用于创建工具的装饰器。
