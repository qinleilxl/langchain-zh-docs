---
source: https://reference.langchain.com/python/deepagents/middleware/summarization/TruncateArgsSettings
title: TruncateArgsSettings
kind: class
descriptionZh: 用于截断旧消息中较大的工具调用参数。
qualifiedName: deepagents.middleware.summarization.TruncateArgsSettings
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/summarization.py#L200
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

用于截断旧消息中较大的工具调用参数。

这项轻量优化先于摘要，可在较低的阈值触发。达到阈值时，只截短保留窗口之前的消息里 `AIMessage.tool_calls` 的 `args` 值，近期消息保持不变。常见的大参数包括 `write_file` 的内容、`edit_file` 的补丁以及冗长的 `execute` 输出。

## 签名 {#signature}

```python
TruncateArgsSettings()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    trigger: ContextSize | None,
    keep: ContextSize,
    max_length: int,
    truncation_text: str,
)
```

## 字段与属性 {#properties}

- <span id="member-trigger-0"></span>[`trigger`](https://reference.langchain.com/python/deepagents/middleware/summarization/TruncateArgsSettings/trigger)（`ContextSize | None`）：达到所指定的 Token 数、消息数或上下文比例时触发截断。采用与摘要触发条件相同的 `ContextSize` 格式。为 `None` 时不启用截断。
- <span id="member-keep-1"></span>[`keep`](https://reference.langchain.com/python/deepagents/middleware/summarization/TruncateArgsSettings/keep)（`ContextSize`）：保持原样的近期上下文大小，可用消息数、Token 数或上下文比例表示。
- <span id="member-max_length-2"></span>[`max_length`](https://reference.langchain.com/python/deepagents/middleware/summarization/TruncateArgsSettings/max_length)（`int`）：单个参数值达到截断前所允许的最大字符数。
- <span id="member-truncation_text-3"></span>[`truncation_text`](https://reference.langchain.com/python/deepagents/middleware/summarization/TruncateArgsSettings/truncation_text)（`str`）：截断某个参数时保留前 20 个字符，之后追加此后缀。
