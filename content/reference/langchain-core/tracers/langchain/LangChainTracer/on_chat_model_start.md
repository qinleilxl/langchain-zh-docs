---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/on_chat_model_start"
title: "on_chat_model_start"
qualifiedName: "langchain_core.tracers.langchain.LangChainTracer.on_chat_model_start"
descriptionZh: "为聊天模型运行开始一条轨迹。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py#L263"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为聊天模型运行开始一条轨迹。

回调接收序列化模型和按批次分组的消息，按调用环境给出的运行 ID、父运行 ID、标签及元数据创建记录，并触发追踪器的开始处理。

## 签名 {#signature}

~~~python
def on_chat_model_start(
    self,
    serialized: dict[str, Any],
    messages: list[list[BaseMessage]],
    *,
    run_id: UUID,
    tags: list[str] | None = None,
    parent_run_id: UUID | None = None,
    metadata: dict[str, Any] | None = None,
    name: str | None = None,
    **kwargs: Any,
) -> Run:
~~~

## 参数 {#parameters}

- <span id="serialized"></span>`serialized: dict[str, Any]`：序列化后的模型信息。
- <span id="messages"></span>`messages: list[list[BaseMessage]]`：供聊天模型处理的消息批次。
- <span id="run_id"></span>`run_id: UUID`：本次运行的 ID。
- <span id="tags"></span>`tags: list[str] | None`：运行标签。
- <span id="parent_run_id"></span>`parent_run_id: UUID | None`：父运行 ID；根运行为 `None`。
- <span id="metadata"></span>`metadata: dict[str, Any] | None`：本次运行的元数据。
- <span id="name"></span>`name: str | None`：用于标识该运行的名称。
- <span id="kwargs"></span>`**kwargs: Any`：其他关键字参数。

## 返回值 {#returns}

`Run`：为本次聊天模型调用建立的运行记录。
