---
source: https://reference.langchain.com/python/langchain-core/tools/render
title: render
kind: module
descriptionZh: 将工具名称、描述和参数转换成文本的实用函数。
qualifiedName: langchain_core.tools.render
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/render.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将工具信息转换为可阅读文本的实用函数。

## 字段 {#attributes}

- <span id="member-ToolsRenderer-0"></span>[`ToolsRenderer: Callable[[list[BaseTool]], str]`](https://reference.langchain.com/python/langchain-core/tools/render/ToolsRenderer)：把工具列表转换为字符串的可调用对象类型。

## 函数 {#functions}

- <span id="member-render_text_description-0"></span>[`render_text_description()`](https://reference.langchain.com/python/langchain-core/tools/render/render_text_description)：将工具名称和描述输出为纯文本。
- <span id="member-render_text_description_and_args-1"></span>[`render_text_description_and_args()`](https://reference.langchain.com/python/langchain-core/tools/render/render_text_description_and_args)：将工具名称、描述和参数模式输出为纯文本。

## 类 {#classes}

- <span id="member-BaseTool-0"></span>[`BaseTool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool)
