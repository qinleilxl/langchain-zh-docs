---
title: renderTemplate
kind: function
source: https://reference.langchain.com/javascript/langchain-core/prompts/renderTemplate
descriptionZh: "按指定格式将输入值填入模板，返回渲染后的字符串。"
status: translated
qualifiedName: "@langchain/core/prompts/renderTemplate"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/prompts/template.ts#L181
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

按指定格式将输入值填入模板，返回渲染后的字符串。

## 签名 {#signature}

```typescript
renderTemplate(
  template: string,
  templateFormat: TemplateFormat,
  inputValues: InputValues
): string
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `template` | `string` | 是 | 要处理的模板。 |
| `templateFormat` | `TemplateFormat` | 是 | 模板格式：`f-string` 或 `mustache`。 |
| `inputValues` | `InputValues` | 是 | 由变量名映射到输入值的对象。 |

相关类型：[`TemplateFormat`](https://reference.langchain.com/javascript/langchain-core/prompts/TemplateFormat)、[`InputValues`](https://reference.langchain.com/javascript/langchain-core/utils/types/InputValues)。

## 返回值 {#returns}

`string`：渲染后的字符串。

## 行为说明

按 `templateFormat` 从 `DEFAULT_FORMATTER_MAPPING` 选择渲染器。如果渲染失败，会为异常附加 `INVALID_PROMPT_INPUT` 错误码后重新抛出。
