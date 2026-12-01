---
title: language_models/event
kind: module
source: https://reference.langchain.com/javascript/langchain-core/language_models/event
descriptionZh: "聊天模型流式响应的事件协议，描述消息、内容块、增量及用量报告。"
status: translated
qualifiedName: "@langchain/core/language_models/event"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/event.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

这套协议以内容块为中心。消息及内容块到达生命周期边界时，事件携带 LangChain 的 `ContentBlock` 类型；在传输中，明确区分各种增量，便于消费者逐步更新内容。

## 设计原则 {#design-principles}

1. **合并规则明确。** 文本、推理和数据增量都追加到各自的字段；通用块增量对活动内容块做浅合并。
2. **生命周期完整。** 可流式传输的实体有明确的开始和结束事件；消费者不必根据事件缺失推断边界。
3. **允许交错。** 不同内容块的事件可交错到达，例如并行工具调用。单个块内仍遵守开始、增量、结束的顺序。
4. **提供商事件透传。** 无法映射到标准类型的原生事件通过 `ProviderEvent` 转发。

## 生命周期约定 {#lifecycle-contract}

以下是官方事件顺序示意，其中同一个内容块的 `index` 保持不变：

```text
MessageStart
  -> ContentBlockStart(index=0, content=...)
  -> ContentBlockDelta(index=0, delta={ type: "text-delta", text: "Hello" })
  -> ContentBlockDelta(index=0, delta={ type: "text-delta", text: " world" })
  -> ContentBlockFinish(index=0, content=...)
  -> UsageUpdate(...)
-> MessageFinish(reason, usage?)
```

## 导入 {#signature}

```typescript
import { type ChatModelStreamEvent, type ContentBlockDelta } from "@langchain/core/language_models/event";
```

## 接口 {#interfaces}

### [`BlockDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/event/BlockDelta) {#member-BlockDelta-0}

通用内容块更新，把给出的字段浅合并到活动内容块。

### [`ContentBlockDeltaEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ContentBlockDeltaEvent) {#member-ContentBlockDeltaEvent-1}

内容块收到增量时发出。`delta` 指定更新方式：在文本、推理、多模态数据和工具参数字段后追加相应的增量，或者将字段浅合并到内容块。消费者可忽略未知类型；块完成事件会携带完整内容。单个工具调用块只使用一种参数增量形式：追加 `tool-call-delta` 片段，或用 `block-delta` 的快照替换当前参数。

### [`ContentBlockFinishEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ContentBlockFinishEvent) {#member-ContentBlockFinishEvent-2}

在一个内容块完成时发出。

### [`ContentBlockStartEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ContentBlockStartEvent) {#member-ContentBlockStartEvent-3}

在一个新内容块开始传输时发出。

### [`DataDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/event/DataDelta) {#member-DataDelta-4}

多模态数据的增量编码文本，追加到活动块的 `data` 字段。

### [`MessageFinishEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/MessageFinishEvent) {#member-MessageFinishEvent-5}

模型响应结束时发出一次。

### [`MessageStartEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/MessageStartEvent) {#member-MessageStartEvent-6}

模型响应开始时发出一次。

### [`ProviderEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ProviderEvent) {#member-ProviderEvent-7}

透传不能映射到标准类型的提供商原生事件。

### [`ReasoningDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ReasoningDelta) {#member-ReasoningDelta-8}

推理文本的增量，追加到活动块的 `reasoning` 字段。

### [`StreamErrorEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/StreamErrorEvent) {#member-StreamErrorEvent-9}

流遇到不可恢复的错误时发出。

### [`TextDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/event/TextDelta) {#member-TextDelta-10}

文本增量，追加到活动块的 `text` 字段。

### [`ToolCallDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ToolCallDelta) {#member-ToolCallDelta-11}

工具调用参数增量。向活动工具调用块的 `args` 字段追加文本，缺失字段视为空字符串。单个片段不必构成有效 JSON；开始事件提供调用 ID 和名称，结束事件携带解析结果。

### [`UsageUpdateEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/UsageUpdateEvent) {#member-UsageUpdateEvent-12}

提供商上报用量时发出。每个事件携带截至当前的累计快照，不能直接相加。

## 类型别名 {#type-aliases}

### [`ChatModelStreamEvent`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ChatModelStreamEvent) {#member-ChatModelStreamEvent-0}

所有聊天模型流式事件类型的联合。

### [`ContentBlockDelta`](https://reference.langchain.com/javascript/langchain-core/language_models/event/ContentBlockDelta) {#member-ContentBlockDelta-1}

所有内容块增量类型的联合。

### [`FinishReason`](https://reference.langchain.com/javascript/langchain-core/language_models/event/FinishReason) {#member-FinishReason-2}

模型结束响应的原因：自然完成（`"stop"`）、达到 token 上限（`"length"`）、请求调用工具（`"tool_use"`）或内容被过滤（`"content_filter"`）。
