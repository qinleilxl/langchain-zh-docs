---
kind: "alias"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_retry/RetryOn"
title: "RetryOn"
qualifiedName: "langchain.agents.middleware._retry.RetryOn"
descriptionZh: "指定哪些异常可重试的类型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_retry.py#L16"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

指定哪些异常可重试的类型。

可采用以下任一形式：
- 异常类型元组，通过 `isinstance` 判断是否匹配。
- 可调用对象：接收一个异常，需要重试时返回 `True`。

## 签名 {#signature}

```python
RetryOn = tuple[type[Exception], ...] | Callable[[Exception], bool]
```
