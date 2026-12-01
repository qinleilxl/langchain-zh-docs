---
source: https://reference.langchain.com/python/langchain-core/prompts/few_shot
title: few_shot
kind: module
descriptionZh: 包含少样本示例的提示模板。
qualifiedName: langchain_core.prompts.few_shot
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/few_shot.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

包含少样本示例的提示模板。

## 属性 {#properties}

- <span id="member-DEFAULT_FORMATTER_MAPPING-0"></span>[`DEFAULT_FORMATTER_MAPPING: dict[str, Callable[..., str]]`](https://reference.langchain.com/python/langchain-core/prompts/string/DEFAULT_FORMATTER_MAPPING)

## 函数 {#functions}

- <span id="member-deprecated-0"></span>[`deprecated()`](https://reference.langchain.com/python/langchain-core/_api/deprecation/deprecated)：将函数、类或属性标记为已弃用的装饰器。
- <span id="member-get_buffer_string-1"></span>[`get_buffer_string()`](https://reference.langchain.com/python/langchain-core/messages/utils/get_buffer_string)：将一组消息逐条转换为字符串，再拼接成一个字符串。
- <span id="member-check_valid_template-2"></span>[`check_valid_template()`](https://reference.langchain.com/python/langchain-core/prompts/string/check_valid_template)：检查模板字符串是否有效。
- <span id="member-get_template_variables-3"></span>[`get_template_variables()`](https://reference.langchain.com/python/langchain-core/prompts/string/get_template_variables)：获取模板中的变量。

## 类 {#classes}

- <span id="member-BaseExampleSelector-0"></span>[`BaseExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector)：从候选示例中选出要放入提示的示例的接口。
- <span id="member-BaseMessage-1"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息的抽象基类。
- <span id="member-BaseChatPromptTemplate-2"></span>[`BaseChatPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate)：聊天提示模板的基类。
- <span id="member-BaseMessagePromptTemplate-3"></span>[`BaseMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate)：消息提示模板的基类。
- <span id="member-PromptTemplate-4"></span>[`PromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate)：语言模型的提示模板。
- <span id="member-StringPromptTemplate-5"></span>[`StringPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/string/StringPromptTemplate)：提供 `format` 方法并生成提示值的字符串提示基类。
- <span id="member-FewShotPromptTemplate-6"></span>[`FewShotPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotPromptTemplate)：包含少样本示例的提示模板。
- <span id="member-FewShotChatMessagePromptTemplate-7"></span>[`FewShotChatMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotChatMessagePromptTemplate)：支持少样本示例的聊天提示模板。
