---
title: load
kind: module
source: https://reference.langchain.com/javascript/langchain-core/load
descriptionZh: "从 JSON 字符串或对象加载受信任的 LangChain 对象。"
status: translated
qualifiedName: "@langchain/core/load"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

从 JSON 字符串或对象加载 LangChain 对象。

**警告：** `load()` 会实例化类，并调用构造函数。切勿对不可信或由用户提供的输入调用它，否则可能发生不安全反序列化，导致非预期的类实例化、机密泄露或服务端请求伪造（SSRF）。只反序列化由你控制的可信来源所生成的数据。

## 工作原理 {#how-it-works}

每个可序列化的 LangChain 对象都有唯一的标识符，称为「类路径」。它是一组表示模块路径和类名的字符串。例如：

- `AIMessage` → `["langchain_core", "messages", "ai", "AIMessage"]`
- `ChatPromptTemplate` → `["langchain_core", "prompts", "chat", "ChatPromptTemplate"]`

反序列化时会检查类路径是否位于受支持的命名空间内。

## 威胁模型 {#threat-model}

序列化数据跨越了信任边界：其中的对象和配置可能影响程序的实际运行。序列化内容可以指定聊天模型的 `base_url`、请求头、模型名称及其他构造参数。这些都是正常功能，也意味着应把序列化数据当作可执行配置来处理。

在 `load()` 实例化受支持的类时，相应构造函数会立即运行。非预期的类或不受信任的构造参数可能导致意外的网络请求、文件操作或对环境变量的访问。

## 安全模型 {#security-model}

`secretsFromEnv` 控制是否允许从环境变量读取机密值：

- `false`（默认）：必须通过 `secretsMap` 提供机密值。如果找不到对应值，则返回 `null`，不会从环境变量读取。
- `true`：如果在 `secretsMap` 中找不到机密值，将尝试从环境变量读取。仅在可信环境中使用。

### 加固建议 {#hardening-recommendations}

- 仅在序列化数据完全可信时启用 `secretsFromEnv`，以免未受信任的内容使构造函数接触机密环境变量。
- 让 `secretsMap` 保持最小范围，只列出序列化对象实际需要的机密值。
- 让 `importMap` 和 `optionalImportsMap` 尽量精简且固定。每个条目都会扩大可实例化的类的范围。切勿用用户输入填充它们。

### 通过转义防止注入 {#injection-protection-escape-based}

序列化时，含有 `lc` 键的普通对象会用 `{"__lc_escaped__": {...}}` 包起来。反序列化时会去掉这一层包装，返回普通对象，不会将它实例化为 LangChain 对象。

这是一种允许列表机制：只有由 `Serializable.toJSON()` 明确生成的未转义对象才会作为 LangChain 对象处理，其他内容均视为用户数据。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/load";
```

## 函数 {#functions}

### [`load`](https://reference.langchain.com/javascript/langchain-core/load/load) {#member-load-0}

从 JSON 字符串加载 LangChain 对象。**不安全反序列化风险：**本函数会根据 `text` 的内容实例化类并调用构造函数。不可信输入可能导致机密泄露、服务端请求伪造（SSRF）或其他副作用。请把序列化内容视为可执行配置：它可为模型指定自定义端点、请求头或其他创建对象时使用的构造参数。只加载你自己生成或来自完全可信来源（例如自己的数据库）的数据。不要反序列化用户提供或从网络接收、未经独立验证的 JSON。

## 接口 {#interfaces}

### [`LoadOptions`](https://reference.langchain.com/javascript/langchain-core/load/LoadOptions) {#member-LoadOptions-0}

加载序列化 LangChain 对象的选项。
