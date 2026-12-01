---
title: schema
kind: property
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool/schema
descriptionZh: "将可选的 input 字段整理为字符串输入的 Zod 模式。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicTool/schema"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L384
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
schema = z
  .object({ input: z.string().optional() })
  .transform((obj) => obj.input);
```

此条目属于 [`DynamicTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool)。

用于描述工具参数的 Zod 模式。

底层 Zod 对象包含可选的 `input` 属性，解析后得到该属性的值。

