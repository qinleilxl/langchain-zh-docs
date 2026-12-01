---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/callbacks/usage/get_usage_metadata_callback"
title: "get_usage_metadata_callback"
qualifiedName: "langchain_core.callbacks.usage.get_usage_metadata_callback"
descriptionZh: "获取用于跟踪用量元数据的回调。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/usage.py#L80"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

获取用于跟踪用量元数据的回调。

获取一个上下文管理器，借助 [`AIMessage.usage_metadata`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage/usage_metadata) 跟踪多次聊天模型调用的用量元数据。

## 签名 {#signature}

```python
@contextmanager
def get_usage_metadata_callback(
    name: str = 'usage_metadata_callback',
) -> Generator[UsageMetadataCallbackHandler, None, None]:
    ...
```

## 说明 {#description}

**示例**

```python
from langchain.chat_models import init_chat_model
from langchain_core.callbacks import get_usage_metadata_callback

llm_1 = init_chat_model(model="openai:gpt-5.5")
llm_2 = init_chat_model(model="anthropic:claude-haiku-4-5-20251001")

with get_usage_metadata_callback() as cb:
    llm_1.invoke("Hello")
    llm_2.invoke("Hello")
    print(cb.usage_metadata)
```

**自 `langchain-core` 0.3.49 起提供**

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="name"></span>`name` | `str` | 否 | 上下文变量的名称。默认值：`'usage_metadata_callback'`。 |

## 产出值 {#yields}

用于跟踪用量元数据的回调。

离开 `with` 代码块时，即使发生异常，也会恢复上下文变量的原值，之后的调用不再计入此回调。示例需配置相应的模型集成和凭据。
