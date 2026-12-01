---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/pii/_PIIStreamTransformer/fail"
title: "fail"
qualifiedName: "langchain.agents.middleware.pii._PIIStreamTransformer.fail"
descriptionZh: "流以错误结束时，清空消息内容和工具输出的脱敏缓冲区。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/pii.py#L508"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

流以错误结束时，清空消息内容和工具输出的脱敏缓冲区。

## 签名 {#signature}

```python
def fail(
    self,
    err: BaseException,
) -> None:
    ...
```
