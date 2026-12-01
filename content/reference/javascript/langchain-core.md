---
title: "@langchain/core"
kind: package
source: https://reference.langchain.com/javascript/langchain-core
descriptionZh: "@langchain/core 提供 LangChain.js 的核心抽象和模式，包括语言模型、聊天模型、向量存储、检索器和 Runnable 的基类。"
status: translated
qualifiedName: "@langchain/core"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/README.md
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# @langchain/core

## 说明 {#section-description}

### 🦜🍎️ @langchain/core {#️-langchaincore}

![npm 下载量](https://img.shields.io/npm/dm/@langchain/core) [![MIT 许可](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT) [![在 X 上关注 LangChain](https://img.shields.io/twitter/url/https/twitter.com/langchain_js.svg?style=social&label=Follow%20%40LangChain)](https://x.com/langchain_js)

`@langchain/core` 提供 LangChain.js 的核心抽象和模式，包括语言模型、聊天模型、向量存储、检索器和 Runnable 的基类。

#### 💾 快速安装 {#-quick-install}

```bash
pnpm install @langchain/core
```

#### 🤔 这个包有什么用？ {#-what-is-this}

`@langchain/core` 包含支撑 LangChain 生态系统其他部分的基础抽象。这些抽象尽量保持模块化和简单，例如语言模型、文档加载器、嵌入模型、向量存储和检索器的抽象接口。任何提供方只要实现相应接口，就能接入 LangChain 生态系统的其他组件。

例如，可以这样安装特定提供方的包：

```bash
pnpm install @langchain/openai
```

然后这样使用它们：

```typescript
import { StringOutputParser } from "@langchain/core/output_parsers";
import { ChatPromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";

const prompt = ChatPromptTemplate.fromTemplate(
  `Answer the following question to the best of your ability:\n{question}`
);

const model = new ChatOpenAI({
  model: "gpt-4o-mini",
  temperature: 0.8,
});

const outputParser = new StringOutputParser();

const chain = prompt.pipe(model).pipe(outputParser);

const stream = await chain.stream({
  question: "Why is the sky blue?",
});

for await (const chunk of stream) {
  console.log(chunk);
}

/*
The
 sky
 appears
 blue
 because
 of
 a
 phenomenon
 known
 as
 Ray
leigh
 scattering
*/
```

为确保兼容，项目中使用的所有 LangChain 包都必须共享同一个 `@langchain/core` 版本。基础 LangChain 包本身也依赖 Core，所以同样适用。你可能需要安装特定版本的 `@langchain/core`，或将其解析为与其他包的依赖要求相符的版本。

#### 📦 创建自己的包 {#-creating-your-own-package}

其他 LangChain 包应使用此包作为依赖，并继承其中的类。参考此仓库中的 [`@langchain/anthropic`](https://github.com/langchain-ai/langchainjs/tree/main/libs/providers/langchain-anthropic)。

由于项目中使用的所有包必须共享同一个 Core 版本，自建的包不应把 `@langchain/core` 列为直接依赖。应将它同时列为对等依赖（`peerDependencies`）和开发依赖（`devDependencies`）。建议用波浪号（`~`）范围，允许安装向后兼容的不同补丁版本：

```json
{
  "name": "@langchain/anthropic",
  "version": "0.0.3",
  "description": "Anthropic integrations for LangChain.js",
  "type": "module",
  "author": "LangChain",
  "license": "MIT",
  "dependencies": {
    "@anthropic-ai/sdk": "^0.10.0"
  },
  "peerDependencies": {
    "@langchain/core": "~0.3.0"
  },
  "devDependencies": {
    "@langchain/core": "~0.3.0"
  }
}
```

建议采用类似 [`@langchain/anthropic`](https://github.com/langchain-ai/langchainjs/tree/main/libs/providers/langchain-anthropic) 的构建步骤，让包同时兼容 ESM 和 CJS。运行 `npm publish` 前，先运行 `pnpm build`。

#### 💁 参与贡献 {#-contributing}

`@langchain/core` 是底层包，其中的抽象不会频繁变化，因此大多数贡献应提交给更上层的 LangChain 包。

修复问题或提出建议时，请遵循主包的贡献指南。详情见[贡献指南](https://github.com/langchain-ai/langchainjs/tree/main/CONTRIBUTING.md)。

如发现安全问题或有安全方面的疑虑，请按照[安全指南](https://github.com/langchain-ai/.github/blob/main/SECURITY.md)报告。

## 类 {#section-classes}

- [`BaseCache`](https://reference.langchain.com/javascript/langchain-core/caches/BaseCache)：所有缓存的基类。各缓存实现都应继承此类。
- [`InMemoryCache`](https://reference.langchain.com/javascript/langchain-core/caches/InMemoryCache)：在内存中保存 LLM 生成结果的缓存。
- [`BaseCallbackHandler`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/BaseCallbackHandler)：创建 LangChain 回调处理器的抽象基类。子类可重写可选方法来处理运行过程中的事件。
- [`BaseCallbackManager`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseCallbackManager)：管理来自 LangChain 各组件的回调。
- [`BaseRunManager`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseRunManager)：LangChain 运行管理器的基类。
- [`CallbackManager`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManager)
- [`CallbackManagerForChainRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForChainRun)：管理链运行中的回调。
- [`CallbackManagerForLLMRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForLLMRun)：管理 LLM 运行中的回调。
- [`CallbackManagerForRetrieverRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForRetrieverRun)：管理检索器运行中的回调。
- [`CallbackManagerForToolRun`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerForToolRun)：管理工具运行中的回调。
- [`BaseChatMessageHistory`](https://reference.langchain.com/javascript/langchain-core/chat_history/BaseChatMessageHistory)：所有聊天消息历史记录的基类。
- [`BaseListChatMessageHistory`](https://reference.langchain.com/javascript/langchain-core/chat_history/BaseListChatMessageHistory)：所有基于列表的聊天消息历史记录的基类。
- [`InMemoryChatMessageHistory`](https://reference.langchain.com/javascript/langchain-core/chat_history/InMemoryChatMessageHistory)：在内存中保存聊天消息历史记录。继承 `BaseListChatMessageHistory`，可读取、添加和清空消息。
- [`BaseDecisionModel`](https://reference.langchain.com/javascript/langchain-core/decisions/BaseDecisionModel)：根据文本、消息或结构化状态回答带类型的问题。决策模型会基于共享状态评估一个或多个问题，并返回相应类型的答案。
- [`BaseDocumentLoader`](https://reference.langchain.com/javascript/langchain-core/document_loaders/base/BaseDocumentLoader)：文档加载器的抽象基类，提供默认的 `loadAndSplit()` 实现。子类仍需实现 `load()`。
- [`LangSmithLoader`](https://reference.langchain.com/javascript/langchain-core/document_loaders/langsmith/LangSmithLoader)：接入 LangSmith 的文档加载器。构造参数见详情。
- [`BaseDocumentTransformer`](https://reference.langchain.com/javascript/langchain-core/documents/BaseDocumentTransformer)：文档转换器的抽象基类。接收文档数组并返回转换后的文档数组；输入和输出的长度不一定相同。
- [`Document`](https://reference.langchain.com/javascript/langchain-core/documents/Document)：表示一份可供处理的文档。
- [`MappingDocumentTransformer`](https://reference.langchain.com/javascript/langchain-core/documents/MappingDocumentTransformer)：为每个输入文档恰好返回一个转换后文档的转换器。
- [`Embeddings`](https://reference.langchain.com/javascript/langchain-core/embeddings/Embeddings)：提供文档和查询嵌入方法的抽象类。
- [`ContextOverflowError`](https://reference.langchain.com/javascript/langchain-core/errors/ContextOverflowError)：语言模型输入超过上下文窗口时抛出的错误，例如提示词和历史消息合计过长。
- [`LangChainError`](https://reference.langchain.com/javascript/langchain-core/errors/LangChainError)：所有 LangChain 错误的基类。其他错误类应直接或间接继承它，可用 `LangChainError.isInstance(obj)` 判断。
- [`ModelAbortError`](https://reference.langchain.com/javascript/langchain-core/errors/ModelAbortError)：表示调用、流式传输或批量执行在完成前被取消的模型操作错误。
- [`ModelRefusalError`](https://reference.langchain.com/javascript/langchain-core/errors/ModelRefusalError)：表示模型拒绝的错误。提供方有时会把拒绝作为成功响应返回；需要将拒绝作为错误处理时，LangChain 会抛出此异常。
- [`BaseExampleSelector`](https://reference.langchain.com/javascript/langchain-core/example_selectors/BaseExampleSelector)：示例选择器的基类。
- [`BasePromptSelector`](https://reference.langchain.com/javascript/langchain-core/example_selectors/BasePromptSelector)：定义如何为给定语言模型选择提示词的抽象类。
- [`ConditionalPromptSelector`](https://reference.langchain.com/javascript/langchain-core/example_selectors/ConditionalPromptSelector)：根据一组条件选择提示词。若条件均不成立，则返回默认提示词。
- [`LengthBasedExampleSelector`](https://reference.langchain.com/javascript/langchain-core/example_selectors/LengthBasedExampleSelector)：按长度选取示例，确保所选示例的总长度不超过给定上限。
- [`SemanticSimilarityExampleSelector`](https://reference.langchain.com/javascript/langchain-core/example_selectors/SemanticSimilarityExampleSelector)：基于语义相似度选取示例，继承 `BaseExampleSelector`。
- [`_HashedDocument`](https://reference.langchain.com/javascript/langchain-core/indexing/_HashedDocument)：根据页面内容和元数据计算哈希值的 `Document`，用于索引。
- [`RecordManager`](https://reference.langchain.com/javascript/langchain-core/indexing/RecordManager)
- [`BaseLangChain`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain)：语言模型、链和工具的基类。
- [`BaseLanguageModel`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModel)：语言模型的基类。
- [`BaseChatModel`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel)：聊天模型的基类，继承 `BaseLanguageModel`，可根据输入消息生成聊天响应。
- [`SimpleChatModel`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/SimpleChatModel)：继承 `BaseChatModel` 的抽象类，提供简化的 `_generate` 实现。
- [`BaseLLM`](https://reference.langchain.com/javascript/langchain-core/language_models/llms/BaseLLM)：LLM 封装器，接收一个或多个提示词并返回字符串。
- [`LLM`](https://reference.langchain.com/javascript/langchain-core/language_models/llms/LLM)：提供比 `BaseLLM` 更简单的继承接口，子类只需实现 `_call`，无须实现 `_generate`。
- [`ChatModelStream`](https://reference.langchain.com/javascript/langchain-core/language_models/stream/ChatModelStream)：聊天模型流式调用返回的主要对象。可以通过 `AsyncIterable<ChatModelStreamEvent>` 读取原始事件，也可以直接 `await` 获取 `AIMessage`。
- [`ReasoningContentStream`](https://reference.langchain.com/javascript/langchain-core/language_models/stream/ReasoningContentStream)：推理内容（思维链）的带类型流。接口与 `TextContentStream` 相同，输出的是推理块。
- [`TextContentStream`](https://reference.langchain.com/javascript/langchain-core/language_models/stream/TextContentStream)：文本内容的带类型流。迭代时获得增量文本，`await` 得到拼接后的完整文本，`.full` 则逐次给出累计文本。
- [`ToolCallsStream`](https://reference.langchain.com/javascript/langchain-core/language_models/stream/ToolCallsStream)：工具调用的带类型流。迭代时在每次工具调用完成后产出对应的 `ToolCall`；`await` 得到完整数组，`.full` 逐次给出累计数组。
- [`UsageMetadataStream`](https://reference.langchain.com/javascript/langchain-core/language_models/stream/UsageMetadataStream)：使用量元数据的带类型流。
- [`Serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable)
- [`BaseMemory`](https://reference.langchain.com/javascript/langchain-core/memory/BaseMemory)：LangChain 链的记忆基类。记忆是链的状态，可记录以往的执行信息，并将这些信息注入后续调用。
- [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage)：表示模型生成的对话消息。继承消息基类，可使用 `content`、`name`、`additional_kwargs` 等字段。
- [`AIMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk)：模型消息的分块，可与其他模型消息分块拼接。
- [`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage)：所有对话消息类型的基类。提供 `content`、`name`、`additional_kwargs` 等属性，以及 `toDict()`、`_getType()` 等方法。
- [`BaseMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk)：可与其他消息分块拼接的消息分块基类，具体类型负责合并内容和附加字段。
- [`ChatMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ChatMessage)：表示对话中的一条聊天消息。
- [`ChatMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ChatMessageChunk)：聊天消息的分块，可与其他聊天消息分块拼接。
- [`FunctionMessage`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessage)：表示对话中的函数消息。
- [`FunctionMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk)：函数消息的分块，可与其他函数消息分块拼接。
- [`HumanMessage`](https://reference.langchain.com/javascript/langchain-core/messages/HumanMessage)：表示对话中由用户发送的消息。
- [`HumanMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/HumanMessageChunk)：用户消息的分块，可与其他用户消息分块拼接。
- [`RemoveMessage`](https://reference.langchain.com/javascript/langchain-core/messages/RemoveMessage)：用于删除其他消息的消息。它的内容始终是空数组 `[]`，因此没有 `MessageStructure` 类型参数。
- [`SystemMessage`](https://reference.langchain.com/javascript/langchain-core/messages/SystemMessage)：表示对话中的系统消息。
- [`SystemMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/SystemMessageChunk)：系统消息的分块，可与其他系统消息分块拼接。
- [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage)：表示对话中一条承载工具调用结果的消息。
- [`ToolMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessageChunk)：工具消息的分块，可与其他工具消息分块拼接。
- [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessage)：表示对话中一条承载工具调用结果的消息。
- [`ToolMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessageChunk)：工具消息的分块，可与其他工具消息分块拼接。
- [`AsymmetricStructuredOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/AsymmetricStructuredOutputParser)：处理不对称输入和输出模式的 `StructuredOutputParser`。
- [`BaseCumulativeTransformOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParser)：可处理流式输入的输出解析器基类。继承 `BaseTransformOutputParser`，可将解析结果转换为差异格式。
- [`BaseLLMOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser)：解析大语言模型（LLM）输出的抽象基类。提供解析调用结果及使用指定输入调用解析器的方法。
- [`BaseOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser)：解析 LLM 调用输出的类。
- [`BaseTransformOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseTransformOutputParser)：解析 LLM 调用输出，也接受流式输入。
- [`BytesOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BytesOutputParser)：从 `LLMResult` 中提取最可能的字符串，并将它编码为字节。
- [`CommaSeparatedListOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/CommaSeparatedListOutputParser)：将 LLM 输出解析为逗号分隔的列表。
- [`CustomListOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/CustomListOutputParser)：将 LLM 输出解析为使用指定分隔符、具有特定长度的列表。
- [`JsonMarkdownStructuredOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonMarkdownStructuredOutputParser)：用于解析 Markdown 代码片段中 JSON 数据的 `StructuredOutputParser`。
- [`JsonOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonOutputParser)：将 LLM 输出解析为 JSON 对象。
- [`ListOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/ListOutputParser)：将 LLM 调用输出解析为列表。
- [`MarkdownListOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/MarkdownListOutputParser)：将 LLM 调用输出解析为 Markdown 列表。
- [`NumberedListOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/NumberedListOutputParser)：将 LLM 调用输出解析为编号列表。
- [`OutputParserException`](https://reference.langchain.com/javascript/langchain-core/output_parsers/OutputParserException)：输出解析器在解析失败时应抛出此异常，以便与解析器内部的其他执行错误区分开。
- [`StandardSchemaOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StandardSchemaOutputParser)：解析 LLM 调用输出的类。
- [`StringOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StringOutputParser)：从 `LLMResult` 中提取最可能的字符串。
- [`StructuredOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StructuredOutputParser)：解析 LLM 调用输出的类。
- [`XMLOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParser)：可处理流式输入的 XML 输出解析器。继承 `BaseTransformOutputParser`，可将解析结果转换为差异格式。
- [`JsonKeyOutputFunctionsParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_functions/JsonKeyOutputFunctionsParser)：使用 `JsonOutputFunctionsParser` 将 LLM 输出解析为 JSON 对象，并返回指定属性。
- [`JsonOutputFunctionsParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_functions/JsonOutputFunctionsParser)：通过 `OutputFunctionsParser` 将 LLM 输出解析为 JSON 对象。
- [`OutputFunctionsParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_functions/OutputFunctionsParser)：解析 LLM 输出，可配置为只返回输出中的函数调用参数。
- [`JsonOutputKeyToolsParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/JsonOutputKeyToolsParser)：在只预期调用一个工具时，将 LLM 的工具调用输出解析为 JSON 对象。
- [`JsonOutputToolsParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/JsonOutputToolsParser)：将具备工具调用能力的 LLM 输出解析为 JSON 对象。
- [`ChatGenerationChunk`](https://reference.langchain.com/javascript/langchain-core/outputs/ChatGenerationChunk)：单次聊天生成的输出。
- [`GenerationChunk`](https://reference.langchain.com/javascript/langchain-core/outputs/GenerationChunk)：单次生成结果的一部分，用于流式传输。
- [`BasePromptValue`](https://reference.langchain.com/javascript/langchain-core/prompt_values/BasePromptValue)：所有提示值的基类。
- [`ChatPromptValue`](https://reference.langchain.com/javascript/langchain-core/prompt_values/ChatPromptValue)：表示聊天提示值，继承 `BasePromptValue`，包含一组 `BaseMessage` 实例。
- [`ImagePromptValue`](https://reference.langchain.com/javascript/langchain-core/prompt_values/ImagePromptValue)：表示图片提示值，继承 `BasePromptValue`，包含一个 `ImageURL` 实例。
- [`StringPromptValue`](https://reference.langchain.com/javascript/langchain-core/prompt_values/StringPromptValue)：以字符串表示提示值。继承 `BasePromptValue` 并重写 `toString` 和 `toChatMessages`。
- [`AIMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/AIMessagePromptTemplate)：模型消息的提示词模板，继承 `BaseMessageStringPromptTemplate`。
- [`BaseChatPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseChatPromptTemplate)：创建聊天提示词模板的抽象基类，继承 `BasePromptTemplate`。
- [`BaseMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplate)：创建消息提示词模板的抽象基类，规定对话中不同角色的消息如何格式化。
- [`BaseMessageStringPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessageStringPromptTemplate)：创建字符串消息提示词模板的抽象基类，继承 `BaseMessagePromptTemplate`。
- [`BasePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplate)：提示词模板的基类。`format` 接收一组输入值并返回字符串提示词。
- [`BaseStringPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseStringPromptTemplate)：字符串提示词模板的基类。继承 `BasePromptTemplate`，重写 `formatPromptValue` 以返回 `StringPromptValue`。
- [`ChatMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatMessagePromptTemplate)：聊天消息的提示词模板，继承 `BaseMessageStringPromptTemplate`。
- [`ChatPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplate)：表示聊天提示词。它继承 `BaseChatPromptTemplate`，用一组 `BaseMessagePromptTemplate` 实例格式化对话中的一系列消息。
- [`DictPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/DictPromptTemplate)：用于生成字典提示的 Runnable，可调用、批量执行、流式输出或转换。
- [`FewShotChatMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotChatMessagePromptTemplate)：包含少样本示例的聊天提示词模板。
- [`FewShotPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplate)：包含少样本示例的提示词模板。
- [`HumanMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/HumanMessagePromptTemplate)：用户消息的提示词模板，继承 `BaseMessageStringPromptTemplate`。
- [`ImagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/ImagePromptTemplate)：供多模态模型使用的图片提示词模板。
- [`MessagesPlaceholder`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholder)：聊天提示词中的消息占位符，继承 `BaseMessagePromptTemplate`。
- [`PipelinePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/PipelinePromptTemplate)：处理由多个提示词组成的序列，各提示词可以需要不同的输入变量。可格式化提示词、提取必需的输入值并处理部分填充。
- [`PromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/PromptTemplate)：用于表示基本 LLM 提示词的模式。
- [`StructuredPrompt`](https://reference.langchain.com/javascript/langchain-core/prompts/StructuredPrompt)：结构化聊天提示词，使用 `ChatPromptTemplate` 的输入接口。
- [`SystemMessagePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/SystemMessagePromptTemplate)：系统消息的提示词模板，继承 `BaseMessageStringPromptTemplate`。
- [`BaseRetriever`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever)：文档检索系统的抽象基类，处理字符串查询并从数据源返回最相关的文档。
- [`BaseDocumentCompressor`](https://reference.langchain.com/javascript/langchain-core/retrievers/document_compressors/BaseDocumentCompressor)：文档压缩器的基类。所有压缩器都应继承此类。
- [`RouterRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/RouterRunnable)：根据输入的 `key` 选择要调用的 Runnable，并返回它的输出。
- [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)：Runnable 是一种通用的工作单元，支持调用、批量执行、流式输出和转换。
- [`RunnableAssign`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableAssign)：为类型为 `Record<string, unknown>` 的输入对象添加键值对的 Runnable。
- [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding)：包装一个 Runnable，并在调用时应用预先绑定的部分配置。
- [`RunnableBranch`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBranch)：用一组条件分支及默认分支初始化。调用时依次判断条件，执行第一个条件成立的分支；否则执行默认分支。
- [`RunnableEach`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableEach)：将输入序列中的每个元素分别传给另一个 Runnable。
- [`RunnableLambda`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLambda)：将任意接受单个参数的函数包装成 Runnable。
- [`RunnableMap`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap)：并行运行映射中的各个 Runnable，并按原有的键返回它们的输出。
- [`RunnableParallel`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel)：并行运行映射中的各个 Runnable，并按原有的键返回它们的输出。
- [`RunnablePassthrough`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePassthrough)：像恒等函数一样原样传递输入，也可以为输出添加新字段。
- [`RunnablePick`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePick)：从 `Record<string, unknown>` 类型的对象中选取指定字段，适用于流式处理。使用 `runnable.pick()` 创建并接入链。
- [`RunnableRetry`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetry)：可在指定次数内重试的 Runnable 基类。
- [`RunnableSequence`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence)：按顺序运行一组 Runnable，将前一步的输出用作下一步的输入。
- [`RunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike)：可作为工具使用的 Runnable 封装器，调用时应用预先绑定的部分配置。
- [`RunnableWithFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks)：主 Runnable 失败时尝试其他备用 Runnable，可用于外部 API 变慢或停机时兜底。
- [`Graph`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph)
- [`MockAsyncLocalStorage`](https://reference.langchain.com/javascript/langchain-core/singletons/MockAsyncLocalStorage)
- [`BaseStore`](https://reference.langchain.com/javascript/langchain-core/stores/BaseStore)：键值存储的抽象接口。
- [`InMemoryStore`](https://reference.langchain.com/javascript/langchain-core/stores/InMemoryStore)：用内存字典实现的 `BaseStore`，用于保存键值对。
- [`BaseTranslator`](https://reference.langchain.com/javascript/langchain-core/structured_query/BaseTranslator)：具体翻译器的抽象基类，定义了 `formatFunction` 和 `mergeFilters` 两个抽象方法。
- [`BasicTranslator`](https://reference.langchain.com/javascript/langchain-core/structured_query/BasicTranslator)：继承 `BaseTranslator`，实现其抽象方法，并声明操作、比较和结构化查询的访问结果类型。
- [`Comparison`](https://reference.langchain.com/javascript/langchain-core/structured_query/Comparison)：表示比较条件的筛选指令，继承 `FilterDirective`。
- [`Expression`](https://reference.langchain.com/javascript/langchain-core/structured_query/Expression)：表示表达式的抽象类。子类须实现 `exprName` 属性和 `accept` 方法。
- [`FilterDirective`](https://reference.langchain.com/javascript/langchain-core/structured_query/FilterDirective)：表示筛选指令的抽象类，继承 `Expression`。
- [`FunctionalTranslator`](https://reference.langchain.com/javascript/langchain-core/structured_query/FunctionalTranslator)：继承 `BaseTranslator`，把结构化查询转换为函数形式的筛选器。
- [`Operation`](https://reference.langchain.com/javascript/langchain-core/structured_query/Operation)：表示运算操作的筛选指令，继承 `FilterDirective`。
- [`StructuredQuery`](https://reference.langchain.com/javascript/langchain-core/structured_query/StructuredQuery)：表示结构化查询表达式，继承 `Expression`。
- [`Visitor`](https://reference.langchain.com/javascript/langchain-core/structured_query/Visitor)：用于访问表达式的抽象类。子类须实现 `visitOperation`、`visitComparison` 和 `visitStructuredQuery`。
- [`FakeBuiltModel`](https://reference.langchain.com/javascript/langchain-core/testing/FakeBuiltModel)：通过 `fakeModel` 创建的测试用模拟聊天模型。使用 `.respond()` 和 `.respondWithTools()` 将响应加入队列，再将实例用作聊天模型。
- [`BaseToolkit`](https://reference.langchain.com/javascript/langchain-core/tools/BaseToolkit)：LangChain 工具包的抽象基类。工具包包含智能体可用的工具，子类通过 `tools` 属性提供具体工具。
- [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)：由函数、名称和描述动态创建的工具，适用于结构化数据。继承 `StructuredTool`，重写 `_call` 来执行函数。
- [`DynamicTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool)：由函数、名称和描述动态创建的工具。
- [`StructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool)：接受由 Zod 模式定义的任意结构输入的工具基类。
- [`Tool`](https://reference.langchain.com/javascript/langchain-core/tools/Tool)：接受字符串输入的工具基类。
- [`ToolInputParsingException`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInputParsingException)：工具输入解析失败时使用的自定义错误。继承 `Error`，可通过可选的 `output` 属性保存出错的输出。
- [`BaseTracer`](https://reference.langchain.com/javascript/langchain-core/tracers/base/BaseTracer)：创建 LangChain 回调处理器的抽象基类。子类可重写可选方法来处理运行过程中的事件。
- [`ConsoleCallbackHandler`](https://reference.langchain.com/javascript/langchain-core/tracers/console/ConsoleCallbackHandler)：将所有事件记录到控制台的追踪器。继承 `BaseTracer` 并重写方法来记录日志。
- [`LogStreamCallbackHandler`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/LogStreamCallbackHandler)：继承 `BaseTracer` 的回调处理器，记录运行过程并向流中发送 `RunLog`。
- [`RunLog`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/RunLog)：一组 `JSONPatchOperation`，说明如何从空字典构建运行状态。这种最精简的日志表示可以序列化为 JSON 并发送。
- [`RunLogPatch`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/RunLogPatch)：一组 `JSONPatchOperation`，说明如何从空字典构建运行状态。这种最精简的日志表示可以序列化为 JSON 并发送。
- [`RunCollectorCallbackHandler`](https://reference.langchain.com/javascript/langchain-core/tracers/run_collector/RunCollectorCallbackHandler)：收集已追踪运行的回调处理器。可取得通过 LangChain 对象发起的运行及其运行 ID。
- [`LangChainTracer`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/LangChainTracer)：用于记录 LangChain 运行的追踪器。其回调输入可配置要忽略的事件类型。
- [`AsyncCaller`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/AsyncCaller)：带并发控制和重试逻辑的异步调用器，适用于受到速率限制等约束的外部资源。
- [`AsyncGeneratorWithSetup`](https://reference.langchain.com/javascript/langchain-core/utils/stream/AsyncGeneratorWithSetup)
- [`IterableReadableStream`](https://reference.langchain.com/javascript/langchain-core/utils/stream/IterableReadableStream)
- [`FakeChatMessageHistory`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeChatMessageHistory)：测试用聊天消息历史记录，遵循聊天消息历史的基础接口。
- [`FakeChatModel`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeChatModel)：测试用聊天模型，继承聊天模型基类，可根据输入消息生成响应。
- [`FakeEmbeddings`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeEmbeddings)：测试用模拟嵌入。通过重写 `embedDocuments` 和 `embedQuery` 返回固定值。
- [`FakeListChatMessageHistory`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeListChatMessageHistory)：测试用列表式聊天消息历史记录，遵循列表式历史记录的基础接口。
- [`FakeListChatModel`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeListChatModel)：返回预设列表中的响应，适用于需要模拟聊天模型的测试。
- [`FakeLLM`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeLLM)：测试用 LLM，继承简化的 LLM 接口，只需实现 `_call` 而不需要实现 `_generate`。
- [`FakeRetriever`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeRetriever)：测试用检索器，遵循接收字符串查询并返回文档的基础检索接口。
- [`FakeRunnable`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeRunnable)：测试用 Runnable，遵循调用、批量执行、流式输出和转换的基础接口。
- [`FakeSplitIntoListParser`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeSplitIntoListParser)：逗号分隔值解析器。按逗号拆分输入文本，并去掉各项两端的空白。
- [`FakeStreamingChatModel`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeStreamingChatModel)：测试用流式聊天模型，遵循根据输入消息生成聊天响应的接口。
- [`FakeStreamingLLM`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeStreamingLLM)：测试用流式 LLM，继承以 `_call` 代替 `_generate` 的简化 LLM 接口。
- [`FakeTool`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeTool)：测试用工具，输入结构可由 Zod 模式定义。
- [`FakeTracer`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeTracer)：测试用追踪器，沿用可通过重写方法处理运行事件的回调接口。
- [`FakeVectorStore`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeVectorStore)：继承 `VectorStore`，在内存中保存向量。可添加文档、执行相似度搜索，并根据文本、文档或已有索引创建实例。
- [`SingleRunExtractor`](https://reference.langchain.com/javascript/langchain-core/utils/testing/SingleRunExtractor)：用于提取单次运行的回调处理器，沿用可重写事件方法的回调接口。
- [`SyntheticEmbeddings`](https://reference.langchain.com/javascript/langchain-core/utils/testing/SyntheticEmbeddings)：通过重写 `embedDocuments` 和 `embedQuery`，基于输入文档生成合成嵌入。
- [`SaveableVectorStore`](https://reference.langchain.com/javascript/langchain-core/vectorstores/SaveableVectorStore)：继承 `VectorStore` 的抽象类，定义保存和加载向量存储实例的约定，使实现能够持久化数据。
- [`VectorStore`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStore)：向量存储系统的抽象类，可对嵌入文档执行相似度搜索、添加预先计算的向量或文档，以及删除文档。
- [`VectorStoreRetriever`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStoreRetriever)：从 `VectorStore` 中基于向量相似度或最大边际相关性（MMR）检索文档的检索器，继承 `BaseRetriever`。
- [`RunnableWithMessageHistory`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory)：包装 LCEL 链并管理消息历史。把输入消息和链的输出追加到历史中，并将当前历史消息传给链。

## 函数 {#section-functions}

- [`deserializeStoredGeneration`](https://reference.langchain.com/javascript/langchain-core/caches/deserializeStoredGeneration)
- [`serializeGeneration`](https://reference.langchain.com/javascript/langchain-core/caches/serializeGeneration)
- [`callbackHandlerPrefersChatModelStreamEvents`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/callbackHandlerPrefersChatModelStreamEvents)
- [`callbackHandlerPrefersStreaming`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/callbackHandlerPrefersStreaming)
- [`isBaseCallbackHandler`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/isBaseCallbackHandler)
- [`dispatchCustomEvent`](https://reference.langchain.com/javascript/langchain-core/callbacks/dispatch/dispatchCustomEvent)：派发自定义事件。此函数使用 `async_hooks` 推断配置，仅支持非网页环境；浏览器中应使用网页版本。
- [`dispatchCustomEvent`](https://reference.langchain.com/javascript/langchain-core/callbacks/dispatch/web/dispatchCustomEvent)：派发自定义事件。必须显式提供配置对象。
- [`ensureHandler`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/ensureHandler)
- [`parseCallbackConfigArg`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/parseCallbackConfigArg)
- [`awaitAllCallbacks`](https://reference.langchain.com/javascript/langchain-core/callbacks/promises/awaitAllCallbacks)：等待队列中的所有 Promise 完成。若没有定义队列，立即返回已兑现的 Promise。
- [`consumeCallback`](https://reference.langchain.com/javascript/langchain-core/callbacks/promises/consumeCallback)：处理一个回调 Promise，可以将其加入队列，也可以等待其完成。
- [`getContextVariable`](https://reference.langchain.com/javascript/langchain-core/context/getContextVariable)：读取已设置的上下文变量。变量对当前 Runnable 调用的子 Runnable 可见；若在 Runnable 外设置，则全局可见。
- [`registerConfigureHook`](https://reference.langchain.com/javascript/langchain-core/context/registerConfigureHook)：注册回调配置钩子，将处理器自动加入每次运行。可用 `contextVar` 读取已有实例，也可用 `envVar` 配合 `handlerClass` 由环境变量开启处理器。
- [`setContextVariable`](https://reference.langchain.com/javascript/langchain-core/context/setContextVariable)：设置上下文变量。变量对当前 Runnable 调用的子 Runnable 可见；若在 Runnable 外设置，则全局可见。
- [`parseClassifierResponse`](https://reference.langchain.com/javascript/langchain-core/decisions/parseClassifierResponse)：校验提供方响应并返回 `ClassifierResponse`。拒绝未知答案类型、丢弃未知字段，用零计数和汇总总数补齐缺失的用量。
- [`parseQuestions`](https://reference.langchain.com/javascript/langchain-core/decisions/parseQuestions)：校验问题映射。每个问题必须符合相应类型的模式，包括必需指令和最少选项数；拒绝未知键，原样返回通过校验的映射。
- [`getRetryable`](https://reference.langchain.com/javascript/langchain-core/errors/getRetryable)：读取错误是否可重试的标记。
- [`stampRetryable`](https://reference.langchain.com/javascript/langchain-core/errors/stampRetryable)：把错误标记为可重试或不可重试。使用不可枚举的 Symbol，不改变错误的类或结构，因此也适用于提供方 SDK 的错误。
- [`isChatModel`](https://reference.langchain.com/javascript/langchain-core/example_selectors/isChatModel)：检查给定语言模型是否为 `BaseChatModel` 的类型守卫。
- [`isLLM`](https://reference.langchain.com/javascript/langchain-core/example_selectors/isLLM)：检查给定语言模型是否为 `BaseLLM` 的类型守卫。
- [`_batch`](https://reference.langchain.com/javascript/langchain-core/indexing/_batch)
- [`_deduplicateInOrder`](https://reference.langchain.com/javascript/langchain-core/indexing/_deduplicateInOrder)
- [`_getSourceIdAssigner`](https://reference.langchain.com/javascript/langchain-core/indexing/_getSourceIdAssigner)
- [`_isBaseDocumentLoader`](https://reference.langchain.com/javascript/langchain-core/indexing/_isBaseDocumentLoader)
- [`index`](https://reference.langchain.com/javascript/langchain-core/indexing/index)：将文档源中的数据编入向量存储，并通过记录管理器跟踪已存储的文档。
- [`calculateMaxTokens`](https://reference.langchain.com/javascript/langchain-core/language_models/base/calculateMaxTokens)
- [`getEmbeddingContextSize`](https://reference.langchain.com/javascript/langchain-core/language_models/base/getEmbeddingContextSize)
- [`getModelContextSize`](https://reference.langchain.com/javascript/langchain-core/language_models/base/getModelContextSize)：查找给定模型的上下文窗口大小，也就是最大输入 token 数。数值来自 OpenAI、Anthropic 等提供方的官方模型文档。
- [`getModelNameForTiktoken`](https://reference.langchain.com/javascript/langchain-core/language_models/base/getModelNameForTiktoken)
- [`isOpenAITool`](https://reference.langchain.com/javascript/langchain-core/language_models/base/isOpenAITool)：检查输入是否符合 OpenAI 的工具定义。
- [`convertChunksToEvents`](https://reference.langchain.com/javascript/langchain-core/language_models/compat/convertChunksToEvents)：将旧版 `ChatGenerationChunk` 的异步可迭代序列转换为带类型化增量的 `ChatModelStreamEvent`。
- [`finalizeContentBlock`](https://reference.langchain.com/javascript/langchain-core/language_models/compat/finalizeContentBlock)：在结束事件中确定内容块的最终结果。对工具调用，解析此前累积的 JSON 参数字符串。
- [`convertOpenAICompletionsStream`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/convertOpenAICompletionsStream)：将符合 OpenAI Chat Completions 结构的异步流分块转换为带类型化增量的 LangChain `ChatModelStreamEvent`。
- [`assembleStructuredOutputPipeline`](https://reference.langchain.com/javascript/langchain-core/language_models/structured_output/assembleStructuredOutputPipeline)：将 LLM 接到输出解析器。在 `includeRaw` 为真时，结果同时包含原始模型响应 `raw` 和解析结果 `parsed`。
- [`createContentParser`](https://reference.langchain.com/javascript/langchain-core/language_models/structured_output/createContentParser)：为 `jsonMode` 或 `jsonSchema` 返回的 JSON 文本选择解析器。Zod 或可序列化的 Standard Schema 会校验结果，普通 JSON Schema 不额外校验。
- [`createFunctionCallingParser`](https://reference.langchain.com/javascript/langchain-core/language_models/structured_output/createFunctionCallingParser)：根据模式创建工具调用输出解析器。Zod 或可序列化的 Standard Schema 会校验结构化工具调用的参数，普通 JSON Schema 不额外校验。
- [`load`](https://reference.langchain.com/javascript/langchain-core/load/load)：从 JSON 字符串加载 LangChain 对象。反序列化会根据文本实例化类并调用构造函数，因此不要加载不受信任的输入。
- [`get_lc_unique_name`](https://reference.langchain.com/javascript/langchain-core/load/serializable/get_lc_unique_name)：取得当前模块的唯一名称，而非父类的名称。不要重写此方法，应改用 `lc_name`。
- [`getInputValue`](https://reference.langchain.com/javascript/langchain-core/memory/getInputValue)：供记忆类选择输入值。只有一个输入值时直接使用；存在多个输入值时需要指定 `inputKey`。
- [`getOutputValue`](https://reference.langchain.com/javascript/langchain-core/memory/getOutputValue)：供记忆类选择输出值。只有一个输出值时直接使用；存在多个输出值时需要指定 `outputKey`。
- [`getPromptInputKey`](https://reference.langchain.com/javascript/langchain-core/memory/getPromptInputKey)：供记忆类查找提示词输入键，排除记忆变量和 `stop`。若剩下的键不恰好为一个，就抛出错误。
- [`_isMessageFieldWithRole`](https://reference.langchain.com/javascript/langchain-core/messages/_isMessageFieldWithRole)
- [`_mergeDicts`](https://reference.langchain.com/javascript/langchain-core/messages/_mergeDicts)
- [`_mergeLists`](https://reference.langchain.com/javascript/langchain-core/messages/_mergeLists)
- [`_mergeObj`](https://reference.langchain.com/javascript/langchain-core/messages/_mergeObj)
- [`_mergeStatus`](https://reference.langchain.com/javascript/langchain-core/messages/_mergeStatus)：合并两个状态。任一状态为 `error` 时返回 `error`，否则返回 `success`。
- [`addNotificationMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/addNotificationMetadata)：返回标记为由智能体运行框架添加的消息副本，适用于用户未亲自输入的后台任务更新或对话摘要。
- [`coerceMessageLikeToMessage`](https://reference.langchain.com/javascript/langchain-core/messages/coerceMessageLikeToMessage)
- [`collapseToolCallChunks`](https://reference.langchain.com/javascript/langchain-core/messages/collapseToolCallChunks)：按 ID 或索引归并工具调用分块，然后尝试解析和校验累积的参数，生成完整调用。
- [`convertToChunk`](https://reference.langchain.com/javascript/langchain-core/messages/convertToChunk)
- [`defaultTextSplitter`](https://reference.langchain.com/javascript/langchain-core/messages/defaultTextSplitter)：默认文本拆分器，按换行符拆分文本。
- [`filterMessages`](https://reference.langchain.com/javascript/langchain-core/messages/filterMessages)：按消息的名称、类型或 ID 筛选消息。
- [`getBufferString`](https://reference.langchain.com/javascript/langchain-core/messages/getBufferString)：供记忆类根据消息的内容和角色生成紧凑的聊天历史字符串，例如 `Human: What's the weather?`。
- [`getNotificationMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/getNotificationMetadata)：读取消息的通知元数据。
- [`iife`](https://reference.langchain.com/javascript/langchain-core/messages/iife)：立即执行传入的函数并返回结果。
- [`isFunctionMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isFunctionMessage)
- [`isFunctionMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isFunctionMessageChunk)
- [`isMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isMessage)：检查一个值是否为有效 `Message` 对象的类型守卫。
- [`isOpenAIToolCallArray`](https://reference.langchain.com/javascript/langchain-core/messages/isOpenAIToolCallArray)
- [`mapChatMessagesToStoredMessages`](https://reference.langchain.com/javascript/langchain-core/messages/mapChatMessagesToStoredMessages)：对每个 `BaseMessage` 调用 `toDict`，将消息数组转换为 `StoredMessage` 数组。
- [`mapStoredMessagesToChatMessages`](https://reference.langchain.com/javascript/langchain-core/messages/mapStoredMessagesToChatMessages)：将 `StoredMessage` 数组还原为 `BaseMessage` 数组；使用 `mapV1MessageToStoredMessage` 统一存储格式。
- [`mapStoredMessageToChatMessage`](https://reference.langchain.com/javascript/langchain-core/messages/mapStoredMessageToChatMessage)
- [`mergeContent`](https://reference.langchain.com/javascript/langchain-core/messages/mergeContent)
- [`mergeMessageRuns`](https://reference.langchain.com/javascript/langchain-core/messages/mergeMessageRuns)：合并连续出现的同类型消息。工具消息具有不同的工具调用 ID，因此不会合并。
- [`mergeResponseMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/mergeResponseMetadata)
- [`mergeUsageMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/mergeUsageMetadata)
- [`trimMessages`](https://reference.langchain.com/javascript/langchain-core/messages/trimMessages)：按 token 上限裁剪消息。
- [`defaultToolCallParser`](https://reference.langchain.com/javascript/langchain-core/messages/defaultToolCallParser)
- [`isDirectToolOutput`](https://reference.langchain.com/javascript/langchain-core/messages/isDirectToolOutput)
- [`defaultToolCallParser`](https://reference.langchain.com/javascript/langchain-core/messages/tool/defaultToolCallParser)
- [`isDirectToolOutput`](https://reference.langchain.com/javascript/langchain-core/messages/tool/isDirectToolOutput)
- [`parseJsonMarkdown`](https://reference.langchain.com/javascript/langchain-core/output_parsers/parseJsonMarkdown)
- [`parsePartialJson`](https://reference.langchain.com/javascript/langchain-core/output_parsers/parsePartialJson)
- [`parseXMLMarkdown`](https://reference.langchain.com/javascript/langchain-core/output_parsers/parseXMLMarkdown)
- [`convertLangChainToolCallToOpenAI`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/convertLangChainToolCallToOpenAI)
- [`makeInvalidToolCall`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/makeInvalidToolCall)
- [`parseToolCall`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/parseToolCall)
- [`checkValidTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/checkValidTemplate)
- [`interpolateFString`](https://reference.langchain.com/javascript/langchain-core/prompts/interpolateFString)
- [`interpolateMustache`](https://reference.langchain.com/javascript/langchain-core/prompts/interpolateMustache)
- [`parseFString`](https://reference.langchain.com/javascript/langchain-core/prompts/parseFString)
- [`parseMustache`](https://reference.langchain.com/javascript/langchain-core/prompts/parseMustache)
- [`parseTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/parseTemplate)
- [`renderTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/renderTemplate)
- [`_coerceToRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/_coerceToRunnable)
- [`ensureConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/ensureConfig)：确保传入的配置是对象并包含所有必需字段。
- [`getCallbackManagerForConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/getCallbackManagerForConfig)
- [`mergeConfigs`](https://reference.langchain.com/javascript/langchain-core/runnables/mergeConfigs)
- [`patchConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/patchConfig)：用指定属性更新 Runnable 配置。
- [`pickRunnableConfigKeys`](https://reference.langchain.com/javascript/langchain-core/runnables/pickRunnableConfigKeys)
- [`raceWithSignal`](https://reference.langchain.com/javascript/langchain-core/runnables/raceWithSignal)：同时等待 Promise 与可选的中止信号。信号先中止时以中止错误拒绝；Promise 先完成或拒绝时保留其结果。
- [`castValue`](https://reference.langchain.com/javascript/langchain-core/structured_query/castValue)：将值转换为实际的字符串或数字。LLM 可能以字符串返回整数或浮点数，而向量数据库往往要求真正的数值。
- [`isBoolean`](https://reference.langchain.com/javascript/langchain-core/structured_query/isBoolean)：检查给定值是否为布尔值。
- [`isFilterEmpty`](https://reference.langchain.com/javascript/langchain-core/structured_query/isFilterEmpty)：检查筛选器是否为空。筛选器可以是函数、对象、字符串或 `undefined`。
- [`isFloat`](https://reference.langchain.com/javascript/langchain-core/structured_query/isFloat)：检查给定值是否为浮点数。
- [`isInt`](https://reference.langchain.com/javascript/langchain-core/structured_query/isInt)：检查给定值是否为整数。
- [`isObject`](https://reference.langchain.com/javascript/langchain-core/structured_query/isObject)：检查给定参数是否为对象且不是数组。
- [`isString`](https://reference.langchain.com/javascript/langchain-core/structured_query/isString)：检查给定值是否为无法解析为数字的字符串。
- [`fakeModel`](https://reference.langchain.com/javascript/langchain-core/testing/fakeModel)：创建可链式配置的 `FakeBuiltModel` 供测试使用。将响应加入队列后可以把它当作聊天模型；响应按先进先出的顺序使用。
- [`toContainToolCall`](https://reference.langchain.com/javascript/langchain-core/testing/toContainToolCall)
- [`toHaveBeenInterrupted`](https://reference.langchain.com/javascript/langchain-core/testing/toHaveBeenInterrupted)
- [`toHaveStructuredResponse`](https://reference.langchain.com/javascript/langchain-core/testing/toHaveStructuredResponse)
- [`toHaveToolCallCount`](https://reference.langchain.com/javascript/langchain-core/testing/toHaveToolCallCount)
- [`toHaveToolCalls`](https://reference.langchain.com/javascript/langchain-core/testing/toHaveToolCalls)
- [`toHaveToolMessages`](https://reference.langchain.com/javascript/langchain-core/testing/toHaveToolMessages)
- [`asAsyncIterable`](https://reference.langchain.com/javascript/langchain-core/testing/asAsyncIterable)
- [`openAIReasoningTextChunks`](https://reference.langchain.com/javascript/langchain-core/testing/openAIReasoningTextChunks)
- [`openAITextOnlyChunks`](https://reference.langchain.com/javascript/langchain-core/testing/openAITextOnlyChunks)
- [`openAITextOnlyChunksWithUsage`](https://reference.langchain.com/javascript/langchain-core/testing/openAITextOnlyChunksWithUsage)
- [`openAIToolCallChunks`](https://reference.langchain.com/javascript/langchain-core/testing/openAIToolCallChunks)
- [`sseResponseFromOpenAIChunks`](https://reference.langchain.com/javascript/langchain-core/testing/sseResponseFromOpenAIChunks)
- [`isLangChainTool`](https://reference.langchain.com/javascript/langchain-core/tools/isLangChainTool)：检查是否符合 `StructuredTool`、`RunnableTool` 或 `StructuredToolParams` 中任一形式，将其收窄为三者中要求最少的 `StructuredToolParams`。
- [`isRunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/tools/isRunnableToolLike)：检查工具是否为 `RunnableToolLike` 的实例。
- [`isStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/isStructuredTool)：检查工具是否符合 `StructuredToolInterface`。
- [`isStructuredToolParams`](https://reference.langchain.com/javascript/langchain-core/tools/isStructuredToolParams)：检查工具是否具备 `StructuredToolParams` 所需的属性。
- [`tool`](https://reference.langchain.com/javascript/langchain-core/tools/tool)：用给定的函数、名称、描述和模式创建工具。字符串输入使用 `DynamicTool`，结构化输入使用 `DynamicStructuredTool`；支持 Zod 和 JSON Schema。
- [`isBaseTracer`](https://reference.langchain.com/javascript/langchain-core/tracers/base/isBaseTracer)
- [`isLogStreamHandler`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/isLogStreamHandler)
- [`omitPayload`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/omitPayload)：记录空载荷，同时保留运行本身、时间和子运行。可用作 `TracePolicy` 的 `processInputs` 或 `processOutputs`。
- [`classifyRateLimitError`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/classifyRateLimitError)
- [`parseRetryAfterMs`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/parseRetryAfterMs)
- [`chunkArray`](https://reference.langchain.com/javascript/langchain-core/utils/chunk_array/chunkArray)
- [`context`](https://reference.langchain.com/javascript/langchain-core/utils/context/context)：用于格式化字符串的带标签模板函数。通过模板字符串为提示词、描述和其他文本提供简洁的格式化接口。
- [`getEnv`](https://reference.langchain.com/javascript/langchain-core/utils/env/getEnv)
- [`getEnvironmentVariable`](https://reference.langchain.com/javascript/langchain-core/utils/env/getEnvironmentVariable)
- [`getRuntimeEnvironment`](https://reference.langchain.com/javascript/langchain-core/utils/env/getRuntimeEnvironment)
- [`isBrowser`](https://reference.langchain.com/javascript/langchain-core/utils/env/isBrowser)
- [`isDeno`](https://reference.langchain.com/javascript/langchain-core/utils/env/isDeno)
- [`isJsDom`](https://reference.langchain.com/javascript/langchain-core/utils/env/isJsDom)
- [`isNode`](https://reference.langchain.com/javascript/langchain-core/utils/env/isNode)
- [`isWebWorker`](https://reference.langchain.com/javascript/langchain-core/utils/env/isWebWorker)
- [`convertEventStreamToIterableReadableDataStream`](https://reference.langchain.com/javascript/langchain-core/utils/event_source_parse/convertEventStreamToIterableReadableDataStream)
- [`getBytes`](https://reference.langchain.com/javascript/langchain-core/utils/event_source_parse/getBytes)：把 `ReadableStream` 转换为基于回调的处理方式。
- [`getLines`](https://reference.langchain.com/javascript/langchain-core/utils/event_source_parse/getLines)：将任意字节分块解析为 EventSource 行缓冲区。每行格式为 `field: value`，以回车、换行或回车加换行结尾。
- [`getMessages`](https://reference.langchain.com/javascript/langchain-core/utils/event_source_parse/getMessages)：将行缓冲区解析为 EventSource 消息。
- [`convertToOpenAIFunction`](https://reference.langchain.com/javascript/langchain-core/utils/function_calling/convertToOpenAIFunction)：将 `StructuredTool` 或 `RunnableToolLike` 实例转换为适用于 OpenAI 函数调用的格式，也支持转换其 Zod 模式。
- [`convertToOpenAITool`](https://reference.langchain.com/javascript/langchain-core/utils/function_calling/convertToOpenAITool)：将 `StructuredTool` 或 `RunnableToolLike` 实例转换为适用于 OpenAI 工具调用的格式，也支持转换其 Zod 模式。
- [`isLangChainTool`](https://reference.langchain.com/javascript/langchain-core/utils/function_calling/isLangChainTool)：检查是否符合 `StructuredTool`、`RunnableTool` 或 `StructuredToolParams` 中任一形式，将其收窄为三者中要求最少的 `StructuredToolParams`。
- [`isRunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/utils/function_calling/isRunnableToolLike)：检查工具是否为 `RunnableToolLike` 的实例。
- [`isStructuredTool`](https://reference.langchain.com/javascript/langchain-core/utils/function_calling/isStructuredTool)：检查工具是否符合 `StructuredToolInterface`。
- [`isStructuredToolParams`](https://reference.langchain.com/javascript/langchain-core/utils/function_calling/isStructuredToolParams)：检查工具是否具备 `StructuredToolParams` 所需的属性。
- [`resolveLangSmithGatewayConfig`](https://reference.langchain.com/javascript/langchain-core/utils/gateway/resolveLangSmithGatewayConfig)
- [`sha256`](https://reference.langchain.com/javascript/langchain-core/utils/hash/sha256)
- [`applyPatch`](https://reference.langchain.com/javascript/langchain-core/utils/json_patch/applyPatch)：对 JSON 文档应用一组完整的 JSON Patch，返回 `newDocument` 和 `result`。原文档和补丁会被修改，值以引用方式取得。
- [`compare`](https://reference.langchain.com/javascript/langchain-core/utils/json_patch/compare)：比较两个对象并将差异生成补丁数组。
- [`toJsonSchema`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/toJsonSchema)：将 Standard JSON Schema、Zod 模式或 JSON Schema 转换为 JSON Schema。未传入自定义参数时，按模式引用缓存结果。
- [`validatesOnlyStrings`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/validatesOnlyStrings)：判断某个 JSON Schema 是否只接受字符串。遇到递归或无法解析的引用等边缘情况时，可能返回假阴性。
- [`cosineSimilarity`](https://reference.langchain.com/javascript/langchain-core/utils/math/cosineSimilarity)：逐行计算两个列数相同的矩阵之间的余弦相似度。
- [`euclideanDistance`](https://reference.langchain.com/javascript/langchain-core/utils/math/euclideanDistance)
- [`innerProduct`](https://reference.langchain.com/javascript/langchain-core/utils/math/innerProduct)
- [`matrixFunc`](https://reference.langchain.com/javascript/langchain-core/utils/math/matrixFunc)：将给定函数逐行应用于两个列数相同的矩阵。
- [`maximalMarginalRelevance`](https://reference.langchain.com/javascript/langchain-core/utils/math/maximalMarginalRelevance)：用最大边际相关性算法选择一组嵌入，兼顾与查询嵌入的相关性以及结果的多样性。
- [`normalize`](https://reference.langchain.com/javascript/langchain-core/utils/math/normalize)
- [`isCloudMetadata`](https://reference.langchain.com/javascript/langchain-core/utils/ssrf/isCloudMetadata)：检查主机名或 IP 地址是否对应已知云元数据端点。
- [`isLocalhost`](https://reference.langchain.com/javascript/langchain-core/utils/ssrf/isLocalhost)：检查主机名或 IP 地址是否指向本地主机。
- [`isPrivateIp`](https://reference.langchain.com/javascript/langchain-core/utils/ssrf/isPrivateIp)：检查 IP 地址是否属于私有地址范围，包括 RFC 1918、环回和链路本地地址等。
- [`isSafeUrl`](https://reference.langchain.com/javascript/langchain-core/utils/ssrf/isSafeUrl)：检查 URL 是否可以安全连接；此版本不抛出异常。
- [`isSameOrigin`](https://reference.langchain.com/javascript/langchain-core/utils/ssrf/isSameOrigin)：检查两个 URL 是否同源，即协议、主机和端口是否相同。使用语义化 URL 解析防止利用不同 URL 写法绕过检查。
- [`validateSafeUrl`](https://reference.langchain.com/javascript/langchain-core/utils/ssrf/validateSafeUrl)：检查 URL 是否可以安全连接。只对主机名及直接提供的 IP 地址做静态校验，不解析 DNS。
- [`isSerializableSchema`](https://reference.langchain.com/javascript/langchain-core/utils/standard_schema/isSerializableSchema)：判断值是否同时支持 Standard Schema 校验（`~standard.validate`）和转换为 JSON Schema（`~standard.jsonSchema`）。
- [`isStandardJsonSchema`](https://reference.langchain.com/javascript/langchain-core/utils/standard_schema/isStandardJsonSchema)：Standard JSON Schema V1 类型守卫。存在 `~standard.jsonSchema` 表示可转换为 JSON Schema 对象，例如用作工具定义。
- [`isStandardSchema`](https://reference.langchain.com/javascript/langchain-core/utils/standard_schema/isStandardSchema)：Standard Schema V1 类型守卫。存在 `~standard.validate` 表示可在运行时校验未知值，例如解析 LLM 输出。
- [`atee`](https://reference.langchain.com/javascript/langchain-core/utils/stream/atee)
- [`concat`](https://reference.langchain.com/javascript/langchain-core/utils/stream/concat)
- [`pipeGeneratorWithSetup`](https://reference.langchain.com/javascript/langchain-core/utils/stream/pipeGeneratorWithSetup)
- [`asAsyncIterable`](https://reference.langchain.com/javascript/langchain-core/utils/testing/asAsyncIterable)
- [`openAIReasoningTextChunks`](https://reference.langchain.com/javascript/langchain-core/utils/testing/openAIReasoningTextChunks)
- [`openAITextOnlyChunks`](https://reference.langchain.com/javascript/langchain-core/utils/testing/openAITextOnlyChunks)
- [`openAITextOnlyChunksWithUsage`](https://reference.langchain.com/javascript/langchain-core/utils/testing/openAITextOnlyChunksWithUsage)
- [`openAIToolCallChunks`](https://reference.langchain.com/javascript/langchain-core/utils/testing/openAIToolCallChunks)
- [`sseResponseFromOpenAIChunks`](https://reference.langchain.com/javascript/langchain-core/utils/testing/sseResponseFromOpenAIChunks)
- [`encodingForModel`](https://reference.langchain.com/javascript/langchain-core/utils/tiktoken/encodingForModel)
- [`getEncoding`](https://reference.langchain.com/javascript/langchain-core/utils/tiktoken/getEncoding)
- [`extendInteropZodObject`](https://reference.langchain.com/javascript/langchain-core/utils/types/extendInteropZodObject)：用其他字段扩展 Zod 对象模式，支持 Zod v3 和 v4。
- [`getInteropZodDefaultGetter`](https://reference.langchain.com/javascript/langchain-core/utils/types/getInteropZodDefaultGetter)：若 Zod 模式定义了默认值，则返回一个读取该默认值的函数。支持 v3 和 v4。
- [`getInteropZodObjectShape`](https://reference.langchain.com/javascript/langchain-core/utils/types/getInteropZodObjectShape)：取得 Zod 对象模式的字段定义，支持 Zod v3 和 v4。
- [`getSchemaDescription`](https://reference.langchain.com/javascript/langchain-core/utils/types/getSchemaDescription)：取得模式的描述（如果有）。支持 Zod v3、v4、Standard Schema 或普通对象。
- [`interopParse`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopParse)：按给定的 Zod v3 或 v4 模式解析输入并返回结果。解析失败或模式无法识别时抛出异常。
- [`interopParseAsync`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopParseAsync)：按给定的 Zod v3 或 v4 模式异步解析输入。模式无法识别或解析失败时，返回被拒绝的 Promise。
- [`interopSafeParse`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopSafeParse)：按给定的 Zod v3 或 v4 模式安全解析输入，以结果对象表示成功或失败。
- [`interopSafeParseAsync`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopSafeParseAsync)：按给定的 Zod v3 或 v4 模式异步安全解析输入，以结果对象表示成功或失败。
- [`interopZodObjectMakeFieldsOptional`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopZodObjectMakeFieldsOptional)：将符合判定条件的 Zod 对象字段改为可选。支持 v3 和 v4，并保留原模式版本。
- [`interopZodObjectPartial`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopZodObjectPartial)：取得所有字段均为可选的 Zod 对象模式，支持 Zod v3 和 v4。
- [`interopZodObjectPassthrough`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopZodObjectPassthrough)：返回允许未知键通过的 Zod 对象模式。支持 v3 和 v4；开启递归时也处理嵌套对象。
- [`interopZodObjectStrict`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopZodObjectStrict)：返回禁止未知键的严格 Zod 对象模式。支持 v3 和 v4；开启递归时也处理嵌套对象。
- [`interopZodTransformInputSchema`](https://reference.langchain.com/javascript/langchain-core/utils/types/interopZodTransformInputSchema)：提取 Zod v3 或 v4 转换模式的输入模式。非转换模式保留原样；开启递归时也处理 Zod v4 的嵌套模式。
- [`isInteropZodError`](https://reference.langchain.com/javascript/langchain-core/utils/types/isInteropZodError)
- [`isInteropZodLiteral`](https://reference.langchain.com/javascript/langchain-core/utils/types/isInteropZodLiteral)：判断给定值是否为 Zod v3 或 v4 的字面量模式 `InteropZodLiteral`。
- [`isInteropZodObject`](https://reference.langchain.com/javascript/langchain-core/utils/types/isInteropZodObject)：判断给定值是否为 Zod v3 或 v4 的对象模式 `InteropZodObject`。
- [`isInteropZodSchema`](https://reference.langchain.com/javascript/langchain-core/utils/types/isInteropZodSchema)：判断给定值（可能是 Zod 模式或普通对象）是否为 Zod 模式。
- [`isShapelessZodSchema`](https://reference.langchain.com/javascript/langchain-core/utils/types/isShapelessZodSchema)：判断 Zod 模式是否没有对象字段结构，例如 `ZodString`、`ZodNumber`、`ZodBoolean`、`ZodAny` 等。
- [`isSimpleStringZodSchema`](https://reference.langchain.com/javascript/langchain-core/utils/types/isSimpleStringZodSchema)：判断 Zod 模式是否应视为映射到 `DynamicTool` 的简单字符串模式，符合 `InteropZodType<string | undefined>` 的类型约束。
- [`isZodArrayV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodArrayV4)
- [`isZodLiteralV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodLiteralV3)
- [`isZodLiteralV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodLiteralV4)
- [`isZodNullableV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodNullableV4)
- [`isZodObjectV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodObjectV3)
- [`isZodObjectV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodObjectV4)
- [`isZodOptionalV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodOptionalV4)
- [`isZodSchema`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodSchema)：与 Zod 3 向后兼容的 `isZodSchema` 判断函数。
- [`isZodSchemaV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodSchemaV3)
- [`isZodSchemaV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/isZodSchemaV4)
- [`addLangChainErrorFields`](https://reference.langchain.com/javascript/langchain-core/errors/addLangChainErrorFields)
- [`convertToOpenAIImageBlock`](https://reference.langchain.com/javascript/langchain-core/messages/convertToOpenAIImageBlock)
- [`convertToProviderContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/convertToProviderContentBlock)：将标准数据内容块转换为提供方专有的格式。不要重写此方法，应重写更具体的转换方法。
- [`isAIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isAIMessage)
- [`isAIMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isAIMessageChunk)
- [`isBase64ContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/isBase64ContentBlock)
- [`isBaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isBaseMessage)
- [`isBaseMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isBaseMessageChunk)
- [`isChatMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isChatMessage)
- [`isChatMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isChatMessageChunk)
- [`isDataContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/isDataContentBlock)
- [`isHumanMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isHumanMessage)
- [`isHumanMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isHumanMessageChunk)
- [`isIDContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/isIDContentBlock)
- [`isPlainTextContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/isPlainTextContentBlock)
- [`isSystemMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isSystemMessage)
- [`isSystemMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isSystemMessageChunk)
- [`isURLContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/isURLContentBlock)
- [`parseBase64DataUrl`](https://reference.langchain.com/javascript/langchain-core/messages/parseBase64DataUrl)：供聊天模型提供方使用的工具，将 Base64 数据 URL 解析成类型化数组或字符串。
- [`parseMimeType`](https://reference.langchain.com/javascript/langchain-core/messages/parseMimeType)：供聊天模型提供方使用的工具，将 MIME 类型解析成主类型、子类型和参数。
- [`isToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isToolMessage)
- [`isToolMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isToolMessageChunk)
- [`isToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/isToolMessage)
- [`isToolMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/tool/isToolMessageChunk)

## 导出 {#section-modules}

- [`agents`](https://reference.langchain.com/javascript/langchain-core/agents)
- [`caches`](https://reference.langchain.com/javascript/langchain-core/caches)
- [`callbacks/base`](https://reference.langchain.com/javascript/langchain-core/callbacks/base)
- [`callbacks/dispatch`](https://reference.langchain.com/javascript/langchain-core/callbacks/dispatch)
- [`callbacks/dispatch/web`](https://reference.langchain.com/javascript/langchain-core/callbacks/dispatch/web)
- [`callbacks/manager`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager)
- [`callbacks/promises`](https://reference.langchain.com/javascript/langchain-core/callbacks/promises)
- [`chat_history`](https://reference.langchain.com/javascript/langchain-core/chat_history)
- [`context`](https://reference.langchain.com/javascript/langchain-core/context)
- [`decisions`](https://reference.langchain.com/javascript/langchain-core/decisions)
- [`document_loaders/base`](https://reference.langchain.com/javascript/langchain-core/document_loaders/base)
- [`document_loaders/langsmith`](https://reference.langchain.com/javascript/langchain-core/document_loaders/langsmith)
- [`documents`](https://reference.langchain.com/javascript/langchain-core/documents)
- [`embeddings`](https://reference.langchain.com/javascript/langchain-core/embeddings)
- [`errors`](https://reference.langchain.com/javascript/langchain-core/errors)
- [`example_selectors`](https://reference.langchain.com/javascript/langchain-core/example_selectors)
- [`index`](https://reference.langchain.com/javascript/langchain-core/index)
- [`indexing`](https://reference.langchain.com/javascript/langchain-core/indexing)
- [`language_models/base`](https://reference.langchain.com/javascript/langchain-core/language_models/base)
- [`language_models/chat_models`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models)
- [`language_models/compat`](https://reference.langchain.com/javascript/langchain-core/language_models/compat)：兼容性桥接模块，把旧式 `_streamResponseChunks` 输出（`ChatGenerationChunk` 或 `AIMessageChunk`）转换为新的 `ChatModelStreamEvent` 协议。
- [`language_models/event`](https://reference.langchain.com/javascript/langchain-core/language_models/event)：聊天模型的流式事件协议，以内容块为核心。生命周期事件携带 LangChain `ContentBlock`，增量事件报告具体变更。
- [`language_models/llms`](https://reference.langchain.com/javascript/langchain-core/language_models/llms)
- [`language_models/openai_completions_stream`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream)：将符合 OpenAI Chat Completions 结构的分块转换为 `ChatModelStreamEvent`，供 `@langchain/openai` 和与 OpenAI 兼容的提供方使用。
- [`language_models/profile`](https://reference.langchain.com/javascript/langchain-core/language_models/profile)
- [`language_models/stream`](https://reference.langchain.com/javascript/langchain-core/language_models/stream)：供聊天模型流式传输使用的带类型流类。
- [`language_models/structured_output`](https://reference.langchain.com/javascript/langchain-core/language_models/structured_output)
- [`load`](https://reference.langchain.com/javascript/langchain-core/load)：从 JSON 字符串或对象加载 LangChain 对象。反序列化会实例化类并调用构造函数，切勿对不受信任或由用户提供的输入调用 `load()`。
- [`load/serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable)
- [`memory`](https://reference.langchain.com/javascript/langchain-core/memory)
- [`messages`](https://reference.langchain.com/javascript/langchain-core/messages)
- [`messages/tool`](https://reference.langchain.com/javascript/langchain-core/messages/tool)
- [`output_parsers`](https://reference.langchain.com/javascript/langchain-core/output_parsers)
- [`output_parsers/openai_functions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_functions)
- [`output_parsers/openai_tools`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools)
- [`outputs`](https://reference.langchain.com/javascript/langchain-core/outputs)
- [`prompt_values`](https://reference.langchain.com/javascript/langchain-core/prompt_values)
- [`prompts`](https://reference.langchain.com/javascript/langchain-core/prompts)
- [`retrievers`](https://reference.langchain.com/javascript/langchain-core/retrievers)
- [`retrievers/document_compressors`](https://reference.langchain.com/javascript/langchain-core/retrievers/document_compressors)
- [`runnables`](https://reference.langchain.com/javascript/langchain-core/runnables)
- [`runnables/graph`](https://reference.langchain.com/javascript/langchain-core/runnables/graph)
- [`singletons`](https://reference.langchain.com/javascript/langchain-core/singletons)
- [`stores`](https://reference.langchain.com/javascript/langchain-core/stores)
- [`structured_query`](https://reference.langchain.com/javascript/langchain-core/structured_query)
- [`testing`](https://reference.langchain.com/javascript/langchain-core/testing)
- [`tools`](https://reference.langchain.com/javascript/langchain-core/tools)
- [`tracers/base`](https://reference.langchain.com/javascript/langchain-core/tracers/base)
- [`tracers/console`](https://reference.langchain.com/javascript/langchain-core/tracers/console)
- [`tracers/log_stream`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream)
- [`tracers/run_collector`](https://reference.langchain.com/javascript/langchain-core/tracers/run_collector)
- [`tracers/tracer_langchain`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain)
- [`types/stream`](https://reference.langchain.com/javascript/langchain-core/types/stream)
- [`utils/async_caller`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller)
- [`utils/chunk_array`](https://reference.langchain.com/javascript/langchain-core/utils/chunk_array)
- [`utils/context`](https://reference.langchain.com/javascript/langchain-core/utils/context)
- [`utils/env`](https://reference.langchain.com/javascript/langchain-core/utils/env)
- [`utils/event_source_parse`](https://reference.langchain.com/javascript/langchain-core/utils/event_source_parse)
- [`utils/format`](https://reference.langchain.com/javascript/langchain-core/utils/format)
- [`utils/function_calling`](https://reference.langchain.com/javascript/langchain-core/utils/function_calling)
- [`utils/gateway`](https://reference.langchain.com/javascript/langchain-core/utils/gateway)
- [`utils/hash`](https://reference.langchain.com/javascript/langchain-core/utils/hash)
- [`utils/json_patch`](https://reference.langchain.com/javascript/langchain-core/utils/json_patch)
- [`utils/json_schema`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema)
- [`utils/math`](https://reference.langchain.com/javascript/langchain-core/utils/math)
- [`utils/ssrf`](https://reference.langchain.com/javascript/langchain-core/utils/ssrf)
- [`utils/standard_schema`](https://reference.langchain.com/javascript/langchain-core/utils/standard_schema)
- [`utils/stream`](https://reference.langchain.com/javascript/langchain-core/utils/stream)
- [`utils/testing`](https://reference.langchain.com/javascript/langchain-core/utils/testing)
- [`utils/tiktoken`](https://reference.langchain.com/javascript/langchain-core/utils/tiktoken)
- [`utils/types`](https://reference.langchain.com/javascript/langchain-core/utils/types)
- [`utils/uuid`](https://reference.langchain.com/javascript/langchain-core/utils/uuid)
- [`vectorstores`](https://reference.langchain.com/javascript/langchain-core/vectorstores)

## 接口 {#section-interfaces}

- [`BaseCallbackHandlerInput`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/BaseCallbackHandlerInput)：用于记录 LangChain 运行的追踪器。其回调输入可配置要忽略的事件类型。
- [`CallbackHandlerMethods`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/CallbackHandlerMethods)：回调的基础接口。所有方法均为可选；已实现的方法会在相应事件发生时调用，并收到 `CallbackManager` 生成的运行 ID。
- [`CallbackHandlerPrefersChatModelStreamEvents`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/CallbackHandlerPrefersChatModelStreamEvents)：回调处理器可用此接口声明：优先接收聊天模型流式事件，而非旧式 token 或分块回调。
- [`CallbackHandlerPrefersStreaming`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/CallbackHandlerPrefersStreaming)：回调处理器可用此接口声明是否优先接收语言模型的流式响应，而非一次性交付的完整响应。
- [`NewTokenIndices`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/NewTokenIndices)：语言模型或聊天模型以流式方式输出新 token 时，对应的索引信息。
- [`BaseCallbackConfig`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/BaseCallbackConfig)
- [`CallbackManagerOptions`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/CallbackManagerOptions)
- [`BaseDecisionModelFields`](https://reference.langchain.com/javascript/langchain-core/decisions/BaseDecisionModelFields)：所有决策模型共有的配置字段。
- [`ClassifierRequest`](https://reference.langchain.com/javascript/langchain-core/decisions/ClassifierRequest)：调用决策模型一次所需的完整输入。状态与问题都放在 Runnable 输入中，以便一起参与组合、批处理和追踪。
- [`ClassifierResponse`](https://reference.langchain.com/javascript/langchain-core/decisions/ClassifierResponse)：单次分类请求返回的带类型答案和元数据。`answers` 包含所有答案；`nouls`、`choices`、`scores` 和 `boxes` 按答案类型筛选。
- [`ClassifierResponseFields`](https://reference.langchain.com/javascript/langchain-core/decisions/ClassifierResponseFields)：模型提供商构造 `ClassifierResponse` 时填写的字段。
- [`DocumentLoader`](https://reference.langchain.com/javascript/langchain-core/document_loaders/base/DocumentLoader)：定义加载和切分文档的方法。
- [`LangSmithLoaderFields`](https://reference.langchain.com/javascript/langchain-core/document_loaders/langsmith/LangSmithLoaderFields)
- [`DocumentInput`](https://reference.langchain.com/javascript/langchain-core/documents/DocumentInput)
- [`DocumentInterface`](https://reference.langchain.com/javascript/langchain-core/documents/DocumentInterface)
- [`EmbeddingsInterface`](https://reference.langchain.com/javascript/langchain-core/embeddings/EmbeddingsInterface)
- [`LengthBasedExampleSelectorInput`](https://reference.langchain.com/javascript/langchain-core/example_selectors/LengthBasedExampleSelectorInput)：创建 `LengthBasedExampleSelector` 时传入的参数。
- [`HashedDocumentInterface`](https://reference.langchain.com/javascript/langchain-core/indexing/HashedDocumentInterface)
- [`RecordManagerInterface`](https://reference.langchain.com/javascript/langchain-core/indexing/RecordManagerInterface)
- [`BaseFunctionCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseFunctionCallOptions)
- [`BaseLangChainParams`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChainParams)
- [`BaseLanguageModelCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelCallOptions)
- [`BaseLanguageModelInterface`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelInterface)：Runnable 实现的基础接口，用于兼容不同版本的 LangChain Core。补丁版本不应更改此接口。
- [`BaseLanguageModelParams`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelParams)：语言模型参数的基础接口。`BaseLanguageModel` 子类的构造函数应接受扩展此接口的参数。
- [`BaseLanguageModelTracingCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelTracingCallOptions)
- [`FunctionDefinition`](https://reference.langchain.com/javascript/langchain-core/language_models/base/FunctionDefinition)
- [`TokenUsage`](https://reference.langchain.com/javascript/langchain-core/language_models/base/TokenUsage)：LLM 调用返回 token 用量时使用的共用接口。
- [`ToolDefinition`](https://reference.langchain.com/javascript/langchain-core/language_models/base/ToolDefinition)
- [`BlockDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/event/BlockDelta)：通用内容块更新。将增量字段浅合并到正在传输的内容块。
- [`ContentBlockDeltaEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ContentBlockDeltaEvent)：内容块每次更新时发出，`delta` 携带文本、推理、数据、工具参数等增量，也可指定浅合并字段。
- [`ContentBlockFinishEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ContentBlockFinishEvent)：内容块完成时发出的事件。
- [`ContentBlockStartEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ContentBlockStartEvent)：新的内容块开始传输时发出的事件。
- [`DataDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/event/DataDelta)：编码数据增量，追加到活动多模态内容块的 `data` 字段。
- [`MessageFinishEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/MessageFinishEvent)：模型响应完成时发出一次。
- [`MessageStartEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/MessageStartEvent)：模型响应开始时发出一次。
- [`ProviderEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ProviderEvent)：透传无法映射为标准类型的模型提供商原生事件。
- [`ReasoningDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ReasoningDelta)：推理文本增量，追加到活动内容块的 `reasoning` 字段。
- [`StreamErrorEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/StreamErrorEvent)：流遇到不可恢复的错误时发出。
- [`TextDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/event/TextDelta)：文本增量，追加到活动内容块的 `text` 字段。
- [`ToolCallDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ToolCallDelta)：将工具参数片段追加到活动的 `tool_call_chunk` 或 `server_tool_call_chunk` 的 `args` 字段；缺少参数时按空字符串处理，单个片段无需是有效的 JSON。
- [`UsageUpdateEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/UsageUpdateEvent)：提供商上报用量更新时发出。事件携带截至当前的累计快照，不能直接相加。
- [`BaseLLMCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/llms/BaseLLMCallOptions)
- [`BaseLLMParams`](https://reference.langchain.com/javascript/langchain-core/language_models/llms/BaseLLMParams)：语言模型参数的基础接口。`BaseLanguageModel` 子类的构造函数应接受扩展此接口的参数。
- [`ConvertOpenAICompletionsStreamOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/ConvertOpenAICompletionsStreamOptions)
- [`OpenAICompletionsDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/OpenAICompletionsDelta)
- [`OpenAICompletionsStreamChoice`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/OpenAICompletionsStreamChoice)
- [`OpenAICompletionsStreamChunk`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/OpenAICompletionsStreamChunk)
- [`OpenAICompletionsToolCallDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/OpenAICompletionsToolCallDelta)
- [`OpenAICompletionsUsage`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/OpenAICompletionsUsage)
- [`ModelProfile`](https://reference.langchain.com/javascript/langchain-core/language_models/profile/ModelProfile)：描述语言模型的功能与限制，例如输入和输出约束、多模态支持、工具调用及结构化输出。
- [`LoadOptions`](https://reference.langchain.com/javascript/langchain-core/load/LoadOptions)：加载已序列化的 LangChain 对象时使用的选项。
- [`BaseSerialized`](https://reference.langchain.com/javascript/langchain-core/load/serializable/BaseSerialized)
- [`SerializableInterface`](https://reference.langchain.com/javascript/langchain-core/load/serializable/SerializableInterface)
- [`SerializableLike`](https://reference.langchain.com/javascript/langchain-core/load/serializable/SerializableLike)：可序列化对象的接口。通过鸭子类型匹配对象结构，避免循环导入。
- [`SerializedConstructor`](https://reference.langchain.com/javascript/langchain-core/load/serializable/SerializedConstructor)
- [`SerializedNotImplemented`](https://reference.langchain.com/javascript/langchain-core/load/serializable/SerializedNotImplemented)
- [`SerializedSecret`](https://reference.langchain.com/javascript/langchain-core/load/serializable/SerializedSecret)
- [`InvalidToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/InvalidToolCall)：记录无效工具调用的内容块，保留无法按标准解析的调用及错误信息。
- [`ServerToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ServerToolCall)
- [`ServerToolCallChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ServerToolCallChunk)
- [`ServerToolCallResult`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ServerToolCallResult)
- [`ToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ToolCall)：表示一项工具调用请求。
- [`ToolCallChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ToolCallChunk)：流式输出中尚未完整的工具调用内容块。
- [`Citation`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Citation)：消息中引用文档内容时使用的注释。
- [`NonStandard`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/NonStandard)：表示模型提供商专用、无法用 LangChain 标准内容结构表示的内容块。
- [`Reasoning`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Reasoning)：大语言模型输出的推理内容。
- [`Refusal`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Refusal)：表示模型提供商明确报告的拒绝。即使接口正常返回，也可用这个内容块识别拒绝响应。
- [`Text`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Text)：大语言模型输出的文本，通常用来表示消息正文，例如模型回答或用户消息的文字。
- [`AIMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageFields)
- [`ChatMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/ChatMessageFields)
- [`ContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock)
- [`FilterMessagesFields`](https://reference.langchain.com/javascript/langchain-core/messages/FilterMessagesFields)
- [`FunctionCall`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionCall)
- [`FunctionMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageFields)
- [`HumanMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/HumanMessageFields)
- [`MergeDictsOptions`](https://reference.langchain.com/javascript/langchain-core/messages/MergeDictsOptions)：控制 `_mergeDicts` 合并字典时的行为。
- [`Message`](https://reference.langchain.com/javascript/langchain-core/messages/Message)：定义用于组织语言模型上下文的消息对象。
- [`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure)：定义消息结构的核心接口。
- [`MessageToolDefinition`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolDefinition)：声明可在消息中使用的工具的输入和输出类型。
- [`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet)：将消息中可用的工具名称映射到各自的类型定义。
- [`NotificationMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/NotificationMetadata)：记录哪项功能添加了消息，以及该功能附带的字段。
- [`RemoveMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/RemoveMessageFields)
- [`StandardMessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/StandardMessageStructure)：定义整个库通用的基础消息结构，未指定其他结构时使用这个默认值。
- [`StoredGeneration`](https://reference.langchain.com/javascript/langchain-core/messages/StoredGeneration)
- [`StoredMessage`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessage)
- [`StoredMessageData`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessageData)
- [`StoredMessageV1`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessageV1)
- [`SystemMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/SystemMessageFields)
- [`TrimMessagesFields`](https://reference.langchain.com/javascript/langchain-core/messages/TrimMessagesFields)
- [`DirectToolOutput`](https://reference.langchain.com/javascript/langchain-core/messages/DirectToolOutput)：标记可直接从工具返回的对象。用 `ToolCall` 调用自定义 `BaseTool` 时，未带此标记的输出会自动包装成工具消息。
- [`InvalidToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/InvalidToolCall)
- [`ToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/ToolCall)
- [`ToolCallChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ToolCallChunk)：表示工具调用的一段数据，例如流式响应中的分块。合并时拼接字符串属性，只有 `index` 相同的分块才会合并。
- [`ToolMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessageFields)
- [`DirectToolOutput`](https://reference.langchain.com/javascript/langchain-core/messages/tool/DirectToolOutput)：标记可直接从工具返回的对象。用 `ToolCall` 调用自定义 `BaseTool` 时，未带此标记的输出会自动包装成工具消息。
- [`InvalidToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/tool/InvalidToolCall)
- [`ToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolCall)
- [`ToolCallChunk`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolCallChunk)：表示工具调用的一段数据，例如流式响应中的分块。合并时拼接字符串属性，只有 `index` 相同的分块才会合并。
- [`ToolMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessageFields)
- [`AsymmetricStructuredOutputParserFields`](https://reference.langchain.com/javascript/langchain-core/output_parsers/AsymmetricStructuredOutputParserFields)
- [`FormatInstructionsOptions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/FormatInstructionsOptions)：生成格式说明时使用的选项。
- [`JsonMarkdownFormatInstructionsOptions`](https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonMarkdownFormatInstructionsOptions)：生成 JSON Markdown 格式说明时使用的选项。
- [`XMLOutputParserFields`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLOutputParserFields)
- [`ChatGeneration`](https://reference.langchain.com/javascript/langchain-core/outputs/ChatGeneration)：单次生成的聊天输出。
- [`ChatResult`](https://reference.langchain.com/javascript/langchain-core/outputs/ChatResult)
- [`Generation`](https://reference.langchain.com/javascript/langchain-core/outputs/Generation)：单次生成的输出。
- [`BasePromptValueInterface`](https://reference.langchain.com/javascript/langchain-core/prompt_values/BasePromptValueInterface)
- [`ChatPromptValueFields`](https://reference.langchain.com/javascript/langchain-core/prompt_values/ChatPromptValueFields)：定义 `ChatPromptValue` 的字段。
- [`ChatPromptValueInterface`](https://reference.langchain.com/javascript/langchain-core/prompt_values/ChatPromptValueInterface)
- [`ImagePromptValueFields`](https://reference.langchain.com/javascript/langchain-core/prompt_values/ImagePromptValueFields)
- [`StringPromptValueInterface`](https://reference.langchain.com/javascript/langchain-core/prompt_values/StringPromptValueInterface)
- [`BasePromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/BasePromptTemplateInput)：所有提示模板共有的输入。
- [`ChatMessagePromptTemplateFields`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatMessagePromptTemplateFields)：定义 `ChatMessagePromptTemplate` 的字段。
- [`ChatPromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/ChatPromptTemplateInput)：定义 `ChatPromptTemplate` 的输入。
- [`FewShotChatMessagePromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotChatMessagePromptTemplateInput)：少样本聊天消息提示模板使用的通用输入。
- [`FewShotPromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/FewShotPromptTemplateInput)：少样本提示模板使用的通用输入。
- [`ImagePromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/ImagePromptTemplateInput)：创建 `ImagePromptTemplate` 所需的输入。
- [`MessagesPlaceholderFields`](https://reference.langchain.com/javascript/langchain-core/prompts/MessagesPlaceholderFields)：定义 `MessagesPlaceholder` 的字段。
- [`MessageStringPromptTemplateFields`](https://reference.langchain.com/javascript/langchain-core/prompts/MessageStringPromptTemplateFields)：定义 `MessageStringPromptTemplate` 的字段。
- [`PromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/PromptTemplateInput)：创建 `PromptTemplate` 所需的输入。
- [`StructuredPromptInput`](https://reference.langchain.com/javascript/langchain-core/prompts/StructuredPromptInput)：定义结构化聊天提示模板的输入。
- [`BaseRetrieverInput`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetrieverInput)：初始化 `BaseRetriever` 派生检索器时使用的通用配置，包括回调、标签、元数据和日志详细程度。
- [`BaseRetrieverInterface`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetrieverInterface)：定义检索器的基础接口，通过统一的 `getRelevantDocuments` 方法从数据源取回符合查询条件的文档。
- [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)
- [`RunnableInterface`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface)：所有可运行组件实现的基础接口，用于保证 LangChain Core 不同版本间的兼容性，补丁版本不应修改它。
- [`RunnableToolLikeArgs`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLikeArgs)
- [`RunnableWithMessageHistoryInputs`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistoryInputs)
- [`Edge`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Edge)
- [`Node`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Node)
- [`AsyncLocalStorageInterface`](https://reference.langchain.com/javascript/langchain-core/singletons/AsyncLocalStorageInterface)
- [`LangChainMatchers`](https://reference.langchain.com/javascript/langchain-core/testing/LangChainMatchers)：为 `BaseChatModel.streamEvents()` 的返回值提供自定义断言，通过 `ChatModelStream` 的相应 Promise 属性按需读取流。
- [`StreamMatchers`](https://reference.langchain.com/javascript/langchain-core/testing/StreamMatchers)：为 `BaseChatModel.streamEvents()` 的返回值提供自定义断言，通过 `ChatModelStream` 的相应 Promise 属性按需读取流。
- [`BaseDynamicToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/BaseDynamicToolInput)：`DynamicTool` 和 `DynamicStructuredTool` 共用的输入参数接口。
- [`DynamicStructuredToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput)：`DynamicStructuredTool` 的输入参数接口。
- [`DynamicToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicToolInput)：`DynamicTool` 的输入参数接口。
- [`StructuredToolInterface`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolInterface)：定义 LangChain 结构化工具的接口。输入模式规定语言模型在生成 `ToolCall` 时所用参数的结构。
- [`StructuredToolParams`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolParams)：定义工具时使用的模式。
- [`ToolInterface`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface)：用于接受字符串输入的工具，通常由 `Tool` 类实现。
- [`ToolParams`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams)：工具类使用的参数。
- [`ToolWrapperParams`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams)：`tool()` 的参数。输入模式可用 Zod 或 JSON Schema 定义，两种格式都会经过校验。
- [`AgentRun`](https://reference.langchain.com/javascript/langchain-core/tracers/base/AgentRun)
- [`Run`](https://reference.langchain.com/javascript/langchain-core/tracers/base/Run)
- [`LogStreamCallbackHandlerInput`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/LogStreamCallbackHandlerInput)：日志流回调处理器的输入参数，包含基础回调选项，可指定应忽略哪些事件。
- [`LangChainTracerFields`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/LangChainTracerFields)：`LangChainTracer` 的输入字段，包含基础回调选项，可指定应忽略哪些事件。
- [`Run`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/Run)
- [`RunCreate2`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/RunCreate2)
- [`RunUpdate`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/RunUpdate)
- [`TracePolicy`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/TracePolicy)：转换 `LangChainTracer` 发给 LangSmith 的运行数据。正常执行和其他回调（包括 `streamEvents`）仍使用原始输入和输出；处理函数按引用接收记录值，不得修改原值。
- [`AsyncCallerCallOptions`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/AsyncCallerCallOptions)
- [`AsyncCallerParams`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/AsyncCallerParams)
- [`EventSourceMessage`](https://reference.langchain.com/javascript/langchain-core/utils/event_source_parse/EventSourceMessage)：表示服务端发送事件（SSE）流中的一条消息。
- [`LangSmithGatewayConfig`](https://reference.langchain.com/javascript/langchain-core/utils/gateway/LangSmithGatewayConfig)
- [`LangSmithGatewayConfigOptions`](https://reference.langchain.com/javascript/langchain-core/utils/gateway/LangSmithGatewayConfigOptions)
- [`FakeChatInput`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeChatInput)：`FakeListChatModel` 特有的输入参数接口。
- [`FakeListChatModelCallOptions`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeListChatModelCallOptions)：基础聊天模型的调用选项。
- [`FakeStreamingChatModelCallOptions`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeStreamingChatModelCallOptions)：`FakeStreamingChatModel` 特有的调用选项。
- [`FakeStreamingChatModelFields`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeStreamingChatModelFields)：`FakeStreamingChatModel` 的构造参数；所有字段都有默认值，因此均为可选。
- [`FakeToolParams`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeToolParams)：测试用工具类的参数。
- [`FakeVectorStoreArgs`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeVectorStoreArgs)：`FakeVectorStore` 的构造参数，可以指定相似度函数。
- [`ToolSpec`](https://reference.langchain.com/javascript/langchain-core/utils/testing/ToolSpec)：`bindTools` 所需的最小工具结构。
- [`StreamMatchers`](https://reference.langchain.com/javascript/langchain-core/utils/testing/StreamMatchers)：为 `BaseChatModel.streamEvents()` 的返回值提供自定义断言，通过 `ChatModelStream` 的相应 Promise 属性按需读取流。
- [`InteropZodError`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodError)
- [`InteropZodIssue`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodIssue)
- [`ZodV3EffectsLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV3EffectsLike)
- [`ZodV3Like`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV3Like)
- [`ZodV3ObjectLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV3ObjectLike)
- [`ZodV3TypeDef`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV3TypeDef)
- [`ZodV4ArrayLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4ArrayLike)
- [`ZodV4Internals`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4Internals)
- [`ZodV4Like`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4Like)
- [`ZodV4NullableLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4NullableLike)
- [`ZodV4ObjectLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4ObjectLike)
- [`ZodV4OptionalLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4OptionalLike)
- [`ZodV4PipeLike`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodV4PipeLike)
- [`VectorStoreInterface`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStoreInterface)：定义向量存储的结构与操作，包括根据嵌入向量添加、删除和搜索文档，支持相似度搜索、可选过滤和按相关性检索。
- [`VectorStoreRetrieverInterface`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStoreRetrieverInterface)：定义以向量存储为后端的检索器接口，用于添加文档、存储文档嵌入并检索相关文档。
- [`Base64ContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/Base64ContentBlock)
- [`BaseDataContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/BaseDataContentBlock)
- [`IDContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/IDContentBlock)
- [`PlainTextContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/PlainTextContentBlock)
- [`URLContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/URLContentBlock)
- [`StandardContentBlockConverter`](https://reference.langchain.com/javascript/langchain-core/messages/StandardContentBlockConverter)：为聊天模型提供商的集成代码定义转换接口，在标准数据内容块与提供商专用格式之间转换。

## 类型 {#section-types}

- [`AgentAction`](https://reference.langchain.com/javascript/langchain-core/agents/AgentAction)
- [`AgentFinish`](https://reference.langchain.com/javascript/langchain-core/agents/AgentFinish)
- [`AgentStep`](https://reference.langchain.com/javascript/langchain-core/agents/AgentStep)
- [`HandleLLMNewTokenCallbackFields`](https://reference.langchain.com/javascript/langchain-core/callbacks/base/HandleLLMNewTokenCallbackFields)
- [`Callbacks`](https://reference.langchain.com/javascript/langchain-core/callbacks/manager/Callbacks)
- [`ConfigureHook`](https://reference.langchain.com/javascript/langchain-core/context/ConfigureHook)
- [`Answer`](https://reference.langchain.com/javascript/langchain-core/decisions/Answer)：决策模型返回的答案类型，以可辨识联合表示。
- [`AnswerFor`](https://reference.langchain.com/javascript/langchain-core/decisions/AnswerFor)：根据问题推导答案类型。例如，Choice 答案的 choice 字段只能取该问题预定义的标签之一。
- [`Answers`](https://reference.langchain.com/javascript/langchain-core/decisions/Answers)：以问题 ID 为键保存答案，每条答案的类型由对应问题决定。
- [`Box`](https://reference.langchain.com/javascript/langchain-core/decisions/Box)：在状态中的图像里定位指令所描述的对象。答案以图像宽高的比例表示边界框四边的位置。
- [`BoxAnswer`](https://reference.langchain.com/javascript/langchain-core/decisions/BoxAnswer)：表示 Box 问题找到的位置。confidence 是 0 到 1 的置信度，提供商未报告时为 undefined。
- [`BoxCoordinates`](https://reference.langchain.com/javascript/langchain-core/decisions/BoxCoordinates)：以 0 到 1 的比例表示边界框四条边。上边和下边从图像顶端量起，左边和右边从图像左端量起。
- [`Choice`](https://reference.langchain.com/javascript/langchain-core/decisions/Choice)：从一组固定标签中选出一个。适用于没有自然顺序的分类任务，例如为客服请求分流或识别文档类型。
- [`ChoiceAnswer`](https://reference.langchain.com/javascript/langchain-core/decisions/ChoiceAnswer)：记录 Choice 选中的标签、概率分布和置信度。choice 取自 Choice.criteria 中的标签，probabilities 以标签为键保存完整分布。
- [`Content`](https://reference.langchain.com/javascript/langchain-core/decisions/Content)：问题指令可使用文本、JSON 对象或 JSON 数组。与 State 一样，指令和判定标准的任意位置都可以包含 LangChain 标准媒体内容块。
- [`JsonValue`](https://reference.langchain.com/javascript/langchain-core/decisions/JsonValue)：表示任何可用 JSON 表达的值。
- [`Noul`](https://reference.langchain.com/javascript/langchain-core/decisions/Noul)：提出二元问题并获取答案为“是”的概率。适用于应用需要使用概率本身的情形，例如判断消息是否在报告程序缺陷。
- [`NoulAnswer`](https://reference.langchain.com/javascript/langchain-core/decisions/NoulAnswer)：表示 Noul 问题答案为“是”的概率，取值为 0 到 1。
- [`NoulCriteria`](https://reference.langchain.com/javascript/langchain-core/decisions/NoulCriteria)：可选的两种结果说明。当仅靠指令无法明确区分“是”和“否”时，可分别写清判定标准。
- [`Question`](https://reference.langchain.com/javascript/langchain-core/decisions/Question)：决策模型接受的问题类型，以可辨识联合表示。
- [`Score`](https://reference.langchain.com/javascript/langchain-core/decisions/Score)：按照有序的评分标准评估状态。适用于结果存在程度差异的情形，例如评估严重程度、紧急程度或用户的挫败感。
- [`ScoreAnswer`](https://reference.langchain.com/javascript/langchain-core/decisions/ScoreAnswer)：记录 Score 的期望分数、评分标准、概率分布及置信度。score 可以是小数，因为它概括了整个分布。
- [`State`](https://reference.langchain.com/javascript/langchain-core/decisions/State)：决策模型接受的根状态，支持字符串、JSON 对象和 JSON 数组。LangChain 的 BaseMessage 对象及消息数组可以出现在根层或任意嵌套层级。
- [`StateValue`](https://reference.langchain.com/javascript/langchain-core/decisions/StateValue)：表示 State 根层以下允许的值。
- [`EmbeddingsParams`](https://reference.langchain.com/javascript/langchain-core/embeddings/EmbeddingsParams)：初始化 Embeddings 实例所需的参数。
- [`BrandedClass`](https://reference.langchain.com/javascript/langchain-core/errors/BrandedClass)：Namespace.brand() 的返回类型，由原基类与支持多态的 isInstance 类型守卫取交集。
- [`LangChainErrorCodes`](https://reference.langchain.com/javascript/langchain-core/errors/LangChainErrorCodes)
- [`BaseGetPromptAsyncOptions`](https://reference.langchain.com/javascript/langchain-core/example_selectors/BaseGetPromptAsyncOptions)
- [`SemanticSimilarityExampleSelectorInput`](https://reference.langchain.com/javascript/langchain-core/example_selectors/SemanticSimilarityExampleSelectorInput)：定义 SemanticSimilarityExampleSelector 的输入数据。
- [`CleanupMode`](https://reference.langchain.com/javascript/langchain-core/indexing/CleanupMode)
- [`IndexOptions`](https://reference.langchain.com/javascript/langchain-core/indexing/IndexOptions)
- [`ListKeyOptions`](https://reference.langchain.com/javascript/langchain-core/indexing/ListKeyOptions)
- [`UpdateOptions`](https://reference.langchain.com/javascript/langchain-core/indexing/UpdateOptions)
- [`BaseLanguageModelInput`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelInput)
- [`FunctionCallOption`](https://reference.langchain.com/javascript/langchain-core/language_models/base/FunctionCallOption)
- [`LanguageModelLike`](https://reference.langchain.com/javascript/langchain-core/language_models/base/LanguageModelLike)
- [`LanguageModelOutput`](https://reference.langchain.com/javascript/langchain-core/language_models/base/LanguageModelOutput)
- [`SerializedLLM`](https://reference.langchain.com/javascript/langchain-core/language_models/base/SerializedLLM)
- [`StructuredOutputMethodOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/base/StructuredOutputMethodOptions)
- [`StructuredOutputType`](https://reference.langchain.com/javascript/langchain-core/language_models/base/StructuredOutputType)
- [`BaseChatModelCallOptions`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModelCallOptions)：表示基础聊天模型的调用选项。
- [`BaseChatModelParams`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModelParams)：表示基础聊天模型的初始化参数。
- [`BindToolsInput`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BindToolsInput)
- [`LangSmithParams`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/LangSmithParams)
- [`SerializedChatModel`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/SerializedChatModel)：表示已序列化的聊天模型。
- [`SerializedLLM`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/SerializedLLM)：表示已序列化的大语言模型。
- [`ToolChoice`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/ToolChoice)
- [`ChatModelStreamEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ChatModelStreamEvent)：涵盖聊天模型流中的所有事件类型。
- [`ContentBlockDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ContentBlockDelta)：涵盖内容块的所有增量类型。
- [`FinishReason`](https://reference.langchain.com/javascript/langchain-core/language_models/event/FinishReason)：表示模型响应的结束原因。例如，stop 表示自然结束，length 表示达到 token 上限，tool_use 表示模型请求执行工具，content_filter 表示内容被过滤。
- [`SerializedLLM`](https://reference.langchain.com/javascript/langchain-core/language_models/llms/SerializedLLM)
- [`OpenAICompletionsFinishReason`](https://reference.langchain.com/javascript/langchain-core/language_models/openai_completions_stream/OpenAICompletionsFinishReason)
- [`Serialized`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serialized)
- [`InputValues`](https://reference.langchain.com/javascript/langchain-core/memory/InputValues)：使用字符串作为键、任意类型作为值的记录，用于表示 Chain 的输入值。
- [`MemoryVariables`](https://reference.langchain.com/javascript/langchain-core/memory/MemoryVariables)：使用字符串作为键、任意类型作为值的记录，用于表示 Chain 的记忆变量。
- [`OutputValues`](https://reference.langchain.com/javascript/langchain-core/memory/OutputValues)：使用字符串作为键、任意类型作为值的记录，用于表示 Chain 的输出值。
- [`Audio`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Audio)：表示承载音频数据的标准多模态内容块。
- [`BaseDataRecord`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/BaseDataRecord)
- [`Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)：表示承载多模态数据的内容块。
- [`DataRecord`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecord)
- [`DataRecordBase64`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecordBase64)
- [`DataRecordFileId`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecordFileId)
- [`DataRecordUrl`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/DataRecordUrl)
- [`File`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/File)：表示承载文件数据的标准多模态内容块。
- [`Image`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Image)：表示承载图像数据的标准多模态内容块。
- [`PlainText`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/PlainText)：表示承载纯文本数据的多模态内容块。
- [`Standard`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Standard)
- [`Video`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Video)：表示承载视频数据的标准多模态内容块。
- [`Standard`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/Standard)
- [`Multimodal`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal)
- [`Standard`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Standard)
- [`Tools`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools)
- [`Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Data)
- [`$Expand`](https://reference.langchain.com/javascript/langchain-core/messages/$Expand)
- [`$InferMessageContent`](https://reference.langchain.com/javascript/langchain-core/messages/$InferMessageContent)：根据消息结构推导某类消息的内容类型。结果取决于消息结构的输出版本和指定的消息类型。
- [`$InferMessageContentBlocks`](https://reference.langchain.com/javascript/langchain-core/messages/$InferMessageContentBlocks)：从消息结构中提取与指定消息类型对应的内容块类型。
- [`$InferMessageProperties`](https://reference.langchain.com/javascript/langchain-core/messages/$InferMessageProperties)：从消息结构的属性定义中提取与指定消息类型对应的属性对象类型。
- [`$InferMessageProperty`](https://reference.langchain.com/javascript/langchain-core/messages/$InferMessageProperty)：根据消息类型和属性名，从消息结构中推导该属性的类型。
- [`$InferResponseMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/$InferResponseMetadata)：从消息结构推导指定消息类型的 response_metadata 字段类型。
- [`$InferToolCalls`](https://reference.langchain.com/javascript/langchain-core/messages/$InferToolCalls)：根据 MessageStructure 定义的工具推导 ToolCall 的联合类型，用于约束 AIMessage 中的 tool_calls 数组。
- [`$InferToolOutputs`](https://reference.langchain.com/javascript/langchain-core/messages/$InferToolOutputs)：根据 MessageStructure 定义的工具推导各种工具输出的联合类型，用于约束 ToolMessage 的内容。
- [`$MergeContentDefinition`](https://reference.langchain.com/javascript/langchain-core/messages/$MergeContentDefinition)：合并两套消息结构的内容定义，按消息类型处理各自允许的内容块类型。
- [`$MergeDiscriminatedUnion`](https://reference.langchain.com/javascript/langchain-core/messages/$MergeDiscriminatedUnion)：按判别字段合并两个可辨识联合 A 和 B。默认使用 type 字段，并按该字段的各个可能值处理对应成员。
- [`$MergeMessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/$MergeMessageStructure)：将消息结构 A 和 B 合并为一个结构，同时合并工具、内容块和属性的定义。
- [`$MergeObjects`](https://reference.langchain.com/javascript/langchain-core/messages/$MergeObjects)：递归合并对象类型 T 和 U。相同键若都对应对象，则继续合并；发生冲突时以 U 为准。
- [`$MergeOutputVersion`](https://reference.langchain.com/javascript/langchain-core/messages/$MergeOutputVersion)：合并两套消息结构时，根据双方的输出版本推导结果采用的版本。
- [`$MessageToolCallBlock`](https://reference.langchain.com/javascript/langchain-core/messages/$MessageToolCallBlock)：根据 MessageStructure 定义的工具推导工具调用内容块，将每个工具名映射到其参数和可选标识符等调用字段。
- [`$NormalizedMessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/$NormalizedMessageStructure)：将消息结构类型 T 与标准消息结构合并，使其符合标准结构；若 T 已是标准结构，则原样返回。
- [`AIMessageChunkFields`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunkFields)
- [`BaseMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageFields)
- [`BaseMessageLike`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageLike)
- [`Constructor`](https://reference.langchain.com/javascript/langchain-core/messages/Constructor)
- [`Data`](https://reference.langchain.com/javascript/langchain-core/messages/Data)
- [`InputTokenDetails`](https://reference.langchain.com/javascript/langchain-core/messages/InputTokenDetails)：细分输入 token 数量。各项可省略，其合计不必等于总数。
- [`MessageChunkUnion`](https://reference.langchain.com/javascript/langchain-core/messages/MessageChunkUnion)
- [`MessageContent`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContent)
- [`MessageFieldWithRole`](https://reference.langchain.com/javascript/langchain-core/messages/MessageFieldWithRole)
- [`MessageOutputVersion`](https://reference.langchain.com/javascript/langchain-core/messages/MessageOutputVersion)：指定消息内容的输出版本。v0 兼容字符串或内容块数组，v1 使用结构化内容块数组。
- [`MessageType`](https://reference.langchain.com/javascript/langchain-core/messages/MessageType)：表示消息类型。包含 ai、human、tool、system 等标准类型，也允许使用非空的自定义字符串类型。
- [`MessageTypeOrClass`](https://reference.langchain.com/javascript/langchain-core/messages/MessageTypeOrClass)
- [`MessageUnion`](https://reference.langchain.com/javascript/langchain-core/messages/MessageUnion)
- [`ModalitiesTokenDetails`](https://reference.langchain.com/javascript/langchain-core/messages/ModalitiesTokenDetails)
- [`OutputTokenDetails`](https://reference.langchain.com/javascript/langchain-core/messages/OutputTokenDetails)：细分输出 token 数量。各项可省略，其合计不必等于总数。
- [`PartialContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/PartialContentBlock)
- [`RawInputToolCallChunk`](https://reference.langchain.com/javascript/langchain-core/messages/RawInputToolCallChunk)：标记提供商流中非 JSON 格式的原始工具输入。它不是公开 ToolCallChunk 类型的一部分；集成可在运行时添加 isCustomTool 并以此类型传递分块。
- [`ResponseMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/ResponseMetadata)
- [`UsageMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/UsageMetadata)：记录消息的 token 用量，例如输入、输出和总量，也可包含用量明细。
- [`BaseCumulativeTransformOutputParserInput`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseCumulativeTransformOutputParserInput)
- [`Content`](https://reference.langchain.com/javascript/langchain-core/output_parsers/Content)
- [`JsonMarkdownStructuredOutputParserInput`](https://reference.langchain.com/javascript/langchain-core/output_parsers/JsonMarkdownStructuredOutputParserInput)
- [`XMLResult`](https://reference.langchain.com/javascript/langchain-core/output_parsers/XMLResult)
- [`FunctionParameters`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_functions/FunctionParameters)：表示 JSON Schema 中函数的可选参数。
- [`JsonOutputKeyToolsParserParams`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/JsonOutputKeyToolsParserParams)
- [`JsonOutputKeyToolsParserParamsInterop`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/JsonOutputKeyToolsParserParamsInterop)
- [`JsonOutputKeyToolsParserParamsSerializable`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/JsonOutputKeyToolsParserParamsSerializable)
- [`JsonOutputToolsParserParams`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/JsonOutputToolsParserParams)
- [`ParsedToolCall`](https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/ParsedToolCall)
- [`ChatGenerationChunkFields`](https://reference.langchain.com/javascript/langchain-core/outputs/ChatGenerationChunkFields)
- [`GenerationChunkFields`](https://reference.langchain.com/javascript/langchain-core/outputs/GenerationChunkFields)
- [`LLMResult`](https://reference.langchain.com/javascript/langchain-core/outputs/LLMResult)：汇总大语言模型返回的相关信息。
- [`ImageContent`](https://reference.langchain.com/javascript/langchain-core/prompt_values/ImageContent)
- [`BaseMessagePromptTemplateLike`](https://reference.langchain.com/javascript/langchain-core/prompts/BaseMessagePromptTemplateLike)
- [`Example`](https://reference.langchain.com/javascript/langchain-core/prompts/Example)
- [`ExtractedFStringParams`](https://reference.langchain.com/javascript/langchain-core/prompts/ExtractedFStringParams)
- [`ParamsFromFString`](https://reference.langchain.com/javascript/langchain-core/prompts/ParamsFromFString)
- [`ParsedFStringNode`](https://reference.langchain.com/javascript/langchain-core/prompts/ParsedFStringNode)：ParsedTemplateNode 的别名。f-string 和 Mustache 模板使用相同的节点类型。
- [`ParsedTemplateNode`](https://reference.langchain.com/javascript/langchain-core/prompts/ParsedTemplateNode)：表示解析后的模板节点，可以是字面文本，也可以是变量名。
- [`PipelinePromptParams`](https://reference.langchain.com/javascript/langchain-core/prompts/PipelinePromptParams)：包含提示词的名称和提示词本身。
- [`PipelinePromptTemplateInput`](https://reference.langchain.com/javascript/langchain-core/prompts/PipelinePromptTemplateInput)：基于 BasePromptTemplateInput，排除 inputVariables，并包含一组 pipelinePrompts 和一个 finalPrompt。
- [`SerializedBasePromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/SerializedBasePromptTemplate)：表示序列化的基础提示词模板，具体类型可以是 SerializedFewShotTemplate 或 SerializedPromptTemplate。
- [`SerializedFewShotTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/SerializedFewShotTemplate)：表示已序列化的少样本提示词模板。其中 _type 为 few_shot，input_variables 是变量名数组。
- [`SerializedPromptTemplate`](https://reference.langchain.com/javascript/langchain-core/prompts/SerializedPromptTemplate)：表示用于为语言模型生成动态提示词的序列化模板。可选字段 _type 若存在，其值为 prompt。
- [`TemplateFormat`](https://reference.langchain.com/javascript/langchain-core/prompts/TemplateFormat)：指定提示词模板的格式。
- [`TypedPromptInputValues`](https://reference.langchain.com/javascript/langchain-core/prompts/TypedPromptInputValues)
- [`Branch`](https://reference.langchain.com/javascript/langchain-core/runnables/Branch)：表示 RunnableBranch 的一个分支，由条件 Runnable 和分支 Runnable 组成。先用条件判断是否执行该分支，再由分支 Runnable 执行对应操作。
- [`BranchLike`](https://reference.langchain.com/javascript/langchain-core/runnables/BranchLike)
- [`RouterInput`](https://reference.langchain.com/javascript/langchain-core/runnables/RouterInput)
- [`RunnableBatchOptions`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBatchOptions)
- [`RunnableBindingArgs`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBindingArgs)
- [`RunnableFunc`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableFunc)
- [`RunnableIOSchema`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableIOSchema)
- [`RunnableLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLike)
- [`RunnableRetryFailedAttemptHandler`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetryFailedAttemptHandler)
- [`AND`](https://reference.langchain.com/javascript/langchain-core/structured_query/AND)：表示逻辑与运算符 AND。
- [`Comparator`](https://reference.langchain.com/javascript/langchain-core/structured_query/Comparator)：表示比较运算符，可取 EQ、NE、LT、GT、LTE 或 GTE。
- [`EQ`](https://reference.langchain.com/javascript/langchain-core/structured_query/EQ)：表示等于比较运算符 EQ。
- [`FunctionFilter`](https://reference.langchain.com/javascript/langchain-core/structured_query/FunctionFilter)：定义以 Document 为输入、返回布尔值的函数类型，用于筛选文档。
- [`GT`](https://reference.langchain.com/javascript/langchain-core/structured_query/GT)：表示大于比较运算符 GT。
- [`GTE`](https://reference.langchain.com/javascript/langchain-core/structured_query/GTE)：表示大于或等于比较运算符 GTE。
- [`LT`](https://reference.langchain.com/javascript/langchain-core/structured_query/LT)：表示小于比较运算符 LT。
- [`LTE`](https://reference.langchain.com/javascript/langchain-core/structured_query/LTE)：表示小于或等于比较运算符 LTE。
- [`NE`](https://reference.langchain.com/javascript/langchain-core/structured_query/NE)：表示不等于比较运算符 NE。
- [`NOT`](https://reference.langchain.com/javascript/langchain-core/structured_query/NOT)：表示逻辑非运算符 NOT。
- [`Operator`](https://reference.langchain.com/javascript/langchain-core/structured_query/Operator)：表示逻辑运算符，可取 AND、OR 或 NOT。
- [`OR`](https://reference.langchain.com/javascript/langchain-core/structured_query/OR)：表示逻辑或运算符 OR。
- [`TranslatorOpts`](https://reference.langchain.com/javascript/langchain-core/structured_query/TranslatorOpts)：配置 BasicTranslator 可用的逻辑运算符和比较运算符。
- [`VisitorComparisonResult`](https://reference.langchain.com/javascript/langchain-core/structured_query/VisitorComparisonResult)：表示访问比较表达式得到的结果。
- [`VisitorOperationResult`](https://reference.langchain.com/javascript/langchain-core/structured_query/VisitorOperationResult)：表示访问逻辑运算表达式得到的结果。
- [`VisitorResult`](https://reference.langchain.com/javascript/langchain-core/structured_query/VisitorResult)：表示访问逻辑运算表达式或比较表达式得到的结果。
- [`VisitorStructuredQueryResult`](https://reference.langchain.com/javascript/langchain-core/structured_query/VisitorStructuredQueryResult)：表示访问结构化查询表达式得到的结果。
- [`StreamOutputExpectation`](https://reference.langchain.com/javascript/langchain-core/testing/StreamOutputExpectation)
- [`StreamToolCallExpectation`](https://reference.langchain.com/javascript/langchain-core/testing/StreamToolCallExpectation)
- [`StreamUsageExpectation`](https://reference.langchain.com/javascript/langchain-core/testing/StreamUsageExpectation)
- [`ClientTool`](https://reference.langchain.com/javascript/langchain-core/tools/ClientTool)
- [`ContentAndArtifact`](https://reference.langchain.com/javascript/langchain-core/tools/ContentAndArtifact)
- [`ResponseFormat`](https://reference.langchain.com/javascript/langchain-core/tools/ResponseFormat)
- [`ServerTool`](https://reference.langchain.com/javascript/langchain-core/tools/ServerTool)
- [`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)：定义工具调用时传入工具处理函数的参数类型。
- [`ToolReturnType`](https://reference.langchain.com/javascript/langchain-core/tools/ToolReturnType)：根据输入、调用配置和原始输出推导 StructuredTool.invoke() 的返回类型；具体条件决定是否返回 ToolMessage。
- [`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig)
- [`ToolRuntime`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRuntime)：定义工具的运行时上下文。工具调用系统可自动向工具函数注入 ToolRuntime。
- [`ToolSchemaBase`](https://reference.langchain.com/javascript/langchain-core/tools/ToolSchemaBase)：定义 LangChain 工具可用的输入模式类型，包括 Zod 模式和 JSON Schema。
- [`RunType`](https://reference.langchain.com/javascript/langchain-core/tracers/base/RunType)
- [`LogEntry`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/LogEntry)：定义 LogStreamCallbackHandler 中日志条目的结构。
- [`RunState`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/RunState)
- [`SchemaFormat`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/SchemaFormat)
- [`StreamEvent`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/StreamEvent)：定义 streamEvents() 产生的流式事件结构。
- [`StreamEventData`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/StreamEventData)：表示 StreamEvent 携带的数据。
- [`IterableReadableStreamInterface`](https://reference.langchain.com/javascript/langchain-core/types/stream/IterableReadableStreamInterface)
- [`StreamEvent`](https://reference.langchain.com/javascript/langchain-core/types/stream/StreamEvent)：定义 streamEvents() 产生的流式事件结构。
- [`StreamEventData`](https://reference.langchain.com/javascript/langchain-core/types/stream/StreamEventData)：表示 StreamEvent 携带的数据。
- [`FailedAttemptHandler`](https://reference.langchain.com/javascript/langchain-core/utils/async_caller/FailedAttemptHandler)
- [`RuntimeEnvironment`](https://reference.langchain.com/javascript/langchain-core/utils/env/RuntimeEnvironment)
- [`Converter`](https://reference.langchain.com/javascript/langchain-core/utils/format/Converter)：表示在两种数据格式之间转换的函数，常用于在提供商专用格式与标准内部格式之间转换消息内容块。
- [`ConverterPair`](https://reference.langchain.com/javascript/langchain-core/utils/format/ConverterPair)：由两个方向相反的转换函数组成，在消息系统中用于两种格式之间的双向转换。
- [`HashKeyEncoder`](https://reference.langchain.com/javascript/langchain-core/utils/hash/HashKeyEncoder)：定义哈希键编码函数，可接收任意数量的字符串参数，例如提示词和语言模型键，并返回一个用作哈希键的字符串。
- [`Operation`](https://reference.langchain.com/javascript/langchain-core/utils/json_patch/Operation)
- [`JsonSchema7ArrayType`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7ArrayType)
- [`JsonSchema7NullableType`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7NullableType)
- [`JsonSchema7NumberType`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7NumberType)
- [`JsonSchema7ObjectType`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7ObjectType)
- [`JsonSchema7StringType`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7StringType)
- [`JsonSchema7Type`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JsonSchema7Type)
- [`ToJSONSchemaParams`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/ToJSONSchemaParams)
- [`JSONSchema`](https://reference.langchain.com/javascript/langchain-core/utils/json_schema/JSONSchema)
- [`SerializableSchema`](https://reference.langchain.com/javascript/langchain-core/utils/standard_schema/SerializableSchema)：表示同时支持运行时验证和生成 JSON Schema 的模式。传给 withStructuredOutput 的模式必须满足这两个接口。
- [`IterableReadableStreamInterface`](https://reference.langchain.com/javascript/langchain-core/utils/stream/IterableReadableStreamInterface)
- [`StreamOutputExpectation`](https://reference.langchain.com/javascript/langchain-core/utils/testing/StreamOutputExpectation)
- [`StreamToolCallExpectation`](https://reference.langchain.com/javascript/langchain-core/utils/testing/StreamToolCallExpectation)
- [`StreamUsageExpectation`](https://reference.langchain.com/javascript/langchain-core/utils/testing/StreamUsageExpectation)
- [`ChainValues`](https://reference.langchain.com/javascript/langchain-core/utils/types/ChainValues)
- [`InferInteropZodInput`](https://reference.langchain.com/javascript/langchain-core/utils/types/InferInteropZodInput)
- [`InferInteropZodOutput`](https://reference.langchain.com/javascript/langchain-core/utils/types/InferInteropZodOutput)
- [`InputValues`](https://reference.langchain.com/javascript/langchain-core/utils/types/InputValues)
- [`InteropZodDefault`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodDefault)
- [`InteropZodLiteral`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodLiteral)
- [`InteropZodObject`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodObject)
- [`InteropZodObjectShape`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodObjectShape)
- [`InteropZodOptional`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodOptional)
- [`InteropZodType`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodType)
- [`Mutable`](https://reference.langchain.com/javascript/langchain-core/utils/types/Mutable)
- [`PartialValues`](https://reference.langchain.com/javascript/langchain-core/utils/types/PartialValues)
- [`StringWithAutocomplete`](https://reference.langchain.com/javascript/langchain-core/utils/types/StringWithAutocomplete)：表示字符串值，支持自动补全建议，但不要求从建议中选取。
- [`ZodDefaultV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodDefaultV3)
- [`ZodDefaultV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodDefaultV4)
- [`ZodNullableV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodNullableV4)
- [`ZodObjectMain`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodObjectMain)
- [`ZodObjectV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodObjectV3)
- [`ZodObjectV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodObjectV4)
- [`ZodObjectV4Classic`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodObjectV4Classic)
- [`ZodOptionalV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodOptionalV3)
- [`ZodOptionalV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodOptionalV4)
- [`ZodStringV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodStringV3)
- [`ZodStringV4`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodStringV4)
- [`NonSharedArrayBuffer`](https://reference.langchain.com/javascript/langchain-core/utils/uuid/NonSharedArrayBuffer)
- [`UUIDTypes`](https://reference.langchain.com/javascript/langchain-core/utils/uuid/UUIDTypes)
- [`Version1Options`](https://reference.langchain.com/javascript/langchain-core/utils/uuid/Version1Options)
- [`Version4Options`](https://reference.langchain.com/javascript/langchain-core/utils/uuid/Version4Options)
- [`Version6Options`](https://reference.langchain.com/javascript/langchain-core/utils/uuid/Version6Options)
- [`Version7Options`](https://reference.langchain.com/javascript/langchain-core/utils/uuid/Version7Options)
- [`MaxMarginalRelevanceSearchOptions`](https://reference.langchain.com/javascript/langchain-core/vectorstores/MaxMarginalRelevanceSearchOptions)：配置最大边际相关性（MMR）搜索，在文档与查询的相似性和结果之间的多样性之间取得平衡。
- [`VectorStoreRetrieverInput`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStoreRetrieverInput)：配置 VectorStoreRetriever 的初始化参数，在 BaseRetrieverInput 的基础上加入向量存储检索器的专用选项。
- [`VectorStoreRetrieverMMRSearchKwargs`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStoreRetrieverMMRSearchKwargs)：配置 VectorStoreRetriever 执行最大边际相关性（MMR）搜索时的参数，在查询相关性与结果多样性之间取得平衡。
- [`StructuredOutputMethodParams`](https://reference.langchain.com/javascript/langchain-core/language_models/base/StructuredOutputMethodParams)
- [`DataContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/DataContentBlock)
- [`DataContentBlockType`](https://reference.langchain.com/javascript/langchain-core/messages/Data/DataContentBlockType)
- [`StandardAudioBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/StandardAudioBlock)
- [`StandardFileBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/StandardFileBlock)
- [`StandardImageBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/StandardImageBlock)
- [`StandardTextBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/StandardTextBlock)
- [`ImageDetail`](https://reference.langchain.com/javascript/langchain-core/messages/ImageDetail)
- [`MessageContentComplex`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContentComplex)
- [`MessageContentImageUrl`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContentImageUrl)
- [`MessageContentText`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContentText)
- [`OpenAIToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/OpenAIToolCall)
- [`ProviderFormatTypes`](https://reference.langchain.com/javascript/langchain-core/messages/ProviderFormatTypes)：汇集提供商专用的内容块类型，使 StandardContentBlockConverter 的各个实现只需声明自己支持的类型，并可兼容未来扩展。
