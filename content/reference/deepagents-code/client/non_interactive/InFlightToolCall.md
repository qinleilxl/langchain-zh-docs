---
source: https://reference.langchain.com/python/deepagents-code/client/non_interactive/InFlightToolCall
title: InFlightToolCall
kind: class
descriptionZh: 记录已触发工具使用事件、尚未收到结果的工具调用。
qualifiedName: deepagents_code.client.non_interactive.InFlightToolCall
version: 0.2.8
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/1425cf0b7c5e88bff8735778af82cf5c90564085/libs/code/deepagents_code/client/non_interactive.py#L348
licenseSource: https://github.com/langchain-ai/deepagents/blob/1425cf0b7c5e88bff8735778af82cf5c90564085/libs/code/LICENSE
status: translated
---

记录已触发 `tool.use` 事件、尚未收到结果的工具调用。

把工具名和参数放在同一条记录中，能保证两者始终成对出现。两个独立字典可能分别漏掉某个调用 ID 的工具名或参数，而单个 `dict[str, InFlightToolCall]` 无法表示这种不一致的状态。因此，处理没有返回结果的调用时，不会因为缺少工具名而发出 `tool_name` 为空的 `tool.error` 事件。

## 签名 {#signature}

```python
InFlightToolCall(
    self,
    name: str,
    args: dict[str, Any],
)
```

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    name: str,
    args: dict[str, Any],
) -> None
```

| 参数 | 类型 |
| --- | --- |
| `name` | `str` |
| `args` | `dict[str, Any]` |

## 字段与属性 {#properties}

- <span id="member-name-0"></span>[`name`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/InFlightToolCall/name)（`str`）：工具名。即使调用没有返回结果，结束该调用时也能带上工具名。
- <span id="member-args-1"></span>[`args`](https://reference.langchain.com/python/deepagents-code/client/non_interactive/InFlightToolCall/args)（`dict[str, Any]`）：解析后的工具调用参数，用于关联对应的结果。
