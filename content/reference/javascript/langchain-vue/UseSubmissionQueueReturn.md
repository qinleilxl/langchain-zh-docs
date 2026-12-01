---
title: UseSubmissionQueueReturn
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/UseSubmissionQueueReturn
descriptionZh: 提交队列的响应式访问接口。
status: translated
qualifiedName: @langchain/vue/UseSubmissionQueueReturn
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L508
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# UseSubmissionQueueReturn

> `@langchain/vue` 接口

提交队列的响应式访问接口。

当另一个运行仍在进行，且使用 `multitaskStrategy: "enqueue"` 调用 `submit()` 时，队列会加入对应条目。各次调用共享返回的 ref，可直接用于 `v-for`。本页对应版本默认使用本地队列，也可通过 `queue: "server"` 启用服务端队列。 [查看队列配置源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L484)。

## 签名 {#signature}

```javascript
interface UseSubmissionQueueReturn
```

## 属性 {#properties}

### `entries` {#member-entries-0}

`readonly entries: Readonly<ShallowRef<SubmissionQueueSnapshot<StateType>>>`

队列条目的只读响应式快照。

### `size` {#member-size-1}

`readonly size: ComputedRef<number>`

当前队列大小。

## 方法 {#methods}

### `cancel` {#member-cancel-0}

`cancel(id: string): Promise<boolean>`

按 ID 取消一个排队条目。找到并取消时返回 `true`。

[查看 `cancel()` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/UseSubmissionQueueReturn/cancel)。

### `clear` {#member-clear-1}

`clear(): Promise<void>`

清空队列中的所有条目。

[查看 `clear()` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/UseSubmissionQueueReturn/clear)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L508)。
