---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager/on_llm_start"
title: "on_llm_start"
qualifiedName: "langchain_core.callbacks.manager.AsyncCallbackManager.on_llm_start"
descriptionZh: "LLM 开始运行时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L1854"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

LLM 开始运行时调用。

## 签名 {#signature}

```python
async def on_llm_start(
    self,
    serialized: dict[str, Any],
    prompts: list[str],
    run_id: UUID | None = None,
    **kwargs: Any,
) -> list[AsyncCallbackManagerForLLMRun]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="serialized"></span>`serialized` | `dict[str, Any]` | 是 | LLM 的序列化表示。 |
| <span id="prompts"></span>`prompts` | `list[str]` | 是 | 提示文本列表。 |
| <span id="run_id"></span>`run_id` | `UUID \| None` | 否 | 运行的 ID。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |

## 返回值 {#returns}

`list[AsyncCallbackManagerForLLMRun]`

异步回调管理器列表，每条提示对应一次 LLM 运行，并分配一个管理器。
