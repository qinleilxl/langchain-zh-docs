---
title: prompts
kind: module
source: https://reference.langchain.com/javascript/langchain-core/prompts
descriptionZh: "创建文本、聊天、多模态和少样本提示词模板，或解析模板里的变量。"
status: translated
qualifiedName: "@langchain/core/prompts"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/prompts/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

`PromptTemplate` 生成文本提示词，`ChatPromptTemplate` 将角色模板和消息占位符组合为消息列表。需要在提示词中加入示例时，可使用两种少样本模板；多模态场景可组合图像提示词。

模板语法为 `f-string` 或 `mustache`。其中 `f-string` 是 LangChain 的插值格式，在 TypeScript 中使用普通字符串传入，例如在模板内用 `{topic}` 标记变量。格式选择也决定调用哪一组解析器和渲染器。

## 导入 {#signature}

```typescript
import { ChatPromptTemplate, MessagesPlaceholder, PromptTemplate } from "@langchain/core/prompts";
```

## 函数 {#functions}

### [`checkValidTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/checkValidTemplate) {#member-checkValidTemplate-0}

使用给定的变量名检查模板能否按指定格式渲染；无效的模板会抛出错误。

### [`interpolateFString`](https://reference.langchain.com/javascript/langchain-core/prompts/interpolateFString) {#member-interpolateFString-1}

把变量值填入 `f-string` 模板，生成文本。

### [`interpolateMustache`](https://reference.langchain.com/javascript/langchain-core/prompts/interpolateMustache) {#member-interpolateMustache-2}

把变量值填入 Mustache 模板，生成文本。

### [`parseFString`](https://reference.langchain.com/javascript/langchain-core/prompts/parseFString) {#member-parseFString-3}

将 `f-string` 模板解析为字面量和变量节点。

### [`parseMustache`](https://reference.langchain.com/javascript/langchain-core/prompts/parseMustache) {#member-parseMustache-4}

将 Mustache 模板解析为模板节点。

### [`parseTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/parseTemplate) {#member-parseTemplate-5}

选择与模板格式对应的解析器，返回解析后的模板节点。

### [`renderTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/renderTemplate) {#member-renderTemplate-6}

选择与模板格式对应的渲染器，用给定的变量值生成文本。

## 类 {#classes}

### [`AIMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/AIMessagePromptTemplate) {#member-AIMessagePromptTemplate-0}

生成模型角色消息的文本模板，继承 `BaseMessageStringPromptTemplate`。

### [`BaseChatPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate) {#member-BaseChatPromptTemplate-1}

聊天提示词模板的抽象基类，继承 `BasePromptTemplate`。

### [`BaseMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate) {#member-BaseMessagePromptTemplate-2}

定义如何将输入值格式化为一个或多个聊天消息的抽象基类。

### [`BaseMessageStringPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessageStringPromptTemplate) {#member-BaseMessageStringPromptTemplate-3}

从字符串提示词生成聊天消息的抽象基类。

### [`BasePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate) {#member-BasePromptTemplate-4}

提示词模板的基类。其 `format()` 接收输入值并返回格式化后的字符串。

### [`BaseStringPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate) {#member-BaseStringPromptTemplate-5}

字符串模板的基类，`formatPromptValue()` 会返回 `StringPromptValue`。

### [`ChatMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatMessagePromptTemplate) {#member-ChatMessagePromptTemplate-6}

可为指定角色生成聊天消息的文本模板。

### [`ChatPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate) {#member-ChatPromptTemplate-7}

将一组消息模板和消息组合起来，计算出聊天提示词的完整消息序列。

### [`DictPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/DictPromptTemplate) {#member-DictPromptTemplate-8}

以字典为模板，递归格式化其中的文本字段。

### [`FewShotChatMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotChatMessagePromptTemplate) {#member-FewShotChatMessagePromptTemplate-9}

将少量示例格式化为聊天消息的模板。

### [`FewShotPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate) {#member-FewShotPromptTemplate-10}

将少量示例格式化到文本提示词中的模板。

### [`HumanMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/HumanMessagePromptTemplate) {#member-HumanMessagePromptTemplate-11}

生成用户角色消息的文本模板。

### [`ImagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/ImagePromptTemplate) {#member-ImagePromptTemplate-12}

为多模态模型格式化图像提示词。

### [`MessagesPlaceholder`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder) {#member-MessagesPlaceholder-13}

在聊天提示词中为一组消息预留位置，例如插入对话历史。

### [`PipelinePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/PipelinePromptTemplate) {#member-PipelinePromptTemplate-14}

依次格式化多个子模板，把生成的内容传给最终提示词，支持不同输入变量和部分填充。

### [`PromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/PromptTemplate) {#member-PromptTemplate-15}

表示文本提示词，可填充模板变量并生成字符串。

### [`StructuredPrompt`](https://reference.langchain.com/javascript/langchain-core/prompts/StructuredPrompt) {#member-StructuredPrompt-16}

在聊天提示词的基础上附带结构化输出模式，供支持结构化输出的模型使用。

### [`SystemMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/SystemMessagePromptTemplate) {#member-SystemMessagePromptTemplate-17}

生成系统角色消息的文本模板。

## 接口 {#interfaces}

### [`BasePromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplateInput) {#member-BasePromptTemplateInput-0}

所有提示词模板共有的构造输入。

### [`ChatMessagePromptTemplateFields`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatMessagePromptTemplateFields) {#member-ChatMessagePromptTemplateFields-1}

定义角色和文本模板等聊天消息模板字段。

### [`ChatPromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplateInput) {#member-ChatPromptTemplateInput-2}

聊天提示词模板的输入，包括组成聊天提示的消息模板。

### [`FewShotChatMessagePromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotChatMessagePromptTemplateInput) {#member-FewShotChatMessagePromptTemplateInput-3}

少样本聊天消息模板的构造输入。

### [`FewShotPromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplateInput) {#member-FewShotPromptTemplateInput-4}

少样本文本模板的构造输入。

### [`ImagePromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/ImagePromptTemplateInput) {#member-ImagePromptTemplateInput-5}

创建图像提示词模板所需的输入。

### [`MessagesPlaceholderFields`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholderFields) {#member-MessagesPlaceholderFields-6}

配置消息占位符的变量名以及是否允许省略。

### [`MessageStringPromptTemplateFields`](https://reference.langchain.com/javascript/langchain-core/prompts/MessageStringPromptTemplateFields) {#member-MessageStringPromptTemplateFields-7}

字符串消息模板的构造字段。

### [`PromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/PromptTemplateInput) {#member-PromptTemplateInput-8}

创建普通文本提示词模板所需的输入。

### [`StructuredPromptInput`](https://reference.langchain.com/javascript/langchain-core/prompts/StructuredPromptInput) {#member-StructuredPromptInput-9}

创建结构化聊天提示词的输入，在聊天提示词字段之外还包含模式。

## 类型别名 {#type-aliases}

### [`BaseMessagePromptTemplateLike`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplateLike) {#member-BaseMessagePromptTemplateLike-0}

可用作聊天提示词一部分的消息模板或消息表示。

### [`Example`](https://reference.langchain.com/javascript/langchain-core/prompts/Example) {#member-Example-1}

从字段名映射到字符串值的少样本示例对象。

### [`ExtractedFStringParams`](https://reference.langchain.com/javascript/langchain-core/prompts/ExtractedFStringParams) {#member-ExtractedFStringParams-2}

在未指定输入类型时从 `f-string` 推断参数；否则保留明确给出的输入类型。

### [`ParamsFromFString`](https://reference.langchain.com/javascript/langchain-core/prompts/ParamsFromFString) {#member-ParamsFromFString-3}

从模板文本标记提取参数名并构造其输入类型。

### [`ParsedFStringNode`](https://reference.langchain.com/javascript/langchain-core/prompts/ParsedFStringNode) {#member-ParsedFStringNode-4}

`ParsedTemplateNode` 的别名，可表示 `f-string` 和 Mustache 的解析节点。

### [`ParsedTemplateNode`](https://reference.langchain.com/javascript/langchain-core/prompts/ParsedTemplateNode) {#member-ParsedTemplateNode-5}

解析后的模板节点，可以是字面量文本或变量。

### [`PipelinePromptParams`](https://reference.langchain.com/javascript/langchain-core/prompts/PipelinePromptParams) {#member-PipelinePromptParams-6}

指定流水线中的提示词名称及模板。

### [`PipelinePromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/PipelinePromptTemplateInput) {#member-PipelinePromptTemplateInput-7}

除基础输入外，提供子模板列表和最终模板；无需显式声明 `inputVariables`。

### [`SerializedBasePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/SerializedBasePromptTemplate) {#member-SerializedBasePromptTemplate-8}

普通模板和少样本模板的序列化表示的联合类型。

### [`SerializedFewShotTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/SerializedFewShotTemplate) {#member-SerializedFewShotTemplate-9}

少样本模板的序列化表示，类型标记为 `few_shot`，包含变量、示例、分隔符和模板格式等字段。

### [`SerializedPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/SerializedPromptTemplate) {#member-SerializedPromptTemplate-10}

文本模板的序列化表示，记录输入变量，并可包含 `prompt` 类型标记、格式和模板字符串。

### [`TemplateFormat`](https://reference.langchain.com/javascript/langchain-core/prompts/TemplateFormat) {#member-TemplateFormat-11}

支持的模板格式：`"f-string"` 和 `"mustache"`。

### [`TypedPromptInputValues`](https://reference.langchain.com/javascript/langchain-core/prompts/TypedPromptInputValues) {#member-TypedPromptInputValues-12}

将声明的运行输入键用作提示词变量名的类型提示。

## 变量 {#variables}

### `DEFAULT_FORMATTER_MAPPING` {#member-DEFAULT_FORMATTER_MAPPING-0}

将各模板格式映射到默认插值函数。

### `DEFAULT_PARSER_MAPPING` {#member-DEFAULT_PARSER_MAPPING-1}

将各模板格式映射到默认解析函数。
