---
source: https://reference.langchain.com/python/langgraph/types/StreamPart
title: StreamPart
kind: attribute
descriptionZh: 用 type 字段区分所有 v2 流式数据项的联合类型。
qualifiedName: langgraph.types.StreamPart
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/types.py#L353
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

包含所有 v2 流式数据项类型的可辨识联合类型。

可以用 `part["type"]` 缩小类型范围：

```python
async for part in graph.astream(input, version="v2"):
    if part["type"] == "values":
        part["data"]  # OutputT — full state (pydantic/dataclass/dict)
    elif part["type"] == "messages":
        part["data"]  # tuple[BaseMessage, dict] — (message, metadata)
    elif part["type"] == "custom":
        part["data"]  # Any — user-defined
```

## 签名 {#signature}

```python
StreamPart = TypeAliasType('StreamPart', ValuesStreamPart[OutputT] | UpdatesStreamPart | MessagesStreamPart | CustomStreamPart | CheckpointStreamPart[StateT] | TasksStreamPart | DebugStreamPart[StateT], type_params=(StateT, OutputT))
```
