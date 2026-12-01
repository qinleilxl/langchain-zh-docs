---
title: BaseRetrieverInput
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetrieverInput
descriptionZh: "提供检索器构造时通用的回调、标签、元数据和日志设置。"
status: translated
qualifiedName: "@langchain/core/retrievers/BaseRetrieverInput"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/retrievers/index.ts#L31
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# BaseRetrieverInput

> `@langchain/core/retrievers` 接口。上游参考页标注为自 v1.4 起提供。

用于初始化 [`BaseRetriever`](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever) 派生类。以下字段均可省略。

## 签名 {#signature}

```typescript
export interface BaseRetrieverInput {
  callbacks?: Callbacks;
  tags?: string[];
  metadata?: Record<string, unknown>;
  verbose?: boolean;
}
```

## 属性 {#properties}

### `callbacks` {#member-callbacks-0}

类型：`Callbacks`。配置检索过程的回调，可用于记录日志、捕获错误或报告进度。

### `metadata` {#member-metadata-1}

类型：`Record<string, unknown>`。随检索运行记录的上下文信息，例如供日志分析或审计使用。

### `tags` {#member-tags-2}

类型：`string[]`。为检索运行添加标签，方便分类和跟踪。

### `verbose` {#member-verbose-3}

类型：`boolean`。设为 `true` 可启用更详细的日志和输出。默认 `false`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/retrievers/index.ts#L31)
