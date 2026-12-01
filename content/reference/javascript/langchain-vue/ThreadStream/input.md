---
title: input
kind: property
source: https://reference.langchain.com/javascript/langchain-vue/ThreadStream/input
descriptionZh: 访问此线程的输入命令。
status: translated
qualifiedName: @langchain/vue/ThreadStream.input
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L535
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# input

> `ThreadStream` 的属性，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

通过此只读属性访问线程的输入操作：`input.respond(params)` 响应中断，`input.inject(params)` 向运行注入输入。对于自行管理订阅的客户端，也可以用 [`respondInput`](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/respondInput) 响应中断。

## 签名 {#signature}

```typescript
readonly input: ThreadModules["input"]
```

返回 [ThreadStream 的成员列表](https://reference.langchain.com/javascript/langchain-vue/ThreadStream#member-input-2)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L535)。
