---
source: https://reference.langchain.com/python/langchain-core/prompts/loading
title: loading
kind: module
descriptionZh: 从配置或文件加载提示模板。
qualifiedName: langchain_core.prompts.loading
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/loading.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从配置或文件加载提示模板。

## 属性 {#properties}

- <span id="member-URL_BASE-0"></span>[`URL_BASE: str`](https://reference.langchain.com/python/langchain-core/prompts/loading/URL_BASE)
- <span id="member-logger-1"></span>[`logger`](https://reference.langchain.com/python/langchain-core/prompts/loading/logger)
- <span id="member-type_to_loader_dict-2"></span>[`type_to_loader_dict: dict[str, Callable[..., BasePromptTemplate[str]]]`](https://reference.langchain.com/python/langchain-core/prompts/loading/type_to_loader_dict)

## 函数 {#functions}

- <span id="member-deprecated-0"></span>[`deprecated()`](https://reference.langchain.com/python/langchain-core/_api/deprecation/deprecated)：将函数、类或属性标记为已弃用的装饰器。
- <span id="member-load_prompt_from_config-1"></span>[`load_prompt_from_config()`](https://reference.langchain.com/python/langchain-core/prompts/loading/load_prompt_from_config)（已弃用）：从配置字典加载提示。
- <span id="member-load_prompt-2"></span>[`load_prompt()`](https://reference.langchain.com/python/langchain-core/prompts/loading/load_prompt)（已弃用）：从本地文件加载提示；此入口以前也支持旧版 LangChainHub。

## 类 {#classes}

- <span id="member-StrOutputParser-0"></span>[`StrOutputParser`](https://reference.langchain.com/python/langchain-core/output_parsers/string/StrOutputParser)：从模型输出中提取文本内容并返回字符串。
- <span id="member-BasePromptTemplate-1"></span>[`BasePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate)：所有提示模板的基类，生成格式化的提示。
- <span id="member-ChatPromptTemplate-2"></span>[`ChatPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate)：适用于聊天模型的提示模板。
- <span id="member-FewShotPromptTemplate-3"></span>[`FewShotPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotPromptTemplate)：包含少样本示例的提示模板。
- <span id="member-PromptTemplate-4"></span>[`PromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate)：语言模型的提示模板。
