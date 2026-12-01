---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer"
title: "internal_call_transformer"
qualifiedName: "langchain.agents.middleware.internal_call_transformer"
descriptionZh: "标记和过滤中间件内部发起的模型调用。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/internal_call_transformer.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

标记和过滤中间件内部发起的模型调用。

调用 `internal_call_metadata()` 标记内部调用，并在中间件类上声明 `transformers = (InternalCallTransformer,)`，即可使这些调用不出现在 `run.messages` 中。第三方中间件可以使用这两个公开 API。

## 属性 {#properties}

- <span id="member-INTERNAL_CALL_METADATA_KEY-0"></span>[`INTERNAL_CALL_METADATA_KEY`](https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/INTERNAL_CALL_METADATA_KEY)：用于标记中间件内部模型调用的元数据键。

## 函数 {#functions}

- <span id="member-internal_call_metadata-0"></span>[`internal_call_metadata()`](https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/internal_call_metadata)：返回用于标记中间件内部模型调用的元数据。

## 类 {#classes}

- <span id="member-InternalCallTransformer-0"></span>[`InternalCallTransformer`](https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/InternalCallTransformer)：使中间件内部的模型调用不出现在 `run.messages` 和原始事件日志中。
