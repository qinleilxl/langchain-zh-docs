---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/pii/_PIIStreamTransformer/before_builtins"
title: "before_builtins"
qualifiedName: "langchain.agents.middleware.pii._PIIStreamTransformer.before_builtins"
descriptionZh: "指示此转换器先于内置转换器运行，使下游只能读取经处理的事件数据。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/pii.py#L66"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

指示此转换器先于内置转换器运行，使下游只能读取经处理的事件数据。

## 签名 {#signature}

```python
before_builtins: ClassVar[bool] = True
```
