---
title: utils/gateway
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/gateway
descriptionZh: "从显式参数或环境变量解析 LangSmith Gateway 连接配置。"
status: translated
qualifiedName: "@langchain/core/utils/gateway"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/gateway.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

显式传入 `baseURL` 时会直接采用该地址。否则，此模块根据 LangSmith Gateway 环境变量决定是否启用网关及使用哪个地址和密钥。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/gateway";
```

## 函数 {#functions}

### [`resolveLangSmithGatewayConfig`](https://reference.langchain.com/javascript/langchain-core/utils/gateway/resolveLangSmithGatewayConfig) {#member-resolveLangSmithGatewayConfig-0}

接收可选的 `baseURL` 和提供商路径。未指定 `baseURL` 且已启用网关时，拼出网关地址，优先使用 `LANGSMITH_GATEWAY_API_KEY`，其次使用 `LANGSMITH_API_KEY`。

## 接口 {#interfaces}

### [`LangSmithGatewayConfig`](https://reference.langchain.com/javascript/langchain-core/utils/gateway/LangSmithGatewayConfig) {#member-LangSmithGatewayConfig-0}

解析结果类型，包含可选的 `baseURL` 和 `apiKey`。

### [`LangSmithGatewayConfigOptions`](https://reference.langchain.com/javascript/langchain-core/utils/gateway/LangSmithGatewayConfigOptions) {#member-LangSmithGatewayConfigOptions-1}

解析配置所用的参数，包括提供商路径 `providerPath` 和可选的 `baseURL`。

## 变量 {#variables}

### `DEFAULT_LANGSMITH_GATEWAY` {#member-DEFAULT_LANGSMITH_GATEWAY-0}

`DEFAULT_LANGSMITH_GATEWAY: "https://gateway.smith.langchain.com"`

启用网关且未另外指定网关地址时使用的默认基地址。
