---
source: https://reference.langchain.com/python/langgraph.checkpoint/memory/InMemorySaver/aput
title: aput
kind: method
descriptionZh: 将检查点异步写入内存。
qualifiedName: langgraph.checkpoint.memory.InMemorySaver.aput
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/checkpoint/memory/__init__.py#L568
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

将检查点异步写入内存。

此方法直接调用 `put()`。

## 签名 {#signature}

```python
async aput(
    self,
    config: RunnableConfig,
    checkpoint: Checkpoint,
    metadata: CheckpointMetadata,
    new_versions: ChannelVersions,
) -> RunnableConfig
```

## 参数 {#parameters}

- <span id="config"></span>`config`（`RunnableConfig`）：关联到检查点或待提交写入的运行配置。
- <span id="checkpoint"></span>`checkpoint`（`Checkpoint`）：要存储的检查点。
- <span id="metadata"></span>`metadata`（`CheckpointMetadata`）：与检查点一起保存的附加元数据。
- <span id="new_versions"></span>`new_versions`（`ChannelVersions`）：此次写入产生的通道新版本。

## 返回值 {#returns}

`RunnableConfig`：返回保存后更新的运行配置，包含线程 ID、检查点命名空间和新检查点 ID。
