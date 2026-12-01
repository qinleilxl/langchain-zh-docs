---
title: Runtime
kind: alias
source: https://reference.langchain.com/javascript/langchain/browser/Runtime
descriptionZh: "描述可从中间件访问的运行时上下文。"
status: translated
qualifiedName: "langchain/browser/Runtime"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/runtime.ts#L63
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

描述可从中间件访问的运行时上下文。

## 签名 {#signature}

```typescript
export type Runtime<TContext = unknown> = Partial<
  Omit<LangGraphRuntime<TContext>, "context" | "configurable">
> &
  WithMaybeContext<TContext> & {
    configurable?: {
      thread_id?: string;
      [key: string]: unknown;
    };
  };
```

从 LangGraph 运行时继承可选字段，可用于读取元数据、中断信号或流写入器。只读的 `context` 是否必填取决于其类型；`configurable` 允许读取可选的 `thread_id` 等配置。

## 相关指南 {#related-docs}

- [存储](https://docs.langchain.com/oss/javascript/langgraph/stores)

