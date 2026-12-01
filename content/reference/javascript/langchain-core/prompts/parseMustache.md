---
title: parseMustache
kind: function
source: https://reference.langchain.com/javascript/langchain-core/prompts/parseMustache
descriptionZh: "将 Mustache 模板转换为 LangChain 的模板节点。"
status: translated
qualifiedName: "@langchain/core/prompts/parseMustache"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/prompts/template.ts#L132
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

将 Mustache 模板转换为 LangChain 的模板节点。

## 签名 {#signature}

```typescript
parseMustache(template: string): ParsedTemplateNode[]
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `template` | `string` | 是 | 要处理的模板。 |

相关类型：[`ParsedTemplateNode`](https://reference.langchain.com/javascript/langchain-core/prompts/ParsedTemplateNode)。

## 返回值 {#returns}

`ParsedTemplateNode[]`：解析后的模板节点。

## 行为说明

此函数先用 Mustache 解析模板，再将结果转换为由字面量节点和变量节点组成的 `ParsedTemplateNode[]`。
