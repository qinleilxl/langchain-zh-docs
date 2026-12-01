---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/utils"
title: "实用工具"
qualifiedName: "langchain_core.utils"
descriptionZh: "用于转换工具定义和数据模式、解析 JSON、兼容 Pydantic 模型等的实用工具。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于转换工具定义和数据模式、解析 JSON、兼容 Pydantic 模型等的实用工具。

## 概览 {#section-overview}

以下列出官方工具目录的函数和模块。已译条目会打开中文参考，其余条目保留官方原文链接。

## 函数 {#section-functions}

- [`convert_to_json_schema`](https://reference.langchain.com/python/langchain-core/utils/function_calling/convert_to_json_schema)：把函数、工具或模型等模式表示转换为 JSON Schema。
- [`convert_to_openai_tool`](https://reference.langchain.com/python/langchain-core/utils/function_calling/convert_to_openai_tool)：把工具或能描述工具的对象转换为 OpenAI 工具定义。
- [`convert_to_openai_messages`](https://reference.langchain.com/python/langchain-core/messages/utils/convert_to_openai_messages)：把 LangChain 消息转换成 OpenAI 消息字典。

## 模块 {#section-modules}

- [`image`](https://reference.langchain.com/python/langchain-core/utils/image)：提供图像处理工具。
- [`function_calling`](https://reference.langchain.com/python/langchain-core/utils/function_calling)：生成 OpenAI 函数调用格式所需的函数定义和工具定义。
- [`pydantic`](https://reference.langchain.com/python/langchain-core/utils/pydantic)：提供创建模型、识别模型版本、读取字段、生成 JSON Schema 和验证数据的 Pydantic 工具。
- [`strings`](https://reference.langchain.com/python/langchain-core/utils/strings)：提供字符串处理工具。
- [`utils`](https://reference.langchain.com/python/langchain-core/utils/utils)：提供通用实用函数。
- [`html`](https://reference.langchain.com/python/langchain-core/utils/html)：提供 HTML 处理工具。
- [`env`](https://reference.langchain.com/python/langchain-core/utils/env)：提供环境变量读取工具。
- [`aiter`](https://reference.langchain.com/python/langchain-core/utils/aiter)：提供异步迭代器工具。
- [`mustache`](https://reference.langchain.com/python/langchain-core/utils/mustache)：提供 Mustache 模板工具。
- [`input`](https://reference.langchain.com/python/langchain-core/utils/input)：处理链式调用中的输入和输出文本。
- [`interactive_env`](https://reference.langchain.com/python/langchain-core/utils/interactive_env)：提供交互式环境检测工具。
- [`iter`](https://reference.langchain.com/python/langchain-core/utils/iter)：提供迭代器工具。
- [`formatting`](https://reference.langchain.com/python/langchain-core/utils/formatting)：提供字符串格式化工具。
- [`json`](https://reference.langchain.com/python/langchain-core/utils/json)：解析完整或不完整的 JSON，提取 Markdown 中的 JSON，并检查所需的键。
- [`usage`](https://reference.langchain.com/python/langchain-core/utils/usage)：提供用量统计工具。
- [`json_schema`](https://reference.langchain.com/python/langchain-core/utils/json_schema)：处理 JSON Schema 中的引用。
- [`uuid`](https://reference.langchain.com/python/langchain-core/utils/uuid)：提供生成按时间排序的单调 UUID 的工具。
