---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/CallableT"
title: "CallableT"
qualifiedName: "langchain.agents.middleware.types.CallableT"
descriptionZh: "表示任意可调用对象的类型变量，以 `Callable[..., Any]` 为上界。用于让钩子装饰器保留原函数的类型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L878"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

表示任意可调用对象的类型变量，以 `Callable[..., Any]` 为上界。用于让钩子装饰器保留原函数的类型。

## 签名 {#signature}

```python
CallableT = TypeVar('CallableT', bound=Callable[..., Any])
```
