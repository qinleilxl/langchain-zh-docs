---
title: handleHeadlessToolInterrupt
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/handleHeadlessToolInterrupt
descriptionZh: 查找中断所请求的客户端工具，执行它并返回相应的恢复载荷。
status: translated
qualifiedName: @langchain/vue/handleHeadlessToolInterrupt
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L155
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# handleHeadlessToolInterrupt

> `@langchain/vue` 函数

查找中断所请求的客户端工具，执行它并返回相应的恢复载荷。

## 签名 {#signature}

```javascript
handleHeadlessToolInterrupt(interrupt: HeadlessToolInterrupt, tools: HeadlessToolImplementation<unknown, unknown>[], onTool?: OnToolCallback): Promise<__type>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `interrupt` | `HeadlessToolInterrupt` | 是 |  |
| `tools` | `HeadlessToolImplementation<unknown, unknown>[]` | 是 |  |
| `onTool` | `OnToolCallback` | 否 |  |

## 返回值 {#returns}

`Promise<__type>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L155)
