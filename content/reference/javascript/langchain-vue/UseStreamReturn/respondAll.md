---
title: respondAll
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/respondAll
descriptionZh: 用一条命令同时恢复同一个检查点上的多个待处理中断。
status: translated
qualifiedName: @langchain/vue/UseStreamReturn.respondAll
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L354-L357
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# respondAll

> `UseStreamReturn` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

用一条命令同时恢复同一个检查点上的多个待处理中断。如果一次运行同时停在多个中断上（例如多个并行的工具授权请求），就需要使用此方法；逐次调用 [`respond`](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/respond) 无法处理这种情况。

`responsesById` 将每个待处理的 `interruptId` 映射到相应响应，因此每个中断可以收到不同的数据。可像使用 [`submit`](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/submit) 一样，通过 `options.config` 或 `options.metadata` 将运行配置和元数据传给恢复后的运行。

## 签名 {#signature}

```typescript
respondAll(
  responsesById: Record<string, unknown>,
  options?: StreamRespondAllOptions<ConfigurableType>
): Promise<void>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `responsesById` | `Record<string, unknown>` | 是 | 把每个待处理的 `interruptId` 映射到相应的响应数据。 |
| `options` | `StreamRespondAllOptions<ConfigurableType>` | 否 | 通过 `config` 和 `metadata` 为恢复后的运行传入配置和元数据。 |

## 返回值 {#returns}

返回 `Promise<void>`。

## 示例 {#examples}

```ts
await stream.respondAll({
  [interruptA.id]: { approved: true },
  [interruptB.id]: { approved: false },
});
```

返回 [UseStreamReturn 的成员列表](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn#member-respondAll-3)。

## 相关类型 {#related-types}

[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L354-L357)。
