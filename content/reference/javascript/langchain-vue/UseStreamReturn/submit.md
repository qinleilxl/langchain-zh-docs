---
title: submit
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/submit
descriptionZh: 在已绑定的线程上发起新运行。
status: translated
qualifiedName: @langchain/vue/UseStreamReturn.submit
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L248-L251
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# submit

> `UseStreamReturn` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

在已绑定的线程上发起新运行。输入以 `Partial<StateType>` 为基础，因此 IDE 可以自动补全根组合式函数声明的状态字段。

## 签名 {#signature}

```typescript
submit(
  input: WidenUpdateMessages<Partial<StateType>> | null | undefined,
  options?: StreamSubmitOptions<StateType, ConfigurableType>
): Promise<void>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `input` | `WidenUpdateMessages<Partial<StateType>> \| null \| undefined` | 是 | 传给运行的输入，可以只提供部分状态字段，也可以传入 `null` 或 `undefined`。 |
| `options` | `StreamSubmitOptions<StateType, ConfigurableType>` | 否 | 可选的提交配置。 |

## 返回值 {#returns}

返回 `Promise<void>`。

返回 [UseStreamReturn 的成员列表](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn#member-submit-5)。

## 相关类型 {#related-types}

[`WidenUpdateMessages`](https://reference.langchain.com/javascript/langchain-vue/WidenUpdateMessages)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`StreamSubmitOptions`](https://reference.langchain.com/javascript/langchain-vue/StreamSubmitOptions)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L248-L251)。
