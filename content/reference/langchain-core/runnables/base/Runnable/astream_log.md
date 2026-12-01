---
source: https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_log
title: astream_log
kind: method
descriptionZh: 流式生成回调系统记录的 `Runnable` 全部输出。
qualifiedName: langchain_core.runnables.base.Runnable.astream_log
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L1334
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

流式生成回调系统记录的 `Runnable` 全部输出。

其中包含语言模型、检索器和工具等组件的内部运行。

输出以日志对象的形式流式生成。日志包含一系列 JSON Patch 操作，描述每一步的运行状态变化及最终状态。

按顺序应用这些 JSON Patch 操作，即可重建状态。

## 签名 {#signature}

```python
@overload
def astream_log(self, input: Any, config: RunnableConfig | None=None, *, diff: Literal[True]=True, with_streamed_output_list: bool=True, include_names: Sequence[str] | None=None, include_types: Sequence[str] | None=None, include_tags: Sequence[str] | None=None, exclude_names: Sequence[str] | None=None, exclude_types: Sequence[str] | None=None, exclude_tags: Sequence[str] | None=None, **kwargs: Any) -> AsyncIterator[RunLogPatch]:
    ...

@overload
def astream_log(self, input: Any, config: RunnableConfig | None=None, *, diff: Literal[False], with_streamed_output_list: bool=True, include_names: Sequence[str] | None=None, include_types: Sequence[str] | None=None, include_tags: Sequence[str] | None=None, exclude_names: Sequence[str] | None=None, exclude_types: Sequence[str] | None=None, exclude_tags: Sequence[str] | None=None, **kwargs: Any) -> AsyncIterator[RunLog]:
    ...

async def astream_log(self, input: Any, config: RunnableConfig | None=None, *, diff: bool=True, with_streamed_output_list: bool=True, include_names: Sequence[str] | None=None, include_types: Sequence[str] | None=None, include_tags: Sequence[str] | None=None, exclude_names: Sequence[str] | None=None, exclude_types: Sequence[str] | None=None, exclude_tags: Sequence[str] | None=None, **kwargs: Any) -> AsyncIterator[RunLogPatch] | AsyncIterator[RunLog]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="input"></span>`input` | `Any` | 是 | 传给 `Runnable` 的输入。 |
| <span id="config"></span>`config` | `RunnableConfig \| None` | 否 | 此 `Runnable` 使用的配置。 默认值：`None`。 |
| <span id="diff"></span>`diff` | `bool` | 否 | 生成各步之间的差异，还是生成当前状态。 默认值：`True`。 |
| <span id="with_streamed_output_list"></span>`with_streamed_output_list` | `bool` | 否 | 是否生成 `streamed_output` 列表。 默认值：`True`。 |
| <span id="include_names"></span>`include_names` | `Sequence[str] \| None` | 否 | 只保留名称匹配的日志。 默认值：`None`。 |
| <span id="include_types"></span>`include_types` | `Sequence[str] \| None` | 否 | 只保留类型匹配的日志。 默认值：`None`。 |
| <span id="include_tags"></span>`include_tags` | `Sequence[str] \| None` | 否 | 只保留标签匹配的日志。 默认值：`None`。 |
| <span id="exclude_names"></span>`exclude_names` | `Sequence[str] \| None` | 否 | 排除名称匹配的日志。 默认值：`None`。 |
| <span id="exclude_types"></span>`exclude_types` | `Sequence[str] \| None` | 否 | 排除类型匹配的日志。 默认值：`None`。 |
| <span id="exclude_tags"></span>`exclude_tags` | `Sequence[str] \| None` | 否 | 排除标签匹配的日志。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给 `Runnable` 的其他关键字参数。 |

此方法自 1.3.3 起弃用，计划在 2.0.0 中移除。请改用 `astream`。

## 生成值 {#yields}

生成 `RunLogPatch` 或 `RunLog` 对象。
