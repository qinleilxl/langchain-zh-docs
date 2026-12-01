---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/InternalCallTransformer/init"
title: "init"
qualifiedName: "langchain.agents.middleware.internal_call_transformer.InternalCallTransformer.init"
descriptionZh: "返回空投影；此转换器只过滤事件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/internal_call_transformer.py#L68"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

返回空投影；此转换器只过滤事件。

## 签名 {#signature}

```python
def init(
    self,
) -> dict[str, Any]:
    ...
```

## 返回值 {#returns}

`dict[str, Any]`

空映射；不会新增 `run.<key>` 投影。
