---
title: interpolateMustache
kind: function
source: https://reference.langchain.com/javascript/langchain-core/prompts/interpolateMustache
descriptionZh: "使用 Mustache 将输入值填入模板，返回渲染后的字符串。"
status: translated
qualifiedName: "@langchain/core/prompts/interpolateMustache"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/prompts/template.ts#L154
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

使用 Mustache 将输入值填入模板，返回渲染后的字符串。

## 签名 {#signature}

```typescript
interpolateMustache(template: string, values: InputValues): string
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

此函数调用 Mustache 渲染模板，并在该次调用中关闭 HTML 转义。如需把渲染结果放入 HTML，应根据目标位置另行处理。
