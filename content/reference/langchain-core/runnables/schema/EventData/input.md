---
source: https://reference.langchain.com/python/langchain-core/runnables/schema/EventData/input
title: input
kind: attribute
descriptionZh: 传给生成此事件的 `Runnable` 的输入。
qualifiedName: langchain_core.runnables.schema.EventData.input
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/schema.py#L16
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

传给生成此事件的 `Runnable` 的输入。

输入有时在 `Runnable` 开始时即可获取，有时要等到运行结束。

如果 `Runnable` 可以流式接收输入，则必须等到输入流结束，也就是 `Runnable` 运行结束时，才能获知完整输入。

## 签名 {#signature}

```python
input: Any
```
