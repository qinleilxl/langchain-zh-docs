---
source: https://reference.langchain.com/python/langchain-core/prompts/chat
title: chat
kind: module
descriptionZh: 聊天提示模板相关接口。
qualifiedName: langchain_core.prompts.chat
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

聊天提示模板相关接口。

## 属性 {#properties}

- <span id="member-AnyMessage-0"></span>[`AnyMessage`](https://reference.langchain.com/python/langchain-core/messages/utils/AnyMessage)：表示任一已定义消息类型或消息分块类型的类型。
- <span id="member-PromptTemplateFormat-1"></span>[`PromptTemplateFormat: Literal['f-string', 'mustache', 'jinja2']`](https://reference.langchain.com/python/langchain-core/prompts/string/PromptTemplateFormat)
- <span id="member-MessagePromptTemplateT-2"></span>[`MessagePromptTemplateT`](https://reference.langchain.com/python/langchain-core/prompts/chat/MessagePromptTemplateT)：消息提示模板的类型变量。

## 函数 {#functions}

- <span id="member-deprecated-0"></span>[`deprecated()`](https://reference.langchain.com/python/langchain-core/_api/deprecation/deprecated)：将函数、类或属性标记为已弃用的装饰器。
- <span id="member-convert_to_messages-1"></span>[`convert_to_messages()`](https://reference.langchain.com/python/langchain-core/messages/utils/convert_to_messages)：把一组消息表示转换为消息对象列表。
- <span id="member-get_msg_title_repr-2"></span>[`get_msg_title_repr()`](https://reference.langchain.com/python/langchain-core/messages/base/get_msg_title_repr)：获取消息标题的表示形式。
- <span id="member-get_template_variables-3"></span>[`get_template_variables()`](https://reference.langchain.com/python/langchain-core/prompts/string/get_template_variables)：获取模板中的变量。
- <span id="member-get_colored_text-4"></span>[`get_colored_text()`](https://reference.langchain.com/python/langchain-core/utils/input/get_colored_text)：获取带颜色的文本。
- <span id="member-is_interactive_env-5"></span>[`is_interactive_env()`](https://reference.langchain.com/python/langchain-core/utils/interactive_env/is_interactive_env)：判断当前是否在 IPython 或 Jupyter 中运行。

## 类 {#classes}

- <span id="member-AIMessage-0"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)：AI 发出的消息。
- <span id="member-BaseMessage-1"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：消息的抽象基类。
- <span id="member-ChatMessage-2"></span>[`ChatMessage`](https://reference.langchain.com/python/langchain-core/messages/chat/ChatMessage)：可指定任意发言者（角色）的消息。
- <span id="member-HumanMessage-3"></span>[`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)：用户发出的消息。
- <span id="member-SystemMessage-4"></span>[`SystemMessage`](https://reference.langchain.com/python/langchain-core/messages/system/SystemMessage)：用于预设 AI 行为的消息。
- <span id="member-ChatPromptValue-5"></span>[`ChatPromptValue`](https://reference.langchain.com/python/langchain-core/prompt_values/ChatPromptValue)：聊天形式的提示值。
- <span id="member-BasePromptTemplate-6"></span>[`BasePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate)：所有提示模板的基类，生成格式化的提示。
- <span id="member-DictPromptTemplate-7"></span>[`DictPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/dict/DictPromptTemplate)：用字典表示的模板。
- <span id="member-ImagePromptTemplate-8"></span>[`ImagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/image/ImagePromptTemplate)：用于多模态模型的图像提示模板。
- <span id="member-BaseMessagePromptTemplate-9"></span>[`BaseMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/message/BaseMessagePromptTemplate)：消息提示模板的基类。
- <span id="member-PromptTemplate-10"></span>[`PromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate)：语言模型的提示模板。
- <span id="member-StringPromptTemplate-11"></span>[`StringPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/string/StringPromptTemplate)：提供 `format` 方法并生成提示值的字符串提示基类。
- <span id="member-MessagesPlaceholder-12"></span>[`MessagesPlaceholder`](https://reference.langchain.com/python/langchain-core/prompts/chat/MessagesPlaceholder)：接收已经以消息列表形式提供的变量的提示模板。
- <span id="member-BaseStringMessagePromptTemplate-13"></span>[`BaseStringMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseStringMessagePromptTemplate)：采用字符串提示模板的消息提示模板基类。
- <span id="member-ChatMessagePromptTemplate-14"></span>[`ChatMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatMessagePromptTemplate)：聊天消息提示模板。
- <span id="member-HumanMessagePromptTemplate-15"></span>[`HumanMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/HumanMessagePromptTemplate)：用户消息提示模板。
- <span id="member-AIMessagePromptTemplate-16"></span>[`AIMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/AIMessagePromptTemplate)：AI 消息提示模板。
- <span id="member-SystemMessagePromptTemplate-17"></span>[`SystemMessagePromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/SystemMessagePromptTemplate)：系统消息提示模板。
- <span id="member-BaseChatPromptTemplate-18"></span>[`BaseChatPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate)：聊天提示模板的基类。
- <span id="member-ChatPromptTemplate-19"></span>[`ChatPromptTemplate`](https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate)：适用于聊天模型的提示模板。

## 类型别名 {#type-aliases}

- <span id="member-MessageLike-0"></span>[`MessageLike`](https://reference.langchain.com/python/langchain-core/prompts/chat/MessageLike)
- <span id="member-MessageLikeRepresentation-1"></span>[`MessageLikeRepresentation`](https://reference.langchain.com/python/langchain-core/prompts/chat/MessageLikeRepresentation)
