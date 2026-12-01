---
source: https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationDefaults
title: SummarizationDefaults
kind: class
descriptionZh: 根据模型能力配置计算出的默认摘要设置。
qualifiedName: deepagents.middleware.summarization.SummarizationDefaults
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/summarization.py#L246
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

根据模型能力配置计算出的默认摘要设置。

## 签名 {#signature}

```python
SummarizationDefaults()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    trigger: ContextSize,
    keep: ContextSize,
    truncate_args_settings: TruncateArgsSettings,
)
```

## 字段与属性 {#properties}

- <span id="member-trigger-0"></span>[`trigger`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationDefaults/trigger)（`ContextSize`）：触发摘要的对话大小阈值。
- <span id="member-keep-1"></span>[`keep`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationDefaults/keep)（`ContextSize`）：原样保留的近期对话上下文大小。
- <span id="member-truncate_args_settings-2"></span>[`truncate_args_settings`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationDefaults/truncate_args_settings)（`TruncateArgsSettings`）：摘要前用于缩短旧消息中较大工具调用参数的设置。
