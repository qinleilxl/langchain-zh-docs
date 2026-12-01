---
source: https://reference.langchain.com/python/langchain-core/tools/convert
title: convert
kind: module
descriptionZh: 将函数或 Runnable 转换为工具的函数。
qualifiedName: langchain_core.tools.convert
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/convert.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将函数和 Runnable 转换为工具。

## 函数 {#functions}

- <span id="member-tool-0"></span>[`tool()`](https://reference.langchain.com/python/langchain-core/tools/convert/tool)
- <span id="member-convert_runnable_to_tool-1"></span>[`convert_runnable_to_tool()`](https://reference.langchain.com/python/langchain-core/tools/convert/convert_runnable_to_tool)：将 Runnable 封装为 BaseTool。

## 类 {#classes}

- <span id="member-Runnable-0"></span>[`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)
- <span id="member-BaseTool-1"></span>[`BaseTool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool)
- <span id="member-Tool-2"></span>[`Tool`](https://reference.langchain.com/python/langchain-core/tools/simple/Tool)：从普通函数或协程函数构建的单输入工具。
- <span id="member-StructuredTool-3"></span>[`StructuredTool`](https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool)

## 类型别名 {#type-aliases}

- <span id="member-Callbacks-0"></span>[`Callbacks: list[BaseCallbackHandler] | BaseCallbackManager | None`](https://reference.langchain.com/python/langchain-core/callbacks/base/Callbacks)
- <span id="member-ArgsSchema-1"></span>[`ArgsSchema`](https://reference.langchain.com/python/langchain-core/tools/base/ArgsSchema)：工具参数模式的类型别名，可以是 Pydantic 模型类或 JSON Schema 字典。
- <span id="member-TypeBaseModel-2"></span>[`TypeBaseModel: type[BaseModel] | type[BaseModelV1]`](https://reference.langchain.com/python/langchain-core/utils/pydantic/TypeBaseModel)
