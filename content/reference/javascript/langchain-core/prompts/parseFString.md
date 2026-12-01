---
title: parseFString
kind: function
source: https://reference.langchain.com/javascript/langchain-core/prompts/parseFString
descriptionZh: "将 LangChain 的 f-string 模板解析为字面量和变量节点。"
status: translated
qualifiedName: "@langchain/core/prompts/parseFString"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/prompts/template.ts#L36
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

将 LangChain 的 f-string 模板解析为字面量和变量节点。

## 签名 {#signature}

```typescript
parseFString(template: string): ParsedTemplateNode[]
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `template` | `string` | 是 | 要处理的模板。 |

相关类型：[`ParsedTemplateNode`](https://reference.langchain.com/javascript/langchain-core/prompts/ParsedTemplateNode)。

## 返回值 {#returns}

`ParsedTemplateNode[]`：按模板顺序排列的字面量和变量节点。

## 行为说明

双写的 `{{` 和 `}}` 会被视为字面花括号。缺少右括号的 `{` 或单独出现的 `}` 会引发异常。
