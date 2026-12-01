---
title: ModelProfile
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/language_models/profile/ModelProfile
descriptionZh: "表示语言模型的能力与限制。"
status: translated
qualifiedName: "@langchain/core/language_models/profile/ModelProfile"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/profile.ts#L8
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ModelProfile

> `@langchain/core/language_models/profile` 中的接口。自 v1.4 起提供。

表示语言模型的能力与限制。

此接口定义了模型可能具有的各种功能及限制，包括输入和输出的限制、多模态支持，以及工具调用和结构化输出等高级功能。

## 签名 {#signature}

```typescript
interface ModelProfile
```

## 属性 {#properties}

### `audioInputs` {#member-audioInputs-0}

类型：`boolean`。可选。

模型是否支持音频输入。

为 `true` 时，模型能够处理输入的音频数据，从而支持语音识别、音频分析或涉及声音的多模态交互。

### `audioOutputs` {#member-audioOutputs-1}

类型：`boolean`。可选。

模型是否能够生成音频输出。

为 `true` 时，模型可以在响应中输出音频数据，从而支持文本转语音、音频生成或声音合成。

### `fileMimeTypes` {#member-fileMimeTypes-2}

类型：`readonly string[]`。可选。

模型接受作为通用文件输入的 MIME 类型。

此项涵盖没有专用标志（如 `pdfInputs`）的文件类型，例如办公文档、源代码或纯文本。值为 `undefined` 时，表示尚不清楚该模型是否支持通用文件输入。

官方页面中的链接：[`readonly`](https://reference.langchain.com/javascript/langchain-node-vfs/node-vfs-polyfill/MemoryProvider/readonly)。

```typescript
const profile: ModelProfile = {
  fileMimeTypes: ["text/plain", "text/csv", "application/json"]
};
```

### `imageInputs` {#member-imageInputs-3}

类型：`boolean`。可选。

模型是否支持图像输入。

为 `true` 时，模型可在输入中处理图像，从而支持将视觉内容与文本一起分析的多模态交互。

### `imageOutputs` {#member-imageOutputs-4}

类型：`boolean`。可选。

模型是否能够生成图像输出。

为 `true` 时，模型可以在响应中输出图像，从而支持图像生成、编辑或视觉内容创作。

### `imageToolMessage` {#member-imageToolMessage-5}

类型：`boolean`。可选。

模型是否支持工具消息中的图像内容。

为 `true` 时，工具响应可以包含供模型处理和推理的图像。这适用于工具返回视觉数据、且模型需要理解该数据的工作流。

### `imageUrlInputs` {#member-imageUrlInputs-6}

类型：`boolean`。可选。

模型是否支持以图像 URL 作为输入。

为 `true` 时，模型可接受指向图像的 URL，无须把图像数据直接嵌入请求。对于大图像或已托管的图像，这种方式可能更高效。

### `maxInputTokens` {#member-maxInputTokens-7}

类型：`number`。可选。

输入上下文窗口所能容纳的最大 token 数。

这是模型输入的 token 总预算，包括提示词、系统消息、对话历史及其他上下文。

```typescript
const profile: ModelProfile = {
  maxInputTokens: 128000 // Model supports up to 128k tokens
};
```

### `maxOutputTokens` {#member-maxOutputTokens-8}

类型：`number`。可选。

模型可在输出中生成的最大 token 数。

这是模型响应长度的上限。实际输出可能因完成条件（例如自然结束点或停止序列）而更短。

```typescript
const profile: ModelProfile = {
  maxOutputTokens: 4096 // Model can generate up to 4k tokens
};
```

### `midConversationSystemMessages` {#member-midConversationSystemMessages-9}

类型：`boolean`。可选。

首轮之后的系统消息是否会在其原有位置发送。

为 `true` 时，指令从消息所在位置开始生效，且该位置之前的提示词前缀保持不变。未设置或为 `false` 时，聊天模型可能会把它移到开头的系统提示词中，或者提供商可能拒绝这条消息。

### `midConversationTools` {#member-midConversationTools-10}

类型：`boolean`。可选。

是否可以在对话中途添加工具。

工具通过消息加入，而不是通过请求的工具列表加入，因此该位置之前的提示词前缀保持不变。支持此项也意味着支持 `midConversationSystemMessages`。

消息格式由提供商决定。将此项设为真的提供商都会接受完整的工具定义；其中有些还接受对请求中已有工具的引用，或支持移除工具。

### `pdfInputs` {#member-pdfInputs-11}

类型：`boolean`。可选。

模型是否支持输入 PDF 文档。

为 `true` 时，模型可处理作为输入的 PDF 文件，以分析文档内容、提取信息或回答有关 PDF 文档的问题。

### `pdfToolMessage` {#member-pdfToolMessage-12}

类型：`boolean`。可选。

模型是否支持工具消息中的 PDF 内容。

为 `true` 时，工具响应可以包含供模型处理和推理的 PDF 文档。这适用于工具返回模型需要理解的文档数据的工作流。

### `reasoningOutput` {#member-reasoningOutput-13}

类型：`boolean`。可选。

模型是否支持输出推理内容或思维链。

为 `true` 时，模型可以在输出中给出明确的推理步骤或思维链说明。这有助于理解模型的决策过程，并提高复杂推理任务的透明度。

### `structuredOutput` {#member-structuredOutput-14}

类型：`boolean`。可选。

模型是否支持生成结构化输出。

为 `true` 时，模型能够生成符合指定模式或结构的响应（例如具有指定格式的 JSON）。这有助于确保程序能够可靠地解析和处理模型的输出。

```typescript
// Model can be instructed to return JSON matching a schema
const profile: ModelProfile = {
  structuredOutput: true
};
```

### `toolCalling` {#member-toolCalling-15}

类型：`boolean`。可选。

模型是否支持工具调用（函数调用）。

为 `true` 时，模型可在推理过程中调用外部工具或函数。模型可以决定调用哪些工具、使用哪些参数，并可以将工具结果纳入最终响应。

### `toolChoice` {#member-toolChoice-16}

类型：`boolean`。可选。

模型是否支持控制工具选择。

为 `true` 时，调用者可指定模型应如何选择工具，例如强制使用某个工具、允许使用任一工具或禁止使用工具。这使调用者可以在生成过程中精细控制模型的工具调用行为。

### `videoInputs` {#member-videoInputs-17}

类型：`boolean`。可选。

模型是否支持视频输入。

为 `true` 时，模型可处理作为输入的视频数据，从而支持视频分析、场景理解或涉及视频的多模态交互。

### `videoOutputs` {#member-videoOutputs-18}

类型：`boolean`。可选。

模型是否能够生成视频输出。

为 `true` 时，模型可在响应中输出视频数据，从而支持视频生成、动画制作或动态视觉内容创作。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/profile.ts#L8)
