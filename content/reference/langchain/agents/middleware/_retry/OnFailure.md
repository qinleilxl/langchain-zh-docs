---
kind: "alias"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_retry/OnFailure"
title: "OnFailure"
qualifiedName: "langchain.agents.middleware._retry.OnFailure"
descriptionZh: "指定重试耗尽后如何处理失败的类型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_retry.py#L24"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

指定重试耗尽后如何处理失败的类型。

可采用以下任一形式：
- 操作字符串字面量（`'error'` 或 `'continue'`）。
    - `'error'`：重新抛出异常，停止智能体运行。
    - `'continue'`：添加一条包含错误详情的消息，让智能体继续运行。

工具重试耗尽后，会添加包含错误详情的 `ToolMessage`。

模型重试耗尽后，会返回包含错误详情的 `AIMessage`。
- 可调用对象：接收一个异常，返回用作错误消息内容的字符串。

## 签名 {#signature}

```python
OnFailure = Literal['error', 'continue'] | Callable[[Exception], str]
```
