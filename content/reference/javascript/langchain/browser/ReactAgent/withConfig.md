---
title: withConfig
kind: method
source: https://reference.langchain.com/javascript/langchain/browser/ReactAgent/withConfig
descriptionZh: "合并默认配置并创建新的 ReactAgent 实例。"
status: translated
qualifiedName: "langchain/browser/ReactAgent/withConfig"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/ReactAgent.ts#L770
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

合并默认配置并创建新的 ReactAgent 实例。

## 签名 {#signature}

```typescript
withConfig(
  config: Omit<RunnableConfig, "store" | "writer" | "interrupt">
): ReactAgent<Types>;
```

和 LangGraph 的 `Pregel.withConfig()` 一样，此方法适合在现有智能体上设定默认值。原有实例不变，调用 [`invoke()`](https://reference.langchain.com/javascript/langchain/browser/ReactAgent/invoke) 或 [`stream()`](https://reference.langchain.com/javascript/langchain/browser/ReactAgent/stream) 时提供的配置优先于默认配置。

## 参数 {#parameters}

### `config` {#config}

必填。要与现有默认值合并的 `RunnableConfig` 子集，不能在此设置 `store`、`writer` 或 `interrupt`。

## 返回值 {#returns}

返回应用了合并配置的 `ReactAgent<Types>`。

## 示例 {#examples}

以下上游示例设置默认递归限制，并展示如何连续合并多次配置。工具数组中的 `...` 是占位符。

```typescript
const agent = createAgent({ model: "gpt-4o", tools: [...] });

// Set a default recursion limit
const configuredAgent = agent.withConfig({ recursionLimit: 1000 });

// Chain multiple configs
const debugAgent = agent
  .withConfig({ recursionLimit: 1000 })
  .withConfig({ tags: ["debug"] });
```

