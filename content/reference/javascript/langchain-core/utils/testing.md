---
title: utils/testing
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/testing
descriptionZh: "LangChain Core 测试用的替身实现、OpenAI 流式响应测试数据和流式断言。"
status: translated
qualifiedName: "@langchain/core/utils/testing"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/testing/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

测试替身包括聊天模型、语言模型、消息历史、嵌入模型、检索器、向量存储、工具和追踪器。它们可返回预设结果或根据输入生成结果，便于测试调用、检索和流式输出。

流式响应测试数据可模拟 OpenAI Chat Completions 的文本、推理、工具调用和用量信息。使用 `streamMatchers` 可断言聊天模型流的完整输出或某一部分。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/testing";
```

## 函数 {#functions}

### [`asAsyncIterable`](https://reference.langchain.com/javascript/langchain-core/utils/testing/asAsyncIterable) {#member-asAsyncIterable-0}

将数组包装为异步可迭代对象，每次迭代按数组原顺序产出元素。

### [`openAIReasoningTextChunks`](https://reference.langchain.com/javascript/langchain-core/utils/testing/openAIReasoningTextChunks) {#member-openAIReasoningTextChunks-1}

返回含推理增量、答案文本和结束原因的 OpenAI Chat Completions 流式数据块，用于测试。

### [`openAITextOnlyChunks`](https://reference.langchain.com/javascript/langchain-core/utils/testing/openAITextOnlyChunks) {#member-openAITextOnlyChunks-2}

返回仅含文本和结束原因的 OpenAI Chat Completions 流式数据块，用于测试。

### [`openAITextOnlyChunksWithUsage`](https://reference.langchain.com/javascript/langchain-core/utils/testing/openAITextOnlyChunksWithUsage) {#member-openAITextOnlyChunksWithUsage-3}

返回带用量的纯文本流式测试数据；在最后一个块加入 `usage`，输入、输出和合计 token 数分别为 10、2 和 12。

### [`openAIToolCallChunks`](https://reference.langchain.com/javascript/langchain-core/utils/testing/openAIToolCallChunks) {#member-openAIToolCallChunks-4}

返回模拟 OpenAI 工具调用的流式数据块，其中工具参数 JSON 拆分在多个增量中。

### [`sseResponseFromOpenAIChunks`](https://reference.langchain.com/javascript/langchain-core/utils/testing/sseResponseFromOpenAIChunks) {#member-sseResponseFromOpenAIChunks-5}

将 OpenAI 流式数据块包装为 SSE `Response`。每个块按 `data:` 事件发送，全部发送完毕后关闭流；状态码为 200，内容类型为 `text/event-stream`。

## 类 {#classes}

### [`FakeChatMessageHistory`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeChatMessageHistory) {#member-FakeChatMessageHistory-0}

继承 `BaseChatMessageHistory` 的内存测试替身，支持读取、添加和清空聊天消息。

### [`FakeChatModel`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeChatModel) {#member-FakeChatModel-1}

继承 `BaseChatModel` 的测试替身，将输入消息的内容用换行拼接后作为聊天结果；如传入非空的停止序列，则返回第一项。

### [`FakeEmbeddings`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeEmbeddings) {#member-FakeEmbeddings-2}

重写 `embedDocuments()` 和 `embedQuery()`，对每份文档或每条查询返回固定向量 `[0.1, 0.2, 0.3, 0.4]`。

### [`FakeListChatMessageHistory`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeListChatMessageHistory) {#member-FakeListChatMessageHistory-3}

继承 `BaseListChatMessageHistory` 的内存测试替身，支持在列表中添加和读取消息。

### [`FakeListChatModel`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeListChatModel) {#member-FakeListChatModel-4}

返回预设响应的聊天模型测试替身。它按顺序使用响应列表，读完后从头开始；流式调用逐字符产出响应。

### [`FakeLLM`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeLLM) {#member-FakeLLM-5}

继承 `LLM` 的测试替身，通过 `_call()` 返回预设响应；未设置响应时返回原提示，也可配置要抛出的错误。

### [`FakeRetriever`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeRetriever) {#member-FakeRetriever-6}

继承 `BaseRetriever` 的测试替身，`_getRelevantDocuments()` 忽略查询并返回预设文档。默认文档内容为 `"foo"` 和 `"bar"`；基类提供的回调、标签和详细日志机制仍可使用。

### [`FakeRunnable`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeRunnable) {#member-FakeRunnable-7}

继承 `Runnable` 的测试替身。调用时默认返回包含输入的对象 `{ input }`；启用 `returnOptions` 后返回调用选项，没有选项时返回空对象。

### [`FakeSplitIntoListParser`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeSplitIntoListParser) {#member-FakeSplitIntoListParser-8}

按逗号拆分输入文本，并移除各项两端的空白字符。

### [`FakeStreamingChatModel`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeStreamingChatModel) {#member-FakeStreamingChatModel-9}

继承 `BaseChatModel` 的流式测试替身，可输出预设消息块；未提供消息块时，逐字符输出预设响应或输入文本。支持配置测试用的工具格式和错误。

### [`FakeStreamingLLM`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeStreamingLLM) {#member-FakeStreamingLLM-10}

继承 `LLM` 的流式测试替身。依次取用预设响应，用尽后回用输入；流式响应按设定间隔逐字符输出，也可配置要抛出的错误。

### [`FakeTool`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeTool) {#member-FakeTool-11}

继承 `StructuredTool` 的测试替身，接收由 Zod 对象模式定义的输入，并将解析后的参数序列化为 JSON 字符串。

### [`FakeTracer`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeTracer) {#member-FakeTracer-12}

继承 `BaseTracer` 的回调处理器测试替身，会把要持久化的运行记录追加到内存中的 `runs` 数组。

### [`FakeVectorStore`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeVectorStore) {#member-FakeVectorStore-13}

继承 `VectorStore`，将向量保存在内存中，并支持添加文档和相似性搜索。可从文本或文档构建实例；`fromExistingIndex()` 在此测试实现中只创建空实例。

### [`SingleRunExtractor`](https://reference.langchain.com/javascript/langchain-core/utils/testing/SingleRunExtractor) {#member-SingleRunExtractor-14}

继承 `BaseTracer` 的回调处理器测试替身。调用 `extract()` 可等待首个传入 `persistRun()` 的运行记录。

### [`SyntheticEmbeddings`](https://reference.langchain.com/javascript/langchain-core/utils/testing/SyntheticEmbeddings) {#member-SyntheticEmbeddings-15}

重写 `embedDocuments()` 和 `embedQuery()`，按输入文本生成合成嵌入。文本拆成若干块，每块计算一个数值，这些数值组成嵌入向量。

## 接口 {#interfaces}

### [`FakeChatInput`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeChatInput) {#member-FakeChatInput-0}

`FakeListChatModel` 的构造参数，包含预设响应，并可指定等待时间、是否发送测试事件及流式响应最后一块的生成信息。

### [`FakeListChatModelCallOptions`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeListChatModelCallOptions) {#member-FakeListChatModelCallOptions-1}

`FakeListChatModel` 的调用选项，继承聊天模型的通用选项，可通过 `thrownErrorString` 模拟错误。

### [`FakeStreamingChatModelCallOptions`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeStreamingChatModelCallOptions) {#member-FakeStreamingChatModelCallOptions-2}

`FakeStreamingChatModel` 的调用选项，沿用 `BaseChatModelCallOptions`。

### [`FakeStreamingChatModelFields`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeStreamingChatModelFields) {#member-FakeStreamingChatModelFields-3}

`FakeStreamingChatModel` 的构造参数。该模型特有的字段均为可选项，包括逐字符输出间隔、备用响应、指定消息块、工具格式和模拟错误。

### [`FakeToolParams`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeToolParams) {#member-FakeToolParams-4}

`FakeTool` 的构造参数，扩展 `ToolParams` 并要求提供名称、描述和 Zod 对象模式。

### [`FakeVectorStoreArgs`](https://reference.langchain.com/javascript/langchain-core/utils/testing/FakeVectorStoreArgs) {#member-FakeVectorStoreArgs-5}

`FakeVectorStore` 的构造参数，可选的 `similarity` 函数用于计算相似度。

### [`ToolSpec`](https://reference.langchain.com/javascript/langchain-core/utils/testing/ToolSpec) {#member-ToolSpec-6}

`bindTools` 所需的最小工具结构，包含名称、可选描述，以及 Zod 模式或普通 JSON Schema 对象。

### [`StreamMatchers`](https://reference.langchain.com/javascript/langchain-core/utils/testing/StreamMatchers) {#member-StreamMatchers-7}

针对 `BaseChatModel.streamEvents()` 返回结果的自定义断言。断言通过 `ChatModelStream` 中相应的可等待属性按需消费流。

## 类型别名 {#type-aliases}

### [`StreamOutputExpectation`](https://reference.langchain.com/javascript/langchain-core/utils/testing/StreamOutputExpectation) {#member-StreamOutputExpectation-0}

最终流式消息的期望字段，可比较消息 ID、文本、工具调用、用量或响应元数据。

### [`StreamToolCallExpectation`](https://reference.langchain.com/javascript/langchain-core/utils/testing/StreamToolCallExpectation) {#member-StreamToolCallExpectation-1}

流式工具调用的期望结构，包含工具名称和参数对象。

### [`StreamUsageExpectation`](https://reference.langchain.com/javascript/langchain-core/utils/testing/StreamUsageExpectation) {#member-StreamUsageExpectation-2}

流式用量的期望字段，可比较输入、输出和总 token 数及输入、输出 token 的明细。

## 变量 {#variables}

### `streamMatchers` {#member-streamMatchers-0}

`streamMatchers: __type`

可注册到 `expect.extend()` 的流式匹配器，用于断言拼接文本、推理文本、按序排列的工具调用、用量或最终消息。
