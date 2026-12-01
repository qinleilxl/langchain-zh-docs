---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult"
title: "LLMResult"
qualifiedName: "langchain_core.outputs.llm_result.LLMResult"
descriptionZh: "保存一次语言模型调用结果的容器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/llm_result.py#L15"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

保存一次语言模型调用结果的容器。

聊天模型和文本生成模型都使用此类型。它保存生成结果，以及模型提供商附带的其他信息。可通过 `on_chat_model_end` 和 `on_llm_end` 回调读取它。

比较两个 `LLMResult` 对象时，仅比较 `generations` 和 `llm_output`，不比较运行元数据 `run`。

## 签名 {#signature}

~~~python
LLMResult(
    *,
    generations: list[list[Generation | ChatGeneration | GenerationChunk | ChatGenerationChunk]],
    llm_output: dict[str, Any] | None = None,
    run: list[RunInfo] | None = None,
    type: Literal['LLMResult'] = 'LLMResult',
) -> None
~~~

## 基类 {#extends}

`pydantic.BaseModel`

## 字段 {#properties}

- <span id="member-generations-0"></span>[`generations`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult/generations)：按输入提示分组的生成结果。
- <span id="member-llm_output-1"></span>[`llm_output`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult/llm_output)：模型提供商返回的额外信息。
- <span id="member-run-2"></span>[`run`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult/run)：各个输入对应的模型运行元数据列表。
- <span id="member-type-3"></span>[`type`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult/type)：仅用于序列化的类型标识。

## 方法 {#methods}

- <span id="member-flatten-0"></span>[`flatten`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult/flatten)：按输入提示拆分批量生成结果。

## 相关文档 {#related-docs}

- [ChatAnthropicVertex 集成](https://docs.langchain.com/oss/python/integrations/chat/google_anthropic_vertex)
