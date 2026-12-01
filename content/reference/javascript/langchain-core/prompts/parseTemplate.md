---
title: parseTemplate
kind: function
source: https://reference.langchain.com/javascript/langchain-core/prompts/parseTemplate
descriptionZh: "按指定格式解析模板，并返回解析得到的节点。"
status: translated
qualifiedName: "@langchain/core/prompts/parseTemplate"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/prompts/template.ts#L194
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

按指定格式解析模板，并返回解析得到的节点。

## 签名 {#signature}

```typescript
parseTemplate(template: string, templateFormat: TemplateFormat): ParsedTemplateNode[]
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `template` | `string` | 是 | 要处理的模板。 |
| `templateFormat` | `TemplateFormat` | 是 | 模板格式：`f-string` 或 `mustache`。 |

相关类型：[`TemplateFormat`](https://reference.langchain.com/javascript/langchain-core/prompts/TemplateFormat)、[`ParsedTemplateNode`](https://reference.langchain.com/javascript/langchain-core/prompts/ParsedTemplateNode)。

## 返回值 {#returns}

`ParsedTemplateNode[]`：解析后的模板节点。

## 行为说明

按 `templateFormat` 从 `DEFAULT_PARSER_MAPPING` 选择解析器；支持 `f-string` 和 `mustache`。
