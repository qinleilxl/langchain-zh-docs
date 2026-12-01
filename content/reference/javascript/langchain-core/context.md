---
title: context
kind: module
source: https://reference.langchain.com/javascript/langchain-core/context
descriptionZh: "在 Node.js 异步运行上下文中读写上下文变量和注册配置钩子。"
status: translated
qualifiedName: "@langchain/core/context"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/context.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

此入口会初始化全局 `AsyncLocalStorage`。上游源码说明，内部实现不应在测试之外导入这个会初始化全局状态的入口。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/context";
```

## 函数 {#functions}

### [`getContextVariable`](https://reference.langchain.com/javascript/langchain-core/context/getContextVariable) {#member-getContextVariable-0}

读取先前设置的变量。若在某个可运行组件中设置，只有该组件调用的子组件能够读取；在所有可运行组件之外设置时，变量为全局变量。

### [`registerConfigureHook`](https://reference.langchain.com/javascript/langchain-core/context/registerConfigureHook) {#member-registerConfigureHook-1}

注册回调配置钩子，以自动为所有运行添加回调处理器。有两种用法：

1. 使用上下文变量：设置 `contextVar` 指定变量名，再通过 `setContextVariable()` 保存处理器实例。
2. 使用环境变量：设置 `envVar` 和 `handlerClass`。当该环境变量设为 `"true"` 时，会实例化处理器。

### [`setContextVariable`](https://reference.langchain.com/javascript/langchain-core/context/setContextVariable) {#member-setContextVariable-2}

设置上下文变量。若在可运行组件内设置，变量作用于当前组件所调用的子组件；在所有可运行组件之外设置时，则具有全局作用域。

## 类型别名 {#type-aliases}

### [`ConfigureHook`](https://reference.langchain.com/javascript/langchain-core/context/ConfigureHook) {#member-ConfigureHook-0}

描述如何从上下文或环境中取得运行配置的钩子类型。

## 变量 {#variables}

### `foo` {#member-foo-0}

值为 `"bar"` 的导出常量。
