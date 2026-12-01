---
source: https://reference.langchain.com/python/deepagents/middleware/unsupported_content/UnsupportedContentMiddleware
title: UnsupportedContentMiddleware
kind: class
descriptionZh: 将当前模型无法接收的多模态输入块替换为文字提示。
qualifiedName: deepagents.middleware.unsupported_content.UnsupportedContentMiddleware
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/unsupported_content.py#L117
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

将当前模型无法接收的多模态输入块替换为文字提示。

没有此中间件时，给纯文本模型发送图像等不支持的内容会导致请求失败。由于该内容仍在会话中，后续请求也会失败。中间件会在每次模型请求时将不支持的内容块换成文字提示；原内容仍保留在会话中，换到支持它的模型后仍可发送原内容。

模型支持的内容类型可通过 [`model.profile`](https://docs.langchain.com/oss/python/langchain/models#model-profiles) 获知。请把本中间件放在 `middleware` 列表末尾，确保 `ModelRequest.model` 发生变更时，按当前模型判断。[`create_deep_agent`](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 已自动添加这个中间件。

## 签名 {#signature}

```python
UnsupportedContentMiddleware()
```

## 继承 {#extends}

`AgentMiddleware[AgentState[ResponseT], ContextT, ResponseT]`

## 字段与属性 {#properties}

- <span id="member-trace_policy-0"></span>[`trace_policy`](https://reference.langchain.com/python/deepagents/middleware/unsupported_content/UnsupportedContentMiddleware/trace_policy)：默认不把钩子的输入载荷写到追踪记录中。可设置 `TracePolicy` 覆盖。

## 方法 {#methods}

- <span id="member-wrap_model_call-0"></span>[`wrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/unsupported_content/UnsupportedContentMiddleware/wrap_model_call)：过滤请求中模型不支持的输入块，再调用模型。
- <span id="member-awrap_model_call-1"></span>[`awrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/unsupported_content/UnsupportedContentMiddleware/awrap_model_call)：异步过滤请求中模型不支持的输入块，再调用模型。

## 示例 {#examples}

```python
from deepagents.middleware import FilesystemMiddleware, UnsupportedContentMiddleware
from langchain.agents import create_agent

agent = create_agent(model, middleware=[FilesystemMiddleware(), UnsupportedContentMiddleware()])
```
