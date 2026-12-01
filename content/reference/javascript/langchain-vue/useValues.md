---
title: useValues
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useValues
descriptionZh: 订阅指定作用域的 values 流，读取该命名空间最近一次发出的状态载荷。
status: translated
qualifiedName: @langchain/vue/useValues
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L211
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useValues

> `@langchain/vue` 函数

订阅指定作用域的 `values` 流，读取该命名空间最近一次发出的状态载荷。根作用域返回 `stream.values`。

类型规则：

- **根作用域**（`useValues(stream)`）：返回在 `useStream<State>()` 上声明的、不可为空的 `StateType`。根快照始终有值，必要时回退到 `initialValues ?? {}`。
- **指定作用域**（`useValues(stream, target)`）：载荷结构可能不同于根状态，调用方应显式标注预期类型，例如 `useValues<SubagentState>(stream, sub)`。未标注时默认为 `unknown`。

## 签名 {#signature}

```javascript
useValues<StateType extends object>(stream: StreamHandle<StateType>): Readonly<ShallowRef<StateType>>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `StreamHandle<StateType>` | 是 |  |

## 返回值 {#returns}

`Readonly<ShallowRef<StateType>>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L211)
