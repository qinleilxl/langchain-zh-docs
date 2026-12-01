---
title: run
kind: property
source: https://reference.langchain.com/javascript/langchain-vue/ThreadStream/run
descriptionZh: 访问此线程的运行命令。
status: translated
qualifiedName: @langchain/vue/ThreadStream.run
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L533
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# run

> `ThreadStream` 的属性，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

`run.start(params)` 可启动新运行、恢复被中断的运行，或向进行中的运行注入输入。助手在构造线程流时已确定，不能在每次调用时更换。若客户端自行管理内容订阅，可改用 [`submitRun`](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/submitRun)。

## 签名 {#signature}

```typescript
readonly run: ThreadModules["run"]
```

补充源码：[`types.ts`](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/types.ts#L213-L223)。

返回 [ThreadStream 的成员列表](https://reference.langchain.com/javascript/langchain-vue/ThreadStream#member-run-6)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L533)。
