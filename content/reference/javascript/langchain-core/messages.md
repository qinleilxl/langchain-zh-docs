---
title: messages
kind: module
source: https://reference.langchain.com/javascript/langchain-core/messages
descriptionZh: "提供对话消息、流式消息分块、内容块、工具调用字段，以及筛选、合并和裁剪消息的工具。"
status: translated
qualifiedName: "@langchain/core/messages"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# messages

> `@langchain/core/messages` 模块。自 v1.4 起提供。

提供对话消息、流式消息分块、内容块、工具调用字段，以及筛选、合并和裁剪消息的工具。

聊天消息可按对话中承担的角色建模，例如用户消息（`HumanMessage`）、模型消息（`AIMessage`）、系统消息（`SystemMessage`）和工具结果（`ToolMessage`）。流式输出使用各类型的消息分块；使用 `concat()` 可把同类分块拼接成一条消息的内容。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/messages";
```

## 函数 {#functions}

### [`_isMessageFieldWithRole`](https://reference.langchain.com/javascript/langchain-core/messages/_isMessageFieldWithRole) {#member-_isMessageFieldWithRole-0}

判断值是否为含有角色字段的消息对象。

### [`_mergeDicts`](https://reference.langchain.com/javascript/langchain-core/messages/_mergeDicts) {#member-_mergeDicts-1}

合并两份字典中的字段。

### [`_mergeLists`](https://reference.langchain.com/javascript/langchain-core/messages/_mergeLists) {#member-_mergeLists-2}

合并消息内容列表。

### [`_mergeObj`](https://reference.langchain.com/javascript/langchain-core/messages/_mergeObj) {#member-_mergeObj-3}

依据值的类型合并对象或原始值。

### [`_mergeStatus`](https://reference.langchain.com/javascript/langchain-core/messages/_mergeStatus) {#member-_mergeStatus-4}

合并工具调用状态。

### [`addNotificationMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/addNotificationMetadata) {#member-addNotificationMetadata-5}

向用户消息写入通知元数据。

### [`coerceMessageLikeToMessage`](https://reference.langchain.com/javascript/langchain-core/messages/coerceMessageLikeToMessage) {#member-coerceMessageLikeToMessage-6}

将支持的消息表示形式转换为消息实例。

### [`collapseToolCallChunks`](https://reference.langchain.com/javascript/langchain-core/messages/collapseToolCallChunks) {#member-collapseToolCallChunks-7}

把流式工具调用分块汇总为可解析的工具调用。

### [`convertToChunk`](https://reference.langchain.com/javascript/langchain-core/messages/convertToChunk) {#member-convertToChunk-8}

将支持的完整消息转换成相同角色的消息分块。

### [`defaultTextSplitter`](https://reference.langchain.com/javascript/langchain-core/messages/defaultTextSplitter) {#member-defaultTextSplitter-9}

将文本拆成供裁剪使用的片段。

### [`filterMessages`](https://reference.langchain.com/javascript/langchain-core/messages/filterMessages) {#member-filterMessages-10}

按消息名称、类型或 ID 筛选消息。

### [`getBufferString`](https://reference.langchain.com/javascript/langchain-core/messages/getBufferString) {#member-getBufferString-11}

按角色和内容将消息历史转换为紧凑的字符串。

```text
Human: What's the weather?
AI: Let me check...[tool_calls]
Tool: 72°F and sunny
```

### [`getNotificationMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/getNotificationMetadata) {#member-getNotificationMetadata-12}

读取消息中附带的通知元数据。

### [`iife`](https://reference.langchain.com/javascript/langchain-core/messages/iife) {#member-iife-13}

立即调用传入的函数并返回结果。

### [`isFunctionMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isFunctionMessage) {#member-isFunctionMessage-14}

判断传入的值是否为函数消息。

### [`isFunctionMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isFunctionMessageChunk) {#member-isFunctionMessageChunk-15}

判断传入的值是否为函数消息分块。

### [`isMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isMessage) {#member-isMessage-16}

判断未知值是否满足消息接口。

### [`isOpenAIToolCallArray`](https://reference.langchain.com/javascript/langchain-core/messages/isOpenAIToolCallArray) {#member-isOpenAIToolCallArray-17}

判断值是否为 OpenAI 格式的工具调用数组。

### [`mapChatMessagesToStoredMessages`](https://reference.langchain.com/javascript/langchain-core/messages/mapChatMessagesToStoredMessages) {#member-mapChatMessagesToStoredMessages-18}

将聊天消息转换为可存储的消息对象。

### [`mapStoredMessagesToChatMessages`](https://reference.langchain.com/javascript/langchain-core/messages/mapStoredMessagesToChatMessages) {#member-mapStoredMessagesToChatMessages-19}

从一组存储对象还原聊天消息。

### [`mapStoredMessageToChatMessage`](https://reference.langchain.com/javascript/langchain-core/messages/mapStoredMessageToChatMessage) {#member-mapStoredMessageToChatMessage-20}

从一个存储对象还原聊天消息。

### [`mergeContent`](https://reference.langchain.com/javascript/langchain-core/messages/mergeContent) {#member-mergeContent-21}

合并两份消息内容，可处理字符串和内容块数组。

### [`mergeMessageRuns`](https://reference.langchain.com/javascript/langchain-core/messages/mergeMessageRuns) {#member-mergeMessageRuns-22}

合并相邻同类消息。工具消息不合并。

### [`mergeResponseMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/mergeResponseMetadata) {#member-mergeResponseMetadata-23}

合并响应元数据。

### [`mergeUsageMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/mergeUsageMetadata) {#member-mergeUsageMetadata-24}

合并模型报告的 token 使用量。

### [`trimMessages`](https://reference.langchain.com/javascript/langchain-core/messages/trimMessages) {#member-trimMessages-25}

根据 token 预算从一组消息中裁剪内容。

### [`defaultToolCallParser`](https://reference.langchain.com/javascript/langchain-core/messages/defaultToolCallParser) {#member-defaultToolCallParser-26}

把原始工具调用分成解析成功与无效两组。

### [`isDirectToolOutput`](https://reference.langchain.com/javascript/langchain-core/messages/isDirectToolOutput) {#member-isDirectToolOutput-27}

判断工具是否返回可直接用作消息的结果。

### [`convertToOpenAIImageBlock`](https://reference.langchain.com/javascript/langchain-core/messages/convertToOpenAIImageBlock) {#member-convertToOpenAIImageBlock-28}

**已弃用。**

转换为 OpenAI 所用的图片内容块。

### [`convertToProviderContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/convertToProviderContentBlock) {#member-convertToProviderContentBlock-29}

**已弃用。**

通过转换器将数据内容块转换为模型提供商所用的结构。

### [`isAIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isAIMessage) {#member-isAIMessage-30}

**已弃用。**

判断传入的值是否为模型消息。

### [`isAIMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isAIMessageChunk) {#member-isAIMessageChunk-31}

**已弃用。**

判断传入的值是否为模型消息分块。

### [`isBase64ContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/isBase64ContentBlock) {#member-isBase64ContentBlock-32}

**已弃用。**

判断传入的值是否为Base64 内容块。

### [`isBaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isBaseMessage) {#member-isBaseMessage-33}

**已弃用。**

判断传入的值是否为基础消息。

### [`isBaseMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isBaseMessageChunk) {#member-isBaseMessageChunk-34}

**已弃用。**

判断传入的值是否为基础消息分块。

### [`isChatMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isChatMessage) {#member-isChatMessage-35}

**已弃用。**

判断传入的值是否为通用聊天消息。

### [`isChatMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isChatMessageChunk) {#member-isChatMessageChunk-36}

**已弃用。**

判断传入的值是否为通用聊天消息分块。

### [`isDataContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/isDataContentBlock) {#member-isDataContentBlock-37}

**已弃用。**

判断传入的值是否为数据内容块。

### [`isHumanMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isHumanMessage) {#member-isHumanMessage-38}

**已弃用。**

判断传入的值是否为用户消息。

### [`isHumanMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isHumanMessageChunk) {#member-isHumanMessageChunk-39}

**已弃用。**

判断传入的值是否为用户消息分块。

### [`isIDContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/isIDContentBlock) {#member-isIDContentBlock-40}

**已弃用。**

判断传入的值是否为使用文件 ID 的内容块。

### [`isPlainTextContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/isPlainTextContentBlock) {#member-isPlainTextContentBlock-41}

**已弃用。**

判断传入的值是否为纯文本内容块。

### [`isSystemMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isSystemMessage) {#member-isSystemMessage-42}

**已弃用。**

判断传入的值是否为系统消息。

### [`isSystemMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isSystemMessageChunk) {#member-isSystemMessageChunk-43}

**已弃用。**

判断传入的值是否为系统消息分块。

### [`isURLContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/isURLContentBlock) {#member-isURLContentBlock-44}

**已弃用。**

判断传入的值是否为使用 URL 的内容块。

### [`parseBase64DataUrl`](https://reference.langchain.com/javascript/langchain-core/messages/parseBase64DataUrl) {#member-parseBase64DataUrl-45}

**已弃用。**

解析包含 Base64 数据的 URL。

### [`parseMimeType`](https://reference.langchain.com/javascript/langchain-core/messages/parseMimeType) {#member-parseMimeType-46}

**已弃用。**

解析 MIME 类型、子类型和参数。

### [`isToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/isToolMessage) {#member-isToolMessage-47}

**已弃用。**

判断传入的值是否为工具消息。

### [`isToolMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/isToolMessageChunk) {#member-isToolMessageChunk-48}

**已弃用。**

判断传入的值是否为工具消息分块。

## 类 {#classes}

### [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage) {#member-AIMessage-0}

模型生成的回复及工具调用。

### [`AIMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunk) {#member-AIMessageChunk-1}

模型消息的分块，可与其他模型消息分块拼接。

### [`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage) {#member-BaseMessage-2}

所有对话消息类型的基类。提供 `content`、`name`、`additional_kwargs` 等属性，以及 `toDict()`、`_getType()` 等方法。

### [`BaseMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk) {#member-BaseMessageChunk-3}

可与其他消息分块拼接的消息分块基类。TypeScript 中通过 `concat()` 拼接分块，具体类型负责合并消息内容及附加字段。

### [`ChatMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ChatMessage) {#member-ChatMessage-4}

表示对话中一条带有自定义角色名称的聊天消息。

### [`ChatMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ChatMessageChunk) {#member-ChatMessageChunk-5}

聊天消息的分块，可与其他聊天消息分块拼接。

### [`FunctionMessage`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessage) {#member-FunctionMessage-6}

表示对话中的函数消息。

### [`FunctionMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageChunk) {#member-FunctionMessageChunk-7}

函数消息的分块，可与其他函数消息分块拼接。

### [`HumanMessage`](https://reference.langchain.com/javascript/langchain-core/messages/HumanMessage) {#member-HumanMessage-8}

表示对话中由人类用户发送的消息。

### [`HumanMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/HumanMessageChunk) {#member-HumanMessageChunk-9}

用户消息的分块，可与其他用户消息分块拼接。

### [`RemoveMessage`](https://reference.langchain.com/javascript/langchain-core/messages/RemoveMessage) {#member-RemoveMessage-10}

用于删除其他消息的消息。

### [`SystemMessage`](https://reference.langchain.com/javascript/langchain-core/messages/SystemMessage) {#member-SystemMessage-11}

表示对话中的系统消息。

### [`SystemMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/SystemMessageChunk) {#member-SystemMessageChunk-12}

系统消息的分块，可与其他系统消息分块拼接。

### [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage) {#member-ToolMessage-13}

表示对话中一条承载工具调用结果的消息。

### [`ToolMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessageChunk) {#member-ToolMessageChunk-14}

工具消息的分块，可与其他工具消息分块拼接。

## 接口 {#interfaces}

### [`AIMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageFields) {#member-AIMessageFields-0}

### [`ChatMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/ChatMessageFields) {#member-ChatMessageFields-1}

### [`ContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock) {#member-ContentBlock-2}

标准内容块、工具调用和多模态内容的数据类型。

### [`FilterMessagesFields`](https://reference.langchain.com/javascript/langchain-core/messages/FilterMessagesFields) {#member-FilterMessagesFields-3}

### [`FunctionCall`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionCall) {#member-FunctionCall-4}

### [`FunctionMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionMessageFields) {#member-FunctionMessageFields-5}

### [`HumanMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/HumanMessageFields) {#member-HumanMessageFields-6}

### [`MergeDictsOptions`](https://reference.langchain.com/javascript/langchain-core/messages/MergeDictsOptions) {#member-MergeDictsOptions-7}

### [`Message`](https://reference.langchain.com/javascript/langchain-core/messages/Message) {#member-Message-8}

### [`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure) {#member-MessageStructure-9}

### [`MessageToolDefinition`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolDefinition) {#member-MessageToolDefinition-10}

### [`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet) {#member-MessageToolSet-11}

### [`NotificationMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/NotificationMetadata) {#member-NotificationMetadata-12}

### [`RemoveMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/RemoveMessageFields) {#member-RemoveMessageFields-13}

### [`StandardMessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/StandardMessageStructure) {#member-StandardMessageStructure-14}

### [`StoredGeneration`](https://reference.langchain.com/javascript/langchain-core/messages/StoredGeneration) {#member-StoredGeneration-15}

### [`StoredMessage`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessage) {#member-StoredMessage-16}

### [`StoredMessageData`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessageData) {#member-StoredMessageData-17}

### [`StoredMessageV1`](https://reference.langchain.com/javascript/langchain-core/messages/StoredMessageV1) {#member-StoredMessageV1-18}

### [`SystemMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/SystemMessageFields) {#member-SystemMessageFields-19}

### [`TrimMessagesFields`](https://reference.langchain.com/javascript/langchain-core/messages/TrimMessagesFields) {#member-TrimMessagesFields-20}

### [`DirectToolOutput`](https://reference.langchain.com/javascript/langchain-core/messages/DirectToolOutput) {#member-DirectToolOutput-21}

### [`InvalidToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/InvalidToolCall) {#member-InvalidToolCall-22}

### [`ToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/ToolCall) {#member-ToolCall-23}

### [`ToolCallChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ToolCallChunk) {#member-ToolCallChunk-24}

### [`ToolMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessageFields) {#member-ToolMessageFields-25}

### [`StandardContentBlockConverter`](https://reference.langchain.com/javascript/langchain-core/messages/StandardContentBlockConverter) {#member-StandardContentBlockConverter-26}

**已弃用。**

## 类型别名 {#type-aliases}

### [`$Expand`](https://reference.langchain.com/javascript/langchain-core/messages/$Expand) {#member-Expand-0}

类型：`T extends U ? { [K in keyof U]: U[K] } : never`。

### [`$InferMessageContent`](https://reference.langchain.com/javascript/langchain-core/messages/$InferMessageContent) {#member-InferMessageContent-1}

类型：`TRole extends "tool" ? $InferToolOutputs<TStructure> extends TOutput ? [TOutput] extends [never] ? string | ContentBlock | Text[] : [unknown] extends [TOutput] ? string | ContentBlock | Text[] : TOutput | string | ContentBlock | Text[] : string | ContentBlock | Text[] : TStructure["outputVersion"] extends "v1" ? $InferMessageContentBlocks<TStructure, TRole>[] : string | ContentBlock | Text[]`。

### [`$InferMessageContentBlocks`](https://reference.langchain.com/javascript/langchain-core/messages/$InferMessageContentBlocks) {#member-InferMessageContentBlocks-2}

类型：`$NormalizedMessageStructure<TStructure> extends S ? S extends MessageStructure ? S["content"] extends C ? C extends Record<PropertyKey, ContentBlock> ? TRole extends keyof C ? [$MessageToolCallBlock<TStructure>] extends [never] ? C[TRole] : $MergeDiscriminatedUnion<NonNullable<C[TRole]>, $MessageToolCallBlock<TStructure>, "type"> : never : never : never : never : never`。

### [`$InferMessageProperties`](https://reference.langchain.com/javascript/langchain-core/messages/$InferMessageProperties) {#member-InferMessageProperties-3}

类型：`$NormalizedMessageStructure<TStructure> extends S ? S extends MessageStructure ? S["properties"] extends P | undefined ? P extends Record<PropertyKey, unknown> ? TRole extends keyof P ? Omit<P[TRole], "content" | "type"> : Record<string, unknown> : Record<string, unknown> : Record<string, unknown> : never : never`。

### [`$InferMessageProperty`](https://reference.langchain.com/javascript/langchain-core/messages/$InferMessageProperty) {#member-InferMessageProperty-4}

类型：`K extends keyof $InferMessageProperties<TStructure, TRole> ? $InferMessageProperties<TStructure, TRole>[K] : never`。

### [`$InferResponseMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/$InferResponseMetadata) {#member-InferResponseMetadata-5}

类型：`$InferMessageProperty<TStructure, TRole, "response_metadata"> extends P ? [P] extends [never] ? Record<string, unknown> : P : never`。

### [`$InferToolCalls`](https://reference.langchain.com/javascript/langchain-core/messages/$InferToolCalls) {#member-InferToolCalls-6}

类型：`NonNullable<TStructure["tools"]> extends MessageToolSet ? NonNullable<TStructure["tools"]> extends TTools ? { [K in keyof TTools]: K extends string ? TTools[K] extends MessageToolDefinition ? __type : never : never }[keyof TTools] : never : __type`。

### [`$InferToolOutputs`](https://reference.langchain.com/javascript/langchain-core/messages/$InferToolOutputs) {#member-InferToolOutputs-7}

类型：`NonNullable<TStructure["tools"]> extends MessageToolSet ? NonNullable<TStructure["tools"]> extends TTools ? { [K in keyof TTools]: TTools[K] extends MessageToolDefinition ? TTools[K]["output"] : never }[keyof TTools] : unknown : unknown`。

### [`$MergeContentDefinition`](https://reference.langchain.com/javascript/langchain-core/messages/$MergeContentDefinition) {#member-MergeContentDefinition-8}

类型：`{ [K in keyof T | keyof U]: K extends keyof T ? K extends keyof U ? $MergeDiscriminatedUnion<Extract<T[K], ContentBlock>, Extract<U[K], ContentBlock>, "type"> : Extract<T[K], ContentBlock> : K extends keyof U ? Extract<U[K], ContentBlock> : never }`。

### [`$MergeDiscriminatedUnion`](https://reference.langchain.com/javascript/langchain-core/messages/$MergeDiscriminatedUnion) {#member-MergeDiscriminatedUnion-9}

类型：`{ [T in A[Key] | B[Key]]: [Extract<B, Record<Key, T>>] extends [never] ? Extract<A, Record<Key, T>> : [Extract<A, Record<Key, T>>] extends [never] ? Extract<B, Record<Key, T>> : $MergeObjects<Extract<A, Record<Key, T>>, Extract<B, Record<Key, T>>> }[A[Key] | B[Key]]`。

### [`$MergeMessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/$MergeMessageStructure) {#member-MergeMessageStructure-10}

### [`$MergeObjects`](https://reference.langchain.com/javascript/langchain-core/messages/$MergeObjects) {#member-MergeObjects-11}

类型：`$OnlyIndexSignatures<U> extends true ? U : $OnlyIndexSignatures<T> extends true ? U : { [K in keyof T | keyof U]: K extends keyof T ? K extends keyof U ? T[K] extends Record<string, unknown> ? U[K] extends Record<string, unknown> ? $MergeObjects<T[K], U[K]> : U[K] : U[K] : T[K] : K extends keyof U ? U[K] : never }`。

### [`$MergeOutputVersion`](https://reference.langchain.com/javascript/langchain-core/messages/$MergeOutputVersion) {#member-MergeOutputVersion-12}

类型：`$NormalizeMessageOutputVersion<T> extends TV ? $NormalizeMessageOutputVersion<U> extends UV ? [TV, UV] extends [undefined, undefined] ? "v0" : [TV] extends [undefined] ? Exclude<UV, undefined> : [UV] extends [undefined] ? Exclude<TV, undefined> : UV : never : never`。

### [`$MessageToolCallBlock`](https://reference.langchain.com/javascript/langchain-core/messages/$MessageToolCallBlock) {#member-MessageToolCallBlock-13}

类型：`TStructure["tools"] extends MessageToolSet ? { [K in keyof TStructure["tools"]]: K extends string ? TStructure["tools"][K] extends MessageToolDefinition ? ToolCall<K, TStructure["tools"][K]["input"]> : never : never }[keyof TStructure["tools"]] : never`。

### [`$NormalizedMessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/$NormalizedMessageStructure) {#member-NormalizedMessageStructure-14}

类型：`T extends StandardMessageStructure ? T : $MergeMessageStructure<StandardMessageStructure, T>`。

### [`AIMessageChunkFields`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageChunkFields) {#member-AIMessageChunkFields-15}

类型：`AIMessageFields<TStructure> & __type`。

### [`BaseMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageFields) {#member-BaseMessageFields-16}

类型：`Pick<Message, "id" | "name"> & __type`。

### [`BaseMessageLike`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageLike) {#member-BaseMessageLike-17}

类型：`BaseMessage | MessageFieldWithRole | [MessageType, MessageContent] | string | __type | __type & BaseMessageFields & Record<string, unknown> | SerializedConstructor`。

### [`Constructor`](https://reference.langchain.com/javascript/langchain-core/messages/Constructor) {#member-Constructor-18}

类型：`(args: unknown[])`。

### [`Data`](https://reference.langchain.com/javascript/langchain-core/messages/Data) {#member-Data-19}

旧版多模态数据内容块相关类型。

### [`InputTokenDetails`](https://reference.langchain.com/javascript/langchain-core/messages/InputTokenDetails) {#member-InputTokenDetails-20}

类型：`ModalitiesTokenDetails & __type`。

### [`MessageChunkUnion`](https://reference.langchain.com/javascript/langchain-core/messages/MessageChunkUnion) {#member-MessageChunkUnion-21}

类型：`typeof HumanMessageChunk | typeof AIMessageChunk | typeof SystemMessageChunk | typeof FunctionMessageChunk | typeof ToolMessageChunk | typeof ChatMessageChunk | typeof RemoveMessage`。

### [`MessageContent`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContent) {#member-MessageContent-22}

类型：`string | ContentBlock[]`。

### [`MessageFieldWithRole`](https://reference.langchain.com/javascript/langchain-core/messages/MessageFieldWithRole) {#member-MessageFieldWithRole-23}

类型：`__type & Record<string, unknown>`。

### [`MessageOutputVersion`](https://reference.langchain.com/javascript/langchain-core/messages/MessageOutputVersion) {#member-MessageOutputVersion-24}

类型：`"v0" | "v1"`。

### [`MessageType`](https://reference.langchain.com/javascript/langchain-core/messages/MessageType) {#member-MessageType-25}

类型：`"ai" | "human" | "tool" | "system" | string & NonNullable<unknown>`。

### [`MessageTypeOrClass`](https://reference.langchain.com/javascript/langchain-core/messages/MessageTypeOrClass) {#member-MessageTypeOrClass-26}

类型：`MessageType | MessageUnion | MessageChunkUnion`。

### [`MessageUnion`](https://reference.langchain.com/javascript/langchain-core/messages/MessageUnion) {#member-MessageUnion-27}

类型：`typeof HumanMessage | typeof AIMessage | typeof SystemMessage | typeof ChatMessage | typeof FunctionMessage | typeof ToolMessage | typeof RemoveMessage`。

### [`ModalitiesTokenDetails`](https://reference.langchain.com/javascript/langchain-core/messages/ModalitiesTokenDetails) {#member-ModalitiesTokenDetails-28}

### [`OutputTokenDetails`](https://reference.langchain.com/javascript/langchain-core/messages/OutputTokenDetails) {#member-OutputTokenDetails-29}

类型：`ModalitiesTokenDetails & __type`。

### [`PartialContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/PartialContentBlock) {#member-PartialContentBlock-30}

类型：`__type & DeepPartial<Exclude<T, "type">>`。

### [`RawInputToolCallChunk`](https://reference.langchain.com/javascript/langchain-core/messages/RawInputToolCallChunk) {#member-RawInputToolCallChunk-31}

类型：`ToolCallChunk & __type`。

### [`ResponseMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/ResponseMetadata) {#member-ResponseMetadata-32}

### [`UsageMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/UsageMetadata) {#member-UsageMetadata-33}

描述模型报告的 token 使用量。

### [`ImageDetail`](https://reference.langchain.com/javascript/langchain-core/messages/ImageDetail) {#member-ImageDetail-34}

**已弃用。**

类型：`"auto" | "low" | "high"`。

### [`MessageContentComplex`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContentComplex) {#member-MessageContentComplex-35}

**已弃用。**

类型：`MessageContentText | MessageContentImageUrl | Record<string, any> & __type | Record<string, any> & __type`。

### [`MessageContentImageUrl`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContentImageUrl) {#member-MessageContentImageUrl-36}

**已弃用。**

### [`MessageContentText`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContentText) {#member-MessageContentText-37}

**已弃用。**

### [`OpenAIToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/OpenAIToolCall) {#member-OpenAIToolCall-38}

**已弃用。**

### [`ProviderFormatTypes`](https://reference.langchain.com/javascript/langchain-core/messages/ProviderFormatTypes) {#member-ProviderFormatTypes-39}

**已弃用。**

## 变量 {#variables}

### `DEFAULT_MERGE_IGNORE_KEYS` {#member-DEFAULT_MERGE_IGNORE_KEYS-0}

拼接消息分块时应直接保留的默认键。标识符和时间戳等字段不应相加或拼接。

### `KNOWN_BLOCK_TYPES` {#member-KNOWN_BLOCK_TYPES-1}

已知内容块类型的字符串列表。

## 命名空间 {#namespaces}

### [`ContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock) {#member-ContentBlock-0}

标准内容块、工具调用和多模态内容的数据类型。

### [`Data`](https://reference.langchain.com/javascript/langchain-core/messages/Data) {#member-Data-1}

旧版多模态数据内容块相关类型。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/index.ts#L1)
