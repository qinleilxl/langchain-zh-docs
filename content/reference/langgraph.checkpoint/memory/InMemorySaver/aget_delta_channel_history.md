---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/aget_delta_channel_history
title: aget_delta_channel_history
kind: method
descriptionZh: 沿检查点父链异步读取所有指定通道的历史。
qualifiedName: langgraph.checkpoint.memory.InMemorySaver.aget_delta_channel_history
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L234
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

沿检查点父链异步读取所有指定通道的历史。

此版本直接调用同步的 `get_delta_channel_history()`。

## 签名 {#signature}

```python
async aget_delta_channel_history(
    self, *, config: RunnableConfig, channels: Sequence[str]
) -> Mapping[str, DeltaChannelHistory]
```

## 参数 {#parameters}

- `config`（`RunnableConfig`）：标识要读取的检查点的运行配置。
- `channels`（`Sequence[str]`）：要收集历史的通道名称。传入空序列时返回空映射。

## 返回值 {#returns}

`Mapping[str, DeltaChannelHistory]`：返回通道名到 `DeltaChannelHistory` 的映射。
