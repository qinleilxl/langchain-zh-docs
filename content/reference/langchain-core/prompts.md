---
source: https://reference.langchain.com/python/langchain-core/prompts
title: prompts
kind: module
descriptionZh: 用模板生成语言模型所需的文本、聊天消息和结构化输出提示。
qualifiedName: langchain_core.prompts
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/__init__.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用模板生成语言模型所需的文本、聊天消息和结构化输出提示。

<span id="section-classes"></span>

## 类 {#classes}

- [`PromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate)：用字符串模板和调用者提供的变量生成语言模型提示。
- [`ChatPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate)：用消息序列构造可复用的聊天提示模板。
- [`MessagesPlaceholder`](https://reference.langchain.com/python/langchain-core/prompts/chat/MessagesPlaceholder)：在模板中插入由变量提供的消息列表。
- [`HumanMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/HumanMessagePromptTemplate)：生成用户发出的消息。
- [`AIMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/AIMessagePromptTemplate)：生成 AI 发出的消息。
- [`SystemMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/SystemMessagePromptTemplate)：生成不会发送给用户的系统消息。
- [`ChatMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatMessagePromptTemplate)：生成采用指定角色的聊天消息。
- [`FewShotPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotPromptTemplate)：把示例加入文本提示模板。
- [`FewShotChatMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/few_shot/FewShotChatMessagePromptTemplate)：构造含前缀、少样本示例和后缀的聊天消息序列。
- [`FewShotPromptWithTemplates`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates)：用各自的模板格式化少样本提示的前缀、示例和后缀。
- [`StructuredPrompt`](https://reference.langchain.com/python/langchain-core/prompts/structured/StructuredPrompt)：把聊天提示连接到语言模型的结构化输出。
- [`DictPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate)：递归替换字典字符串值中的模板变量，不替换字典键。
- [`BaseChatPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate)：聊天提示模板的基类。
- [`BaseStringMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseStringMessagePromptTemplate)：用字符串提示模板构造消息的抽象基类。
- [`BaseMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate)：各类消息提示模板的基类。
- [`StringPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/string/StringPromptTemplate)：提供字符串格式化方法的提示模板基类。

## 子模块 {#modules}

- [`base`](https://reference.langchain.com/python/langchain-core/prompts/base)：提示模板的基类。
- [`chat`](https://reference.langchain.com/python/langchain-core/prompts/chat)：聊天提示模板相关接口。
- [`dict`](https://reference.langchain.com/python/langchain-core/prompts/dict)：字典提示模板。
- [`few_shot`](https://reference.langchain.com/python/langchain-core/prompts/few_shot)：包含少样本示例的提示模板。
- [`few_shot_with_templates`](https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates)：包含少样本示例的提示模板。
- [`image`](https://reference.langchain.com/python/langchain-core/prompts/image)：用于多模态模型的图像提示模板。
- [`loading`](https://reference.langchain.com/python/langchain-core/prompts/loading)：从配置或文件加载提示模板。
- [`message`](https://reference.langchain.com/python/langchain-core/prompts/message)：消息提示模板。
- [`prompt`](https://reference.langchain.com/python/langchain-core/prompts/prompt)：提示模式定义。
- [`string`](https://reference.langchain.com/python/langchain-core/prompts/string)：`BasePrompt` 模式定义。
- [`structured`](https://reference.langchain.com/python/langchain-core/prompts/structured)：语言模型的结构化提示模板。
