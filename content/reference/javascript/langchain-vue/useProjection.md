---
title: useProjection
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useProjection
descriptionZh: 将 ChannelRegistry.acquire 接入 Vue 响应式系统的底层组合式函数。
status: translated
qualifiedName: @langchain/vue/useProjection
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-projection.ts#L46
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useProjection

> `@langchain/vue` 函数

将 `ChannelRegistry.acquire` 接入 Vue 响应式系统的底层组合式函数。

此函数遵循和 React 的 `useProjection` Hook 相同的约定，但适配了 Vue 的 `setup` 与 `onScopeDispose` 生命周期：

- 在 `setup()` 时，或当 `registry` 或 `key` 变化时，从注册表获取带引用计数的投影并订阅其存储。存储的快照变化时，Vue 会自动重新渲染。
- 在 `onScopeDispose` 时，或当 `registry` 或 `key` 变化时，释放此前取得的投影。若此处是该投影规格的最后一个使用方，注册表会关闭底层服务器订阅。
- 如果 `registry` 为 `null` 或 `undefined`，值会保持为 `initialValue`。这是根投影（`useMessages`、`useToolCalls`、`useValues`）的正常路径：它们直接使用始终可用的根存储，不必从注册表再获取投影。

`registry` 和 `key` 都接受 `MaybeRefOrGetter`，因此选择器组合式函数可以传入计算得出的子智能体快照等响应式目标，投影会自动重新绑定。

返回 `Readonly<ShallowRef<T>>`；模板会自动解包，脚本可用 `computed(() => proj.value)` 读取。底层为 `shallowRef`。直接修改快照会导致未定义行为，应始终把流投影视为不可变快照。

## 签名 {#signature}

```javascript
useProjection<T>(registry: MaybeRefOrGetter<ChannelRegistry | null | undefined>, specFactory: () => ProjectionSpec<T>, key: MaybeRefOrGetter<string>, initialValue: T): Readonly<ShallowRef<T>>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `registry` | `MaybeRefOrGetter<ChannelRegistry \| null \| undefined>` | 是 |  |
| `specFactory` | `() => ProjectionSpec<T>` | 是 |  |
| `key` | `MaybeRefOrGetter<string>` | 是 |  |
| `initialValue` | `T` | 是 |  |

## 返回值 {#returns}

`Readonly<ShallowRef<T>>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-projection.ts#L46)
