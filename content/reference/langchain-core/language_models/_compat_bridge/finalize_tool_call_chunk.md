---
source: https://reference.langchain.com/python/langchain-core/language_models/_compat_bridge/finalize_tool_call_chunk
title: finalize_tool_call_chunk
kind: function
descriptionZh: 将累积的工具调用分块参数解析为最终内容块。
qualifiedName: langchain_core.language_models._compat_bridge.finalize_tool_call_chunk
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/_compat_bridge.py#L355
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将累积的工具调用分块参数解析为最终内容块。

兼容桥的 `_finalize_block` 和 `ChatModelStream` 在流结束时的清理逻辑共用此函数。它把 `raw_args` 解析为 JSON；成功时生成指定的最终类型（`tool_call` 或 `server_tool_call`），并保留供应商特有的字段（`extras`）；失败时回退到包含原始字符串的 `invalid_tool_call`，方便下游检查格式不正确的负载。

## 签名 {#signature}

```python
def finalize_tool_call_chunk(
    *,
    raw_args: str | None,
    id_: str | None,
    name: str | None,
    extras: dict[str, Any],
    finalized_type: str,
) -> FinalizedContentBlock: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="raw_args"></span>`raw_args` | `str \| None` | 是 | 累积的部分 JSON 字符串。`None` 或空字符串按 `{}` 处理。 |
| <span id="id_"></span>`id_` | `str \| None` | 是 | 从各分块中收集的工具调用 ID。 |
| <span id="name"></span>`name` | `str \| None` | 是 | 从各分块中收集的工具名称。 |
| <span id="extras"></span>`extras` | `dict[str, Any]` | 是 | 要保留在最终块中的供应商特有字段。调用方应先删除不应继续传递的键，尤其是客户端 `tool_call` 上的 `type`、`id`、`name`、`args` 和 `index`。 |
| <span id="finalized_type"></span>`finalized_type` | `str` | 是 | `"tool_call"` 或 `"server_tool_call"`。 |

## 返回值 {#returns}

`FinalizedContentBlock`

`ToolCall`、`ServerToolCall` 或 `InvalidToolCall`；当 `raw_args` 非空且不是有效 JSON 时返回 `InvalidToolCall`。
