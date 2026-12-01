---
title: utils/env
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/env
descriptionZh: "识别 JavaScript 运行环境并读取环境变量。"
status: translated
qualifiedName: "@langchain/core/utils/env"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/env.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

此模块提供浏览器、Node.js、Deno 等环境的检测函数，并统一读取支持的运行环境中的变量。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/env";
```

## 函数 {#functions}

### [`getEnv`](https://reference.langchain.com/javascript/langchain-core/utils/env/getEnv) {#member-getEnv-0}

返回运行环境的名称；无法归类时返回 `"other"`。

### [`getEnvironmentVariable`](https://reference.langchain.com/javascript/langchain-core/utils/env/getEnvironmentVariable) {#member-getEnvironmentVariable-1}

从 `process.env` 或 `Deno.env` 读取指定变量；变量不存在或不能读取时返回 `undefined`。

### [`getRuntimeEnvironment`](https://reference.langchain.com/javascript/langchain-core/utils/env/getRuntimeEnvironment) {#member-getRuntimeEnvironment-2}

返回并缓存当前运行环境信息，包括库标识和运行环境名称。

### [`isBrowser`](https://reference.langchain.com/javascript/langchain-core/utils/env/isBrowser) {#member-isBrowser-3}

判断是否有浏览器窗口和文档对象。

### [`isDeno`](https://reference.langchain.com/javascript/langchain-core/utils/env/isDeno) {#member-isDeno-4}

判断是否存在 `Deno` 全局对象。

### [`isJsDom`](https://reference.langchain.com/javascript/langchain-core/utils/env/isJsDom) {#member-isJsDom-5}

根据窗口名称或用户代理信息判断是否在 jsdom 环境。

### [`isNode`](https://reference.langchain.com/javascript/langchain-core/utils/env/isNode) {#member-isNode-6}

根据 `process.versions.node` 判断是否在 Node.js 中；排除 Deno。

### [`isWebWorker`](https://reference.langchain.com/javascript/langchain-core/utils/env/isWebWorker) {#member-isWebWorker-7}

判断是否在专用 Web Worker 环境。

## 类型别名 {#type-aliases}

### [`RuntimeEnvironment`](https://reference.langchain.com/javascript/langchain-core/utils/env/RuntimeEnvironment) {#member-RuntimeEnvironment-0}

描述库名称、运行环境名称及可选版本信息的类型。
