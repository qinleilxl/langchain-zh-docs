---
source: https://reference.langchain.com/python/langchain-core/tools/simple/Tool
title: Tool
kind: class
descriptionZh: 从普通函数或协程函数构建的单输入工具。
qualifiedName: langchain_core.tools.simple.Tool
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/simple.py#L31
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

直接接收普通函数或协程函数的工具。

## 签名 {#signature}

```python
Tool(
    name: str,
    func: Callable[..., Any] | None,
    description: str,
    **kwargs: Any,
)
```

## 继承关系 {#extends}

- `BaseTool`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    name: str,
    func: Callable[..., Any] | None,
    description: str,
    **kwargs: Any,
) -> None:
    ...
```

| 名称 | 类型 |
| --- | --- |
| `name` | `str` |
| `func` | `Callable[..., Any] \| None` |
| `description` | `str` |
| `**kwargs` | `Any` |

该工具为单参数调用保留了向后兼容行为。需要多个输入参数时，可使用 [`StructuredTool`](https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool)。

## 字段 {#attributes}

- <span id="member-description-0"></span>[`description: str`](https://reference.langchain.com/python/langchain-core/tools/simple/Tool/description)：向模型说明单输入工具的用途，默认是空字符串。
- <span id="member-func-1"></span>[`func: Callable[..., str] | None`](https://reference.langchain.com/python/langchain-core/tools/simple/Tool/func)：单输入工具调用时运行的同步函数。
- <span id="member-coroutine-2"></span>[`coroutine: Callable[..., Awaitable[str]] | None`](https://reference.langchain.com/python/langchain-core/tools/simple/Tool/coroutine)：单输入工具用于异步执行的协程函数。
- <span id="member-args-3"></span>[`args: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/tools/simple/Tool/args)：获取单输入工具的参数模式。

## 方法 {#methods}

- <span id="member-ainvoke-0"></span>[`ainvoke()`](https://reference.langchain.com/python/langchain-core/tools/simple/Tool/ainvoke)：异步调用单输入工具，未配置协程时改在线程池中执行同步调用。
- <span id="member-from_function-1"></span>[`from_function()`](https://reference.langchain.com/python/langchain-core/tools/simple/Tool/from_function)：用同步函数或协程函数创建单输入工具。

## 继承自 `BaseTool` {#inherited-from-BaseTool}

- <span id="inherited-BaseTool-name-0"></span>[`name: str`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/name)
- <span id="inherited-BaseTool-args_schema-1"></span>[`args_schema: Annotated[ArgsSchema | None, SkipValidation()]`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/args_schema)
- <span id="inherited-BaseTool-return_direct-2"></span>[`return_direct: bool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/return_direct)
- <span id="inherited-BaseTool-verbose-3"></span>[`verbose`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/verbose)
- <span id="inherited-BaseTool-callbacks-4"></span>[`callbacks: Callbacks`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/callbacks)
- <span id="inherited-BaseTool-tags-5"></span>[`tags: list[str] | None`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/tags)
- <span id="inherited-BaseTool-metadata-6"></span>[`metadata: dict[str, Any] | None`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/metadata)
- <span id="inherited-BaseTool-handle_tool_error-7"></span>[`handle_tool_error: bool | str | Callable[[ToolException], ToolExceptionHandlerOutput] | None`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/handle_tool_error)
- <span id="inherited-BaseTool-handle_validation_error-8"></span>[`handle_validation_error: bool | str | Callable[[ValidationError | ValidationErrorV1], str] | None`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/handle_validation_error)
- <span id="inherited-BaseTool-response_format-9"></span>[`response_format: Literal['content', 'content_and_artifact']`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/response_format)
- <span id="inherited-BaseTool-extras-10"></span>[`extras: dict[str, Any] | None`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/extras)
- <span id="inherited-BaseTool-model_config-11"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/model_config)
- <span id="inherited-BaseTool-is_single_input-12"></span>[`is_single_input: bool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/is_single_input)
- <span id="inherited-BaseTool-tool_call_schema-13"></span>[`tool_call_schema: ArgsSchema`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/tool_call_schema)
- <span id="inherited-BaseTool-model_copy-0"></span>[`model_copy()`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/model_copy)
- <span id="inherited-BaseTool-get_input_schema-1"></span>[`get_input_schema()`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/get_input_schema)
- <span id="inherited-BaseTool-invoke-2"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/invoke)
- <span id="inherited-BaseTool-run-3"></span>[`run()`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/run)
- <span id="inherited-BaseTool-arun-4"></span>[`arun()`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool/arun)

## 继承自 `RunnableSerializable` {#inherited-from-RunnableSerializable}

- <span id="inherited-RunnableSerializable-name-0"></span>[`name: str | None`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/name)
- <span id="inherited-RunnableSerializable-model_config-1"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/model_config)
- <span id="inherited-RunnableSerializable-to_json-0"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/to_json)
- <span id="inherited-RunnableSerializable-configurable_fields-1"></span>[`configurable_fields()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_fields)
- <span id="inherited-RunnableSerializable-configurable_alternatives-2"></span>[`configurable_alternatives()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSerializable/configurable_alternatives)

## 继承自 `Serializable` {#inherited-from-Serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets: dict[str, str]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)
- <span id="inherited-Serializable-to_json-3"></span>[`to_json()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented()`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)

## 继承自 `Runnable` {#inherited-from-Runnable}

- <span id="inherited-Runnable-name-0"></span>[`name: str | None`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/name)
- <span id="inherited-Runnable-InputType-1"></span>[`InputType: type[Input]`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/InputType)
- <span id="inherited-Runnable-OutputType-2"></span>[`OutputType: type[Output]`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/OutputType)
- <span id="inherited-Runnable-input_schema-3"></span>[`input_schema: TypeBaseModel`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/input_schema)
- <span id="inherited-Runnable-output_schema-4"></span>[`output_schema: TypeBaseModel`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/output_schema)
- <span id="inherited-Runnable-config_specs-5"></span>[`config_specs: list[ConfigurableFieldSpec]`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_specs)
- <span id="inherited-Runnable-get_name-0"></span>[`get_name()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_name)
- <span id="inherited-Runnable-get_input_schema-1"></span>[`get_input_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_schema)
- <span id="inherited-Runnable-get_input_jsonschema-2"></span>[`get_input_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_input_jsonschema)
- <span id="inherited-Runnable-get_output_schema-3"></span>[`get_output_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_schema)
- <span id="inherited-Runnable-get_output_jsonschema-4"></span>[`get_output_jsonschema`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_output_jsonschema)
- <span id="inherited-Runnable-config_schema-5"></span>[`config_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/config_schema)
- <span id="inherited-Runnable-get_config_jsonschema-6"></span>[`get_config_jsonschema()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_config_jsonschema)
- <span id="inherited-Runnable-get_graph-7"></span>[`get_graph()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_graph)
- <span id="inherited-Runnable-get_prompts-8"></span>[`get_prompts()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/get_prompts)
- <span id="inherited-Runnable-pipe-9"></span>[`pipe()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pipe)
- <span id="inherited-Runnable-pick-10"></span>[`pick()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/pick)
- <span id="inherited-Runnable-assign-11"></span>[`assign()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/assign)
- <span id="inherited-Runnable-invoke-12"></span>[`invoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/invoke)
- <span id="inherited-Runnable-batch-13"></span>[`batch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch)
- <span id="inherited-Runnable-batch_as_completed-14"></span>[`batch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/batch_as_completed)
- <span id="inherited-Runnable-abatch-15"></span>[`abatch()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch)
- <span id="inherited-Runnable-abatch_as_completed-16"></span>[`abatch_as_completed()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/abatch_as_completed)
- <span id="inherited-Runnable-stream-17"></span>[`stream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream)
- <span id="inherited-Runnable-astream-18"></span>[`astream()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream)
- <span id="inherited-Runnable-astream_log-19"></span>[`astream_log()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log)
- <span id="inherited-Runnable-astream_events-20"></span>[`astream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)
- <span id="inherited-Runnable-stream_events-21"></span>[`stream_events()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/stream_events)
- <span id="inherited-Runnable-transform-22"></span>[`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/transform)
- <span id="inherited-Runnable-atransform-23"></span>[`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/atransform)
- <span id="inherited-Runnable-bind-24"></span>[`bind()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/bind)
- <span id="inherited-Runnable-with_config-25"></span>[`with_config()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_config)
- <span id="inherited-Runnable-with_listeners-26"></span>[`with_listeners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_listeners)
- <span id="inherited-Runnable-with_alisteners-27"></span>[`with_alisteners()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_alisteners)
- <span id="inherited-Runnable-with_types-28"></span>[`with_types()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_types)
- <span id="inherited-Runnable-with_retry-29"></span>[`with_retry()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_retry)
- <span id="inherited-Runnable-map-30"></span>[`map()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/map)
- <span id="inherited-Runnable-with_fallbacks-31"></span>[`with_fallbacks()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/with_fallbacks)
- <span id="inherited-Runnable-as_tool-32"></span>[`as_tool()`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/as_tool)
