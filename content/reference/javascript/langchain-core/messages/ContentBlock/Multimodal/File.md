---
title: File
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/File
descriptionZh: 表示承载文件数据的标准多模态内容块。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Multimodal/File"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L108
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# File

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示承载文件数据的标准多模态内容块。

继承 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data) 的数据来源和元数据约定，使用只读的 `type` 字段标记文件块。当文件内容不属于已有的图像、视频、音频或纯文本块类型时，使用该通用块。

## 签名 {#signature}

```typescript
export type File = Data & {
  readonly type: "file";
};
```

## 属性 {#properties}

### `type` {#field-type}

类型：`"file"`。必填，只读。此内容块的类型标记。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/multimodal.ts#L108)
