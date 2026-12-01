---
title: respondInput
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/ThreadStream/respondInput
descriptionZh: 直接响应协议中断，不启用 v1 的预先订阅兼容层。
status: translated
qualifiedName: @langchain/vue/ThreadStream.respondInput
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1404-L1407
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# respondInput

> `ThreadStream` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

直接响应协议中断，不启用 v1 中为延迟读取的投影提前订阅的兼容层。它与 `input.respond` 并存，原因与 [`submitRun`](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/submitRun) 和 `run.start` 并存相同。

## 签名 {#signature}

```typescript
async respondInput(
  params: InputRespondParams,
  options?: { strictResume?: boolean }
): Promise<void>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `params` | `InputRespondParams` | 是 | 协议响应参数，可携带单个 `interrupt_id`，或通过 `responses` 一次响应同一检查点上的多个中断。 |
| `options` | `{ strictResume?: boolean }` | 否 | 设为 `true` 时会在协议命令中发送 `strict_resume: true`。 |

## 返回值 {#returns}

协议命令处理完毕后，返回的 `Promise<void>` 完成。

返回 [ThreadStream 的成员列表](https://reference.langchain.com/javascript/langchain-vue/ThreadStream#member-respondInput-3)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1404-L1407)。
