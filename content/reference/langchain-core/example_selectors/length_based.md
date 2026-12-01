---
title: "length_based"
kind: "module"
descriptionZh: "根据长度预算选择提示词示例。"
qualifiedName: "langchain_core.example_selectors.length_based"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/length_based"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/length_based.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据长度预算选择提示词示例。

选择器先计算当前输入的长度，再按原有顺序选取余下预算能容纳的示例。

## 类 {#classes}

- <span id="member-BaseExampleSelector-0"></span>[`BaseExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector)：用于选择提示词示例的抽象接口。
- <span id="member-PromptTemplate-1"></span>[`PromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate)：通过填入变量为语言模型生成提示词的模板。
- <span id="member-LengthBasedExampleSelector-2"></span>[`LengthBasedExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector)：按提示词的长度预算选取示例。
