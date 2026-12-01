---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/outputs/chat_generation/merge_chat_generation_chunks"
title: "merge_chat_generation_chunks"
qualifiedName: "langchain_core.outputs.chat_generation.merge_chat_generation_chunks"
descriptionZh: "将聊天生成分块列表合并成一个分块。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/chat_generation.py#L130"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将聊天生成分块列表合并成一个分块。

列表只有一项时，直接返回该分块；有多项时，按输入顺序拼接消息内容并合并生成元数据。

## 签名 {#signature}

~~~python
def merge_chat_generation_chunks(
    chunks: list[ChatGenerationChunk],
) -> ChatGenerationChunk | None:
~~~

## 参数 {#parameters}

- <span id="chunks"></span>`chunks: list[ChatGenerationChunk]`：要按顺序合并的聊天生成分块列表。

## 返回值 {#returns}

`ChatGenerationChunk | None`：合并后的单个分块；空列表返回 `None`。
