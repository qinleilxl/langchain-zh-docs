---
title: checkValidTemplate
kind: function
source: https://reference.langchain.com/javascript/langchain-core/prompts/checkValidTemplate
descriptionZh: "检查模板能否按指定格式用给定的变量名渲染。"
status: translated
qualifiedName: "@langchain/core/prompts/checkValidTemplate"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/prompts/template.ts#L199
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

检查模板能否按指定格式用给定的变量名渲染。

## 签名 {#signature}

```typescript
checkValidTemplate(
  template: MessageContent,
  templateFormat: TemplateFormat,
  inputVariables: string[]
)
```

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `template` | `MessageContent` | 是 | 要验证的字符串或消息内容块。 |
| `templateFormat` | `TemplateFormat` | 是 | 模板格式：`f-string` 或 `mustache`。 |
| `inputVariables` | `string[]` | 是 | 模板可用的变量名。 |

相关类型：[`MessageContent`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContent)、[`TemplateFormat`](https://reference.langchain.com/javascript/langchain-core/prompts/TemplateFormat)。

## 返回值 {#returns}

验证通过时无返回值。

## 行为说明

该函数用占位值测试渲染，而不是把真实输入填入模板。文本内容块和图片 URL 也会被检查。验证成功时不返回结果；不支持的模板格式或渲染错误会导致异常。
