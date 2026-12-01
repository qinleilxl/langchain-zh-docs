---
title: "useProjection"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/useProjection"
descriptionZh: "将频道注册表中的投影接入 React 的外部存储订阅。"
status: "translated"
qualifiedName: "@langchain/react/useProjection"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-projection.ts#L32"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# useProjection

> `@langchain/react`

这是 React 端的基础 Hook，将 `ChannelRegistry.acquire` 与 `useSyncExternalStore` 组合使用。

使用约定：

- 挂载时（或 `key` 变化时），此 Hook 从注册表取得一个按引用计数管理的投影，并订阅其存储。每当存储快照变化，React 就会自动重新渲染。
- 卸载时（或 `key` 变化时），此 Hook 释放此前取得的投影。如果这是该投影规格的最后一个使用者，注册表就会关闭底层服务端订阅。

首次渲染时，`useEffect` 尚未运行，Hook 返回 `initialValue`。后续渲染从已取得的存储读取数据。

Vue、Svelte 和 Angular 的框架绑定也采用同样的模式：在初始化或挂载时取得投影，在作用域销毁或卸载时释放投影。它们使用框架自身的响应式机制，而不是 `useSyncExternalStore`。

## 签名 {#signature}

```javascript
useProjection<T>(registry: ChannelRegistry | null | undefined, specFactory: () => ProjectionSpec<T>, key: string, initialValue: T): T
```

## 参数 {#parameters}

### `registry` {#registry}

类型：`ChannelRegistry | null | undefined`。必填。

### `specFactory` {#specFactory}

类型：`() => ProjectionSpec<T>`。必填。

### `key` {#key}

类型：`string`。必填。

### `initialValue` {#initialValue}

类型：`T`。必填。

## 返回值 {#returns}

`T`
