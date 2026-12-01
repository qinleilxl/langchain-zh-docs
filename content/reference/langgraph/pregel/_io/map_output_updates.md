---
source: https://reference.langchain.com/python/langgraph/pregel/_io/map_output_updates
title: map_output_updates
kind: function
descriptionZh: 把待处理写入整理成按节点名分组的更新片段。
qualifiedName: langgraph.pregel._io.map_output_updates
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_io.py#L118
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

把待处理写入整理成按节点名分组的更新片段。

## 签名 {#signature}

```python
def map_output_updates(
    output_channels: str | Sequence[str],
    tasks: list[tuple[PregelExecutableTask, Sequence[tuple[str, Any]]]],
    cached: bool = False,
) -> Iterator[dict[str, Any | dict[str, Any]]]: ...
```

## 参数 {#parameters}

- `output_channels`：纳入更新的输出通道名或通道名序列。
- `tasks`：任务及该任务对应的写入序列。
- `cached`：是否为片段添加表明命中缓存的元数据。

## 返回值 {#returns}

产出以节点名为键的字典。没有匹配该节点的写入时值为 `None`；单项写入用单值表示，多项写入用列表表示。有 `RETURN` 写入时优先使用它。

## 说明 {#notes}

过滤隐藏任务以及首条写入为 `ERROR` 或 `INTERRUPT` 的任务。没有剩余任务时不产出片段。
