---
title: BaseMessage
kind: class
source: https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage
descriptionZh: "所有对话消息类型的基类。提供 content、name、additional_kwargs 等属性，以及 toDict()、_getType() 等方法。"
status: translated
qualifiedName: "@langchain/core/messages/BaseMessage"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L215
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# BaseMessage

> `@langchain/core/messages` 类。自 v1.4 起提供。

所有对话消息类型的基类。提供 `content`、`name`、`additional_kwargs` 等属性，以及 `toDict()`、`_getType()` 等方法。

## 签名 {#signature}

```typescript
export abstract class BaseMessage<
  TStructure extends MessageStructure = MessageStructure,
  TRole extends MessageType = MessageType,
>
  extends Serializable
  implements Message<TStructure, TRole>
```

## 基类 {#bases}

[`Serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable)

## 相关文档 {#related-docs}

- [分支聊天](https://docs.langchain.com/oss/javascript/langchain/frontend/branching-chat)
- [概览](https://docs.langchain.com/oss/javascript/langchain/frontend/overview)
- [InMemoryStore 集成](https://docs.langchain.com/oss/javascript/integrations/stores/in_memory)

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/constructor) {#member-constructor-0}

返回类型：`BaseMessage<TStructure, TRole>`。

传入内容或消息字段对象。未显式提供 `content` 时，也可用 `contentBlocks` 提供标准内容块。

## 属性 {#properties}

### `additional_kwargs` {#member-additional_kwargs-0}

类型：`NonNullable<BaseMessageFields<TStructure, TRole>["additional_kwargs"]>`。

记录提供商特有的额外字段。

### `content` {#member-content-1}

类型：`$InferMessageContent<TStructure, TRole>`。

组成消息内容的内容块数组。具体形态可由消息结构和角色推断。

### `id` {#member-id-2}

类型：`string`。可选。

消息的唯一标识符。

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

### `type` {#member-type-8}

类型：`TRole`。

消息类型，也称消息角色。

### `_printableFields` {#member-_printableFields-9}

类型：`Record<string, unknown>`。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`unknown`](https://reference.langchain.com/javascript/langchain-community/document_loaders/fs/notion/NotionLoader/unknown)。

### `[toStringTag]` {#member-toStringTag-10}

类型：`any`。

### `contentBlocks` {#member-contentBlocks-11}

类型：`Standard[]`。

相关类型：[`Standard`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Standard)。

以标准内容块的形式读取消息内容。

### `lc_aliases` {#member-lc_aliases-12}

类型：`Record<string, string>`。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `lc_attributes` {#member-lc_attributes-13}

类型：`SerializedFields | undefined`。

### `lc_id` {#member-lc_id-14}

类型：`string[]`。

### `lc_secrets` {#member-lc_secrets-15}

类型：`Record<string, string> | undefined`。

### `lc_serializable_keys` {#member-lc_serializable_keys-16}

类型：`string[] | undefined`。

### `text` {#member-text-17}

类型：`string`。

拼接标准内容块中的文字，忽略其他类型的内容块。

## 方法 {#methods}

### [`_updateId`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/_updateId) {#member-_updateId-0}

返回类型：`void`。

更新消息的运行时 ID，同时更新序列化参数中的 ID。

### [`toDict`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/toDict) {#member-toDict-1}

返回类型：`StoredMessage`。

生成用于存储的消息对象，包含消息类型和消息数据。

### [`toFormattedString`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/toFormattedString) {#member-toFormattedString-2}

返回类型：`string`。

将消息呈现为指定格式的字符串。默认格式为 `"pretty"`。

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/toJSON) {#member-toJSON-3}

返回类型：`Serialized`。

返回 LangChain 使用的序列化表示。

### [`toJSONNotImplemented`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/toJSONNotImplemented) {#member-toJSONNotImplemented-4}

返回类型：`SerializedNotImplemented`。

### [`[hasInstance]`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/hasInstance) {#member-hasInstance-5}

返回类型：`obj is BaseMessage<MessageStructure<MessageToolSet>, MessageType>`。

实现 JavaScript 的 `instanceof` 判定，通过类型守卫识别对象。

### [`isInstance`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/isInstance) {#member-isInstance-6}

返回类型：`obj is BaseMessage<MessageStructure<MessageToolSet>, MessageType>`。

### [`lc_name`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/lc_name) {#member-lc_name-7}

返回类型：`string`。

该可序列化类的名称。可以重写此方法来设置别名，或在代码压缩后保留序列化所用的模块名称。

通过静态方法实现，供加载代码使用。

### [`_getType`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/_getType) {#member-_getType-8}

返回类型：`MessageType`。

**已弃用。**请改用 `type` 属性或相应的类型守卫。

### [`getType`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage/getType) {#member-getType-9}

返回类型：`MessageType`。

**已弃用。**请改用 `type` 属性。

## 继承的成员 {#inherited-members}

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

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L215)
