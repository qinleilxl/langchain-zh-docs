---
source: https://reference.langchain.com/javascript/langchain/load
title: load
kind: module
status: translated
version: 1.6.6
sourceDate: 2026-11-15
since: 1.1
qualifiedName: "langchain/load"
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/load/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
descriptionZh: 从可信来源的序列化文本加载 LangChain 模块。
---

从可信来源的序列化文本加载 LangChain 模块。

## 导入 {#signature}

```typescript
import { ... } from "langchain/load";
```

将示例中的 `...` 替换为要导入的标识符。

## 函数 {#functions}

### [`load`](https://reference.langchain.com/javascript/langchain/load/load) {#member-load-0}

返回类型：`Promise<T>`。

从序列化文本加载 LangChain 模块。此功能目前处于 Beta 阶段。可加载的类可能发生变化，不一定遵循语义化版本的兼容约定。

> **警告：存在不安全的反序列化风险。** 此函数会根据文本内容实例化类并调用构造函数。切勿传入不可信的输入或用户提供的输入。只应反序列化来自你控制的可信来源的数据。

有关 `secretsFromEnv`、`secretsMap` 和导入映射的安全说明，请参阅 `@langchain/core/load` 的 `LoadOptions`。
