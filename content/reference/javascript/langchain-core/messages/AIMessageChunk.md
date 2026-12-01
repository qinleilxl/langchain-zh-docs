---
title: AIMessageChunk
kind: class
source: https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk
descriptionZh: "模型消息的分块，可与其他模型消息分块拼接。"
status: translated
qualifiedName: "@langchain/core/messages/AIMessageChunk"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/ai.ts#L296
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# AIMessageChunk

> `@langchain/core/messages` 类。自 v1.4 起提供。

模型消息的分块，可与其他模型消息分块拼接。

## 签名 {#signature}

```typescript
export class AIMessageChunk<
  TStructure extends MessageStructure = MessageStructure,
>
  extends BaseMessageChunk<TStructure, "ai">
  implements AIMessage<TStructure>, AIMessageChunkFields<TStructure>
```

## 基类 {#bases}

[`BaseMessageChunk<TStructure, "ai">`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk)

## 相关文档 {#related-docs}

- [消息](https://docs.langchain.com/oss/javascript/langchain/messages)
- [ChatOpenAI 集成](https://docs.langchain.com/oss/javascript/integrations/chat/openai)
- [ChatOpenRouter 集成](https://docs.langchain.com/oss/javascript/integrations/chat/openrouter)

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/constructor) {#member-constructor-0}

返回类型：`AIMessageChunk<TStructure>`。

传入消息分块的内容或字段对象。工具调用分块可在拼接后再解析。

## 属性 {#properties}

### `content` {#member-content-0}

类型：`TStructure["outputVersion"] extends "v1" ? $InferMessageContentBlocks<TStructure, "ai">[] : string | ContentBlock | Text[]`。

相关类型：[`ContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock)、[`Text`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Text)。

组成消息内容的内容块数组。具体形态可由消息结构和角色推断。

### `id` {#member-id-1}

类型：`string`。可选。

消息的唯一标识符。

### `invalid_tool_calls` {#member-invalid_tool_calls-2}

类型：`InvalidToolCall<string>[]`。可选。

相关类型：[`InvalidToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/tool/InvalidToolCall)。

模型输出中未能解析的工具调用。

### `lc_kwargs` {#member-lc_kwargs-3}

类型：`SerializedFields`。

### `lc_namespace` {#member-lc_namespace-4}

类型：`string[]`。

包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。

### `lc_serializable` {#member-lc_serializable-5}

类型：`boolean`。

### `name` {#member-name-6}

类型：`string`。可选。

消息参与者的可选名称。

该属性主要用于以下场景：

1. **区分多智能体系统中的参与者**。多个智能体协作时，可以用 `name` 标明消息由哪个智能体生成。
2. **向模型提供商传递参与者名称**。部分提供商（如使用 Chat Completions API 的 OpenAI）用此字段区分角色相同的参与者。例如，调用 OpenAI 的 Chat Completions API 时，`name` 会随消息一起发送给模型。

```typescript
// Setting name on an AIMessage to identify the agent
const message = new AIMessage({
  content: "I'll handle the calendar scheduling.",
  name: "calendar_agent"
});

// In a multi-agent system, this helps track message origins
const researcherMessage = new AIMessage({
  content: "Here are the findings...",
  name: "researcher"
});
const writerMessage = new AIMessage({
  content: "I've drafted the report.",
  name: "writer"
});
```

### `response_metadata` {#member-response_metadata-7}

类型：`NonNullable<BaseMessageFields<TStructure, TRole>["response_metadata"]>`。

相关类型：[`NonNullable`](https://www.typescriptlang.org/docs/handbook/utility-types.html#nonnullabletype)、[`BaseMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageFields)。

消息的响应元数据。

### `tool_call_chunks` {#member-tool_call_chunks-8}

类型：`ToolCallChunk<string>[]`。可选。

相关类型：[`ToolCallChunk`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolCallChunk)。

流式返回的工具调用分块；参数通常尚未完整。

### `tool_calls` {#member-tool_calls-9}

类型：`$InferToolCalls<TStructure>[]`。可选。

相关类型：[`InferToolCalls`](https://reference.langchain.com/javascript/langchain-react/InferToolCalls)。

模型请求执行的工具调用。

### `type` {#member-type-10}

类型：`"ai"`。

消息类型，也称消息角色。

### `usage_metadata` {#member-usage_metadata-11}

类型：`$InferMessageProperty<TStructure, "ai", "usage_metadata">`。可选。

模型报告的 token 使用量等统计信息。

### `_printableFields` {#member-_printableFields-12}

类型：`Record<string, unknown>`。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`unknown`](https://reference.langchain.com/javascript/langchain-community/document_loaders/fs/notion/NotionLoader/unknown)。

### `[toStringTag]` {#member-toStringTag-13}

类型：`any`。

### `contentBlocks` {#member-contentBlocks-14}

类型：`Standard[]`。

相关类型：[`Standard`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Standard)。

以标准内容块的形式读取消息内容。

### `lc_aliases` {#member-lc_aliases-15}

类型：`Record<string, string>`。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `lc_attributes` {#member-lc_attributes-16}

类型：`SerializedFields | undefined`。

### `lc_id` {#member-lc_id-17}

类型：`string[]`。

### `lc_secrets` {#member-lc_secrets-18}

类型：`Record<string, string> | undefined`。

### `lc_serializable_keys` {#member-lc_serializable_keys-19}

类型：`string[] | undefined`。

### `text` {#member-text-20}

类型：`string`。

拼接标准内容块中的文字，忽略其他类型的内容块。

### `additional_kwargs` {#member-additional_kwargs-21}

类型：`BaseMessage["additional_kwargs"]`。

**已弃用。**优先改用标准内容块或明确的消息字段。

记录提供商特有的额外字段。

## 方法 {#methods}

### [`_updateId`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/_updateId) {#member-_updateId-0}

返回类型：`void`。

更新消息的运行时 ID，同时更新序列化参数中的 ID。

### [`concat`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/concat) {#member-concat-1}

返回类型：`AIMessageChunk<TStructure>`。

将当前消息分块与同类分块拼接，返回合并后的分块。

### [`toDict`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/toDict) {#member-toDict-2}

返回类型：`StoredMessage`。

生成用于存储的消息对象，包含消息类型和消息数据。

### [`toFormattedString`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/toFormattedString) {#member-toFormattedString-3}

返回类型：`string`。

将消息呈现为指定格式的字符串。默认格式为 `"pretty"`。

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/toJSON) {#member-toJSON-4}

返回类型：`Serialized`。

返回 LangChain 使用的序列化表示。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/toJSONNotImplemented) {#member-toJSONNotImplemented-5}

返回类型：`SerializedNotImplemented`。

### [`[hasInstance]`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/hasInstance) {#member-hasInstance-6}

返回类型：`obj is AIMessageChunk<MessageStructure<MessageToolSet>>`。

实现 JavaScript 的 `instanceof` 判定，通过类型守卫识别对象。

### [`isInstance`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/isInstance) {#member-isInstance-7}

返回类型：`obj is BaseMessage<T, MessageType> & AIMessageChunk<T>`。

判断对象是否为 `AIMessageChunk` 的类型守卫。传入带泛型的 `BaseMessage` 时，保留其 `MessageStructure` 类型参数。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/lc_name) {#member-lc_name-8}

返回类型：`string`。

该可序列化类的名称。可以重写此方法来设置别名，或在代码压缩后保留序列化所用的模块名称。

通过静态方法实现，供加载代码使用。

### [`_getType`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/_getType) {#member-_getType-9}

返回类型：`MessageType`。

**已弃用。**请改用 `type` 属性或相应的类型守卫。

### [`getType`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk/getType) {#member-getType-10}

返回类型：`MessageType`。

**已弃用。**请改用 `type` 属性。

## 继承的成员 {#inherited-members}

### 继承自 [`BaseMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk) {#inherited-BaseMessageChunk}

**属性**

- <span id="inherited-BaseMessageChunk-additional_kwargs-0"></span>[`additional_kwargs`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/additional_kwargs)：`BaseMessage["additional_kwargs"]`
- <span id="inherited-BaseMessageChunk-content-1"></span>[`content`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/content)：`$InferMessageContent<TStructure, TRole>`。组成消息内容的内容块数组。具体形态可由消息结构和角色推断。
- <span id="inherited-BaseMessageChunk-id-2"></span>[`id`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/id)：`string`。消息的唯一标识符。
- <span id="inherited-BaseMessageChunk-lc_kwargs-3"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/lc_kwargs)：`SerializedFields`
- <span id="inherited-BaseMessageChunk-lc_namespace-4"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/lc_namespace)：`string[]`。包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。
- <span id="inherited-BaseMessageChunk-lc_serializable-5"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/lc_serializable)：`boolean`
- <span id="inherited-BaseMessageChunk-name-6"></span>[`name`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/name)：`string`。消息参与者的可选名称。
- <span id="inherited-BaseMessageChunk-response_metadata-7"></span>[`response_metadata`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/response_metadata)：`NonNullable<BaseMessageFields<TStructure, TRole>["response_metadata"]>`。消息的响应元数据。
- <span id="inherited-BaseMessageChunk-type-8"></span>[`type`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/type)：`TRole`。消息类型，也称消息角色。
- <span id="inherited-BaseMessageChunk-_printableFields-9"></span>[`_printableFields`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/_printableFields)：`Record<string, unknown>`
- <span id="inherited-BaseMessageChunk-contentBlocks-10"></span>[`contentBlocks`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/contentBlocks)：`Standard[]`
- <span id="inherited-BaseMessageChunk-lc_aliases-11"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/lc_aliases)：`Record<string, string>`
- <span id="inherited-BaseMessageChunk-lc_attributes-12"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/lc_attributes)：`SerializedFields | undefined`
- <span id="inherited-BaseMessageChunk-lc_id-13"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/lc_id)：`string[]`
- <span id="inherited-BaseMessageChunk-lc_secrets-14"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/lc_secrets)：`__type | undefined`
- <span id="inherited-BaseMessageChunk-lc_serializable_keys-15"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/lc_serializable_keys)：`string[] | undefined`
- <span id="inherited-BaseMessageChunk-text-16"></span>[`text`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/text)：`string`

**方法**

- <span id="inherited-BaseMessageChunk-_getType-0"></span>[`_getType`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/_getType) → `MessageType`
- <span id="inherited-BaseMessageChunk-_updateId-1"></span>[`_updateId`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/_updateId)
- <span id="inherited-BaseMessageChunk-concat-2"></span>[`concat`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/concat) → `BaseMessageChunk<TStructure, TRole>`
- <span id="inherited-BaseMessageChunk-getType-3"></span>[`getType`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/getType) → `MessageType`
- <span id="inherited-BaseMessageChunk-toDict-4"></span>[`toDict`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/toDict) → `StoredMessage`
- <span id="inherited-BaseMessageChunk-toFormattedString-5"></span>[`toFormattedString`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/toFormattedString) → `string`
- <span id="inherited-BaseMessageChunk-toJSON-6"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/toJSON) → `Serialized`
- <span id="inherited-BaseMessageChunk-toJSONNotImplemented-7"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/toJSONNotImplemented) → `SerializedNotImplemented`
- <span id="inherited-BaseMessageChunk-isInstance-8"></span>[`isInstance`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/isInstance) → `obj is BaseMessageChunk<MessageStructure<MessageToolSet>, MessageType>`
- <span id="inherited-BaseMessageChunk-lc_name-9"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/lc_name) → `string`。该可序列化类的名称。可以重写此方法来设置别名，或在代码压缩后保留序列化所用的模块名称。

### 继承自 [`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage) {#inherited-BaseMessage}

**属性**

- <span id="inherited-BaseMessage-additional_kwargs-0"></span>[`additional_kwargs`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/additional_kwargs)：`BaseMessage["additional_kwargs"]`
- <span id="inherited-BaseMessage-content-1"></span>[`content`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/content)：`$InferMessageContent<TStructure, TRole>`。组成消息内容的内容块数组。具体形态可由消息结构和角色推断。
- <span id="inherited-BaseMessage-id-2"></span>[`id`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/id)：`string`。消息的唯一标识符。
- <span id="inherited-BaseMessage-lc_kwargs-3"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/lc_kwargs)：`SerializedFields`
- <span id="inherited-BaseMessage-lc_namespace-4"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/lc_namespace)：`string[]`。包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。
- <span id="inherited-BaseMessage-lc_serializable-5"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/lc_serializable)：`boolean`
- <span id="inherited-BaseMessage-name-6"></span>[`name`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/name)：`string`。消息参与者的可选名称。
- <span id="inherited-BaseMessage-response_metadata-7"></span>[`response_metadata`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/response_metadata)：`NonNullable<BaseMessageFields<TStructure, TRole>["response_metadata"]>`。消息的响应元数据。
- <span id="inherited-BaseMessage-type-8"></span>[`type`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/type)：`TRole`。消息类型，也称消息角色。
- <span id="inherited-BaseMessage-_printableFields-9"></span>[`_printableFields`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/_printableFields)：`Record<string, unknown>`
- <span id="inherited-BaseMessage-contentBlocks-10"></span>[`contentBlocks`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/contentBlocks)：`Standard[]`
- <span id="inherited-BaseMessage-lc_aliases-11"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/lc_aliases)：`Record<string, string>`
- <span id="inherited-BaseMessage-lc_attributes-12"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/lc_attributes)：`SerializedFields | undefined`
- <span id="inherited-BaseMessage-lc_id-13"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/lc_id)：`string[]`
- <span id="inherited-BaseMessage-lc_secrets-14"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/lc_secrets)：`__type | undefined`
- <span id="inherited-BaseMessage-lc_serializable_keys-15"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/lc_serializable_keys)：`string[] | undefined`
- <span id="inherited-BaseMessage-text-16"></span>[`text`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/text)：`string`

**方法**

- <span id="inherited-BaseMessage-_getType-0"></span>[`_getType`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/_getType) → `MessageType`
- <span id="inherited-BaseMessage-_updateId-1"></span>[`_updateId`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/_updateId)
- <span id="inherited-BaseMessage-getType-2"></span>[`getType`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/getType) → `MessageType`
- <span id="inherited-BaseMessage-toDict-3"></span>[`toDict`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/toDict) → `StoredMessage`
- <span id="inherited-BaseMessage-toFormattedString-4"></span>[`toFormattedString`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/toFormattedString) → `string`
- <span id="inherited-BaseMessage-toJSON-5"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/toJSON) → `Serialized`
- <span id="inherited-BaseMessage-toJSONNotImplemented-6"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/toJSONNotImplemented) → `SerializedNotImplemented`
- <span id="inherited-BaseMessage-isInstance-7"></span>[`isInstance`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/isInstance) → `obj is BaseMessage<MessageStructure<MessageToolSet>, MessageType>`
- <span id="inherited-BaseMessage-lc_name-8"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/lc_name) → `string`。该可序列化类的名称。可以重写此方法来设置别名，或在代码压缩后保留序列化所用的模块名称。

### 继承自 [`Serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable) {#inherited-Serializable}

**属性**

- <span id="inherited-Serializable-lc_kwargs-0"></span>[`lc_kwargs`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_kwargs)：`SerializedFields`
- <span id="inherited-Serializable-lc_namespace-1"></span>[`lc_namespace`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_namespace)：`string[]`。包含该类的模块路径，例如 `["langchain", "llms"]`。通常应与导出该类的入口路径一致。
- <span id="inherited-Serializable-lc_serializable-2"></span>[`lc_serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable)：`boolean`
- <span id="inherited-Serializable-lc_aliases-3"></span>[`lc_aliases`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_aliases)：`__type | undefined`
- <span id="inherited-Serializable-lc_attributes-4"></span>[`lc_attributes`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_attributes)：`SerializedFields | undefined`
- <span id="inherited-Serializable-lc_id-5"></span>[`lc_id`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_id)：`string[]`
- <span id="inherited-Serializable-lc_secrets-6"></span>[`lc_secrets`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_secrets)：`__type | undefined`
- <span id="inherited-Serializable-lc_serializable_keys-7"></span>[`lc_serializable_keys`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_serializable_keys)：`string[] | undefined`

**方法**

- <span id="inherited-Serializable-toJSON-0"></span>[`toJSON`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSON) → `Serialized`
- <span id="inherited-Serializable-toJSONNotImplemented-1"></span>[`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/toJSONNotImplemented) → `SerializedNotImplemented`
- <span id="inherited-Serializable-lc_name-2"></span>[`lc_name`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable/lc_name) → `string`。该可序列化类的名称。可以重写此方法来设置别名，或在代码压缩后保留序列化所用的模块名称。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/ai.ts#L296)
