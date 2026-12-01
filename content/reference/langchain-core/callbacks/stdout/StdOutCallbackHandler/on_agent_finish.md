---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/stdout/StdOutCallbackHandler/on_agent_finish"
title: "on_agent_finish"
qualifiedName: "langchain_core.callbacks.stdout.StdOutCallbackHandler.on_agent_finish"
descriptionZh: "智能体结束运行时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/stdout.py#L112"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

智能体结束运行时调用。

## 签名 {#signature}

```python
def on_agent_finish(
    self,
    finish: AgentFinish,
    color: str | None = None,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="finish"></span>`finish` | `AgentFinish` | 是 | 智能体结束时的结果。 |
| <span id="color"></span>`color` | `str \| None` | 否 | 输出文本所用的颜色。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
