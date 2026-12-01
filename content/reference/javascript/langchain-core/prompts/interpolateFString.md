---
title: interpolateFString
kind: function
source: https://reference.langchain.com/javascript/langchain-core/prompts/interpolateFString
descriptionZh: "将输入值填入 LangChain 的 f-string 模板，返回渲染后的字符串。"
status: translated
qualifiedName: "@langchain/core/prompts/interpolateFString"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/prompts/template.ts#L137
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

将输入值填入 LangChain 的 f-string 模板，返回渲染后的字符串。

## 签名 {#signature}

```typescript
interpolateFString(template: string, values: InputValues): string
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `template` | `string` | 是 | 要处理的模板。 |
| `values` | `InputValues` | 是 | 由变量名映射到输入值的对象。 |

相关类型：[`InputValues`](https://reference.langchain.com/javascript/langchain-core/utils/types/InputValues)。

## 返回值 {#returns}

`string`：渲染后的字符串。

## 行为说明

模板中的字符串值直接插入，其他值通过 `JSON.stringify` 转为文本。若模板引用了 `values` 中不存在的变量，则抛出异常。
