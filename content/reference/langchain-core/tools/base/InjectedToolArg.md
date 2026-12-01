---
source: https://reference.langchain.com/python/langchain-core/tools/base/InjectedToolArg
title: InjectedToolArg
kind: class
descriptionZh: 标记由运行时注入、无需语言模型提供的工具参数。
qualifiedName: langchain_core.tools.base.InjectedToolArg
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L1727
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

标记在运行时注入的工具参数。

以此类标记的参数不会出现在发送给语言模型的工具模式中，而会在工具执行时注入。

## 签名 {#signature}

```python
InjectedToolArg()
```

如果需要注入工具调用 ID，可用 [`InjectedToolCallId`](https://reference.langchain.com/python/langchain-core/tools/base/InjectedToolCallId)；LangGraph 执行环境则会为直接标注 [`ToolRuntime`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime) 的工具参数提供运行时对象。
