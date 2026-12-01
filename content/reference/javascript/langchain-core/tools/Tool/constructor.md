---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/tools/Tool/constructor
descriptionZh: "初始化字符串输入工具的配置。具体工具在子类中实现。"
status: translated
qualifiedName: "@langchain/core/tools/Tool/constructor"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L388
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
constructor(fields?: ToolParams);
```

此条目属于 [`Tool`](https://reference.langchain.com/javascript/langchain-core/tools/Tool)。

初始化字符串输入工具的配置。具体工具在子类中实现。

## 参数 {#parameters}

### `fields` {#fields}

类型：`ToolParams`。

用于初始化工具的字段。按工具类别提供名称、说明、处理函数，并在适用时提供输入模式。

相关类型：[`ToolParams`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams)。

## 返回值 {#returns}

抽象类的构造入口只供具体子类使用。

相关类型：[`ToolParams`](https://reference.langchain.com/javascript/langchain-core/tools/ToolParams)、[`Tool`](https://reference.langchain.com/javascript/langchain-core/tools/Tool)。

