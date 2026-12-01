---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/get_delta_channel_history
title: get_delta_channel_history
kind: method
descriptionZh: 沿父链一次遍历，读取所有指定通道的历史。
qualifiedName: langgraph.checkpoint.memory.InMemorySaver.get_delta_channel_history
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L152
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

沿父链一次遍历，读取所有指定通道的历史。

每个通道在找到最近一个保存非空数据的祖先后独立停止。其他通道继续向前遍历，直到找到各自的起始值或到达链根。

存储值表示祖先检查点所在时刻的通道值，早于该祖先自身的写入；这些写入将生成通往目标检查点的后继节点。无论该值是 `_DeltaSnapshot` 还是引入增量通道前的普通值，都会收集这个祖先的写入。更早的写入已由起始值覆盖，无需继续遍历。

## 签名 {#signature}

```python
get_delta_channel_history(
    self, *, config: RunnableConfig, channels: Sequence[str]
) -> Mapping[str, DeltaChannelHistory]
```

## 参数 {#parameters}

- `config`（`RunnableConfig`）：标识要读取的检查点的运行配置。
- `channels`（`Sequence[str]`）：要收集历史的通道名称。传入空序列时返回空映射。

## 返回值 {#returns}

`Mapping[str, DeltaChannelHistory]`：返回通道名到 `DeltaChannelHistory` 的映射。
