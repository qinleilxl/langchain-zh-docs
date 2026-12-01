---
title: prompt_values
kind: module
source: https://reference.langchain.com/javascript/langchain-core/prompt_values
descriptionZh: "连接提示词模板与语言模型的提示值，支持字符串、聊天消息和图像。"
status: translated
qualifiedName: "@langchain/core/prompt_values"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/prompt_values.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

提示词模板格式化后可返回提示值。文本模型可通过 `toString()` 取得文本，聊天模型可通过 `toChatMessages()` 取得消息数组。字符串提示值转成聊天输入时会包装成一条 `HumanMessage`。

## 导入 {#signature}

```typescript
import { ChatPromptValue, StringPromptValue } from "@langchain/core/prompt_values";
```

## 类 {#classes}

### [`BasePromptValue`](https://reference.langchain.com/javascript/langchain-core/prompt_values/BasePromptValue) {#member-BasePromptValue-0}

所有提示值的抽象基类，定义 `toString(): string` 和 `toChatMessages(): BaseMessage[]`。

### [`ChatPromptValue`](https://reference.langchain.com/javascript/langchain-core/prompt_values/ChatPromptValue) {#member-ChatPromptValue-1}

保存一组 `BaseMessage` 的聊天提示值，可返回原消息列表或以文本形式呈现。

### [`ImagePromptValue`](https://reference.langchain.com/javascript/langchain-core/prompt_values/ImagePromptValue) {#member-ImagePromptValue-2}

封装图像地址及相关信息的提示值。

### [`StringPromptValue`](https://reference.langchain.com/javascript/langchain-core/prompt_values/StringPromptValue) {#member-StringPromptValue-3}

保存文本并提供文本与聊天消息两种表示。

## 接口 {#interfaces}

### [`BasePromptValueInterface`](https://reference.langchain.com/javascript/langchain-core/prompt_values/BasePromptValueInterface) {#member-BasePromptValueInterface-0}

规定所有提示值都能转成字符串和聊天消息。

### [`ChatPromptValueFields`](https://reference.langchain.com/javascript/langchain-core/prompt_values/ChatPromptValueFields) {#member-ChatPromptValueFields-1}

创建聊天提示值所需的聊天消息数组。

### [`ChatPromptValueInterface`](https://reference.langchain.com/javascript/langchain-core/prompt_values/ChatPromptValueInterface) {#member-ChatPromptValueInterface-2}

在基本提示值接口上提供聊天消息字段。

### [`ImagePromptValueFields`](https://reference.langchain.com/javascript/langchain-core/prompt_values/ImagePromptValueFields) {#member-ImagePromptValueFields-3}

创建图像提示值所需的图像地址信息。

### [`StringPromptValueInterface`](https://reference.langchain.com/javascript/langchain-core/prompt_values/StringPromptValueInterface) {#member-StringPromptValueInterface-4}

在基本提示值接口上提供字符串值。

## 类型别名 {#type-aliases}

### [`ImageContent`](https://reference.langchain.com/javascript/langchain-core/prompt_values/ImageContent) {#member-ImageContent-0}

图像输入的数据结构，包含 URL 或 Base64 图像数据，以及可选的细节级别。
