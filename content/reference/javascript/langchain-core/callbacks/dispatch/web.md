---
title: callbacks/dispatch/web
kind: module
source: https://reference.langchain.com/javascript/langchain-core/callbacks/dispatch/web
descriptionZh: "在 Web 环境中通过显式运行配置分发 LangChain 自定义事件。"
status: translated
qualifiedName: "@langchain/core/callbacks/dispatch/web"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/callbacks/dispatch/web.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

使用这个入口时，需要传入父级运行的配置。尽量使用可序列化为 JSON 的事件数据，以免下游处理失败。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/callbacks/dispatch/web";
```

## 函数 {#functions}

### [`dispatchCustomEvent`](https://reference.langchain.com/javascript/langchain-core/callbacks/dispatch/web/dispatchCustomEvent) {#member-dispatchCustomEvent-0}

分发自定义事件，接收事件名、事件数据和显式运行配置。
