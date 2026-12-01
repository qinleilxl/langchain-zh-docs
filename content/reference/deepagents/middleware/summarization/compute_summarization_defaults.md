---
source: https://reference.langchain.com/python/deepagents/middleware/summarization/compute_summarization_defaults
title: compute_summarization_defaults
kind: function
descriptionZh: 根据模型能力配置计算默认的摘要设置。
qualifiedName: deepagents.middleware.summarization.compute_summarization_defaults
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/summarization.py#L294
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

根据模型能力配置计算默认的摘要设置。

## 签名 {#signature}

```python
compute_summarization_defaults(
    model: BaseChatModel,
) -> SummarizationDefaults
```

## 参数 {#parameters}

- `model`：已经解析的聊天模型实例。

## 返回值 {#returns}

返回 [`SummarizationDefaults`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationDefaults)，其中包含 `trigger`、`keep` 和 `truncate_args_settings`。如果模型的能力配置提供 `max_input_tokens`，则按上下文比例设置；否则使用固定的 Token 数或消息条数。
