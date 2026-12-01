---
title: mergeConfigs
kind: function
source: https://reference.langchain.com/javascript/langchain-core/runnables/mergeConfigs
descriptionZh: 按顺序合并多个 Runnable 配置，保留各字段特定的合并规则。
status: translated
qualifiedName: "@langchain/core/runnables/mergeConfigs"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/config.ts#L49
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# mergeConfigs

> `@langchain/core/runnables` 函数。自 v1.4 起提供。

按传入顺序合并配置，忽略 `null` 和 `undefined`。

- `metadata` 和 `configurable` 浅合并，同名字段以后传入的值为准。
- `tags` 按首次出现的顺序合并并去重。
- `timeout` 取已提供超时值中的最小值。
- 多个 `signal` 在支持的环境中通过 `AbortSignal.any()` 合并；否则使用后传入的信号。
- `callbacks` 会按输入是处理器数组还是回调管理器进行合并，不直接用后一项替换前一项。
- 其他字段通常以后传入的非空值为准。

> **源码说明：** 参考页把剩余参数折叠显示为一个 `configs` 参数。下面保留固定版本源码中的 `...configs` 形式。

## 签名 {#signature}

```typescript
mergeConfigs<CallOptions extends RunnableConfig>(
  ...configs: (CallOptions | RunnableConfig | undefined | null)[]
): Partial<CallOptions>
```

## 参数 {#parameters}

### `configs` {#configs}

类型：`(CallOptions | RunnableConfig | undefined | null)[]`。可选。可传入零个或多个配置实参；用逗号分隔，不需要单独传入一个数组。

## 返回值 {#returns}

`Partial<CallOptions>`。没有可合并的字段时返回空对象。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/config.ts#L49)
