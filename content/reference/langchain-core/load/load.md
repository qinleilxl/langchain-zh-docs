---
title: "load"
kind: "module"
descriptionZh: "从 JSON 字符串或已解析的值还原 LangChain 对象。"
qualifiedName: "langchain_core.load.load"
source: "https://reference.langchain.com/python/langchain-core/load/load"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/load.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

从 JSON 字符串或已解析的值还原 LangChain 对象。

## 工作原理 {#how-it-works}

每个 `Serializable` 对象都有唯一的类路径标识符，是由模块路径和类名组成的字符串列表。例如：

- `AIMessage`：`["langchain_core", "messages", "ai", "AIMessage"]`
- `ChatPromptTemplate`：`["langchain_core", "prompts", "chat", "ChatPromptTemplate"]`

反序列化时会检查 JSON 中 `id` 字段的类路径是否在允许名单中；未列出的类会触发 `ValueError`。导入模块前，还会验证导入路径是否属于可信命名空间。

## 威胁模型 {#threat-model}

序列化数据跨越了信任边界。它可以包含影响运行时行为的对象和构造参数，例如模型名称和自定义连接配置。应把这些数据当作可影响程序执行的配置，而不是普通文本。

**安全警告：不要将不可信输入传给 `load()` 或 `loads()`。** 如果必须处理不可信的聊天消息数据，只允许初始化时不执行额外逻辑的类型，例如使用 `allowed_objects='messages'` 或明确列出所需的消息类。同时保持 `secrets_from_env=False`。

**允许名单不是沙箱。** 反序列化会调用允许类的 `__init__` 和校验器；若初始化过程涉及网络、文件或环境变量访问，这些操作仍会发生。允许名单只约束可实例化的类，不限制传给构造函数的关键字参数。模型的自定义端点等配置会按数据记录还原，因此不可信配置可能导致服务端请求伪造（SSRF）。请只反序列化来自可信来源的完整配置。

`allowed_objects` 控制可反序列化的类：

- **显式列出类**：只允许指定的类。必须处理不可信的聊天消息数据时，只列出所需的消息类。
- **`'messages'`**：仅允许受支持的聊天消息类，例如 `AIMessage` 和 `HumanMessage`。
- **`'core'`（当前默认）**：允许序列化映射中实现在 `langchain_core` 的类，包括消息、文档和提示模板；不适用于不可信数据。
- **`'all'`**：允许映射中的所有类，包括合作方的聊天模型和 LLM；不适用于不可信数据。

### 最佳实践 {#best-practices}

- 将 `allowed_objects` 限制到完成任务所需的最小范围。`'core'` 和 `'all'` 仅适用于可信来源提供的完整数据及其中的配置。
- 将 `secrets_from_env` 保持为 `False`（默认值）。不可信的序列化数据可能导致环境变量泄露。
- 使用 `secrets_map` 时，只提供要还原的对象实际需要的密钥。

### 通过转义防止注入 {#injection-protection-escape-based}

序列化会把含有 `'lc'` 键的普通字典包在 `{"__lc_escaped__": {...}}` 中。还原时会拆除这一层，并将其中的内容当作普通字典原样返回，不会实例化为 LangChain 对象。由 `Serializable.to_json()` 生成的序列化记录不会接受这层转义。转义可以区分正常序列化流程中的用户数据与对象记录，但不能替代对输入和配置来源的信任判断。

## 示例 {#examples}

以下上游示例中的 `data` 应来自可信来源。第一种写法使用默认范围；第二种写法将范围限定为需要的类。

~~~python
from langchain_core.load import load
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.messages import AIMessage, HumanMessage

# Use default allowlist (classes from mappings) - recommended
obj = load(data)

# Allow only specific classes (most restrictive)
obj = load(
    data,
    allowed_objects=[
        ChatPromptTemplate,
        AIMessage,
        HumanMessage,
    ],
)
~~~

## 属性 {#properties}

- <span id="member-OLD_CORE_NAMESPACES_MAPPING-0"></span>[`OLD_CORE_NAMESPACES_MAPPING`](https://reference.langchain.com/python/langchain-core/load/mapping/OLD_CORE_NAMESPACES_MAPPING)：兼容旧版 LangChain Core 命名空间的序列化映射。
- <span id="member-SERIALIZABLE_MAPPING-1"></span>[`SERIALIZABLE_MAPPING`](https://reference.langchain.com/python/langchain-core/load/mapping/SERIALIZABLE_MAPPING)：从序列化类路径到实际导入路径的映射。
- <span id="member-DEFAULT_NAMESPACES-2"></span>[`DEFAULT_NAMESPACES`](https://reference.langchain.com/python/langchain-core/load/load/DEFAULT_NAMESPACES)：默认受信任的顶层命名空间列表。
- <span id="member-DISALLOW_LOAD_FROM_PATH-3"></span>[`DISALLOW_LOAD_FROM_PATH`](https://reference.langchain.com/python/langchain-core/load/load/DISALLOW_LOAD_FROM_PATH)：不允许仅按记录中的路径导入的命名空间。
- <span id="member-ALL_SERIALIZABLE_MAPPINGS-4"></span>[`ALL_SERIALIZABLE_MAPPINGS`](https://reference.langchain.com/python/langchain-core/load/load/ALL_SERIALIZABLE_MAPPINGS)：当前反序列化逻辑使用的合并映射。
- <span id="member-AllowedObject-5"></span>[`AllowedObject`](https://reference.langchain.com/python/langchain-core/load/load/AllowedObject)：反序列化允许名单所用的类类型别名。
- <span id="member-InitValidator-6"></span>[`InitValidator`](https://reference.langchain.com/python/langchain-core/load/load/InitValidator)：反序列化时校验构造关键字参数的回调类型。

## 函数 {#functions}

- <span id="member-beta-0"></span>[`beta`](https://reference.langchain.com/python/langchain-core/_api/beta_decorator/beta)：将函数、类或属性标记为 Beta 的装饰器。
- <span id="member-warn_deprecated-1"></span>[`warn_deprecated`](https://reference.langchain.com/python/langchain-core/_api/deprecation/warn_deprecated)：发出格式统一的弃用警告。
- <span id="member-default_init_validator-2"></span>[`default_init_validator`](https://reference.langchain.com/python/langchain-core/load/load/default_init_validator)：反序列化时阻止 Jinja2 模板的默认校验函数。
- <span id="member-loads-3"></span>[`loads`](https://reference.langchain.com/python/langchain-core/load/load/loads)：从 JSON 字符串还原 LangChain 对象。
- <span id="member-load-4"></span>[`load`](https://reference.langchain.com/python/langchain-core/load/load/load)：从已解析的 JSON 值还原 LangChain 对象。

## 类 {#classes}

- <span id="member-Serializable-0"></span>[`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)：LangChain 可序列化对象的基类。
- <span id="member-Reviver-1"></span>[`Reviver`](https://reference.langchain.com/python/langchain-core/load/load/Reviver)：从 JSON 反序列化记录还原 LangChain 对象的可调用对象。
