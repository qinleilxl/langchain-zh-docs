---
source: https://reference.langchain.com/python/langchain-core/tools
title: tools
kind: module
descriptionZh: 定义 Agent 可调用的工具及其转换辅助函数。
qualifiedName: langchain_core.tools
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/__init__.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

工具让 Agent 执行具体操作。工具的描述用于帮助 Agent 选择适合当前任务的工具。

## 常用接口 {#classes}

- [`tool`](https://reference.langchain.com/python/langchain-core/tools/convert/tool)：把 Python 函数或 Runnable 转换成 LangChain 工具。
- [`BaseTool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool)：所有 LangChain 工具的抽象基类。
- [`StructuredTool`](https://reference.langchain.com/python/langchain-core/tools/structured/StructuredTool)：支持任意数量输入参数的工具。

此页只列出常用接口。更多成员见[官方英文参考](https://reference.langchain.com/python/langchain-core/tools)。

## 属性 {#properties}

- `FILTERED_ARGS`
- `ToolsRenderer`

## 其他函数 {#methods}

- [`import_attr()`](https://reference.langchain.com/python/langchain-core/tools/import_attr)
- [`create_schema_from_function()`](https://reference.langchain.com/python/langchain-core/tools/create_schema_from_function)
- [`convert_runnable_to_tool()`](https://reference.langchain.com/python/langchain-core/tools/convert_runnable_to_tool)
- [`tool()`](https://reference.langchain.com/python/langchain-core/tools/convert/tool)
- [`render_text_description()`](https://reference.langchain.com/python/langchain-core/tools/render_text_description)
- [`render_text_description_and_args()`](https://reference.langchain.com/python/langchain-core/tools/render_text_description_and_args)
- [`create_retriever_tool()`](https://reference.langchain.com/python/langchain-core/tools/create_retriever_tool)
