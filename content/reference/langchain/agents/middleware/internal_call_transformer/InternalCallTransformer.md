---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/InternalCallTransformer"
title: "InternalCallTransformer"
qualifiedName: "langchain.agents.middleware.internal_call_transformer.InternalCallTransformer"
descriptionZh: "使中间件内部的模型调用不出现在 `run.messages` 和原始事件日志中。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/internal_call_transformer.py#L43"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

使中间件内部的模型调用不出现在 `run.messages` 和原始事件日志中。

供内部会调用模型的中间件使用。此转换器在内置转换器之前运行。

对于带有标记的事件，转换器会把流中的 `message-start` 事件标记为工具角色，并清空完整 `AIMessage` 事件的载荷，使 `MessagesTransformer` 忽略它们。随后从原始事件日志中丢弃这些修改后的事件。

只修改此转换器作用域内的事件。

## 签名 {#signature}

```python
InternalCallTransformer(
    scope: tuple[str, ...] = (),
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="scope"></span>`scope` | `tuple[str, ...]` | 否 | 所属多路复用器对应的命名空间元组。默认值：`()`。 |

## 继承关系 {#extends}

- [`StreamTransformer`](https://reference.langchain.com/python/langgraph/stream/_types/StreamTransformer)

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    scope: tuple[str, ...] = (),
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `scope` | `tuple[str, ...]` |

## 属性 {#properties}

- <span id="member-before_builtins-0"></span>[`before_builtins`](https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/InternalCallTransformer/before_builtins)：设为 `True`，使此转换器在内置流转换器之前运行。
- <span id="member-required_stream_modes-1"></span>[`required_stream_modes`](https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/InternalCallTransformer/required_stream_modes)：此转换器依赖的流模式；只需要 `'messages'`。

## 方法 {#methods}

- <span id="member-init-0"></span>[`init()`](https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/InternalCallTransformer/init)：返回空投影；此转换器只过滤事件。
- <span id="member-process-1"></span>[`process()`](https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/InternalCallTransformer/process)：让 `MessagesTransformer` 忽略带标记的 `messages` 事件，然后将这些事件丢弃。
