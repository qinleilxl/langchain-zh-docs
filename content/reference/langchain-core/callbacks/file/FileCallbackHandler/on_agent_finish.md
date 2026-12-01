---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/file/FileCallbackHandler/on_agent_finish"
title: "on_agent_finish"
qualifiedName: "langchain_core.callbacks.file.FileCallbackHandler.on_agent_finish"
descriptionZh: "处理智能体的结束事件，并写入结束日志。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/file.py#L252"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

处理智能体的结束事件，并写入结束日志。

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
| <span id="finish"></span>`finish` | `AgentFinish` | 是 | 包含待写入日志的智能体结束结果。 |
| <span id="color"></span>`color` | `str \| None` | 否 | 覆盖本次输出的颜色。传入 `None` 时使用 `self.color`。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
