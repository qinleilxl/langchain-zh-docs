---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/agents/AgentActionMessageLog"
title: "AgentActionMessageLog"
qualifiedName: "langchain_core.agents.AgentActionMessageLog"
descriptionZh: "附带聊天消息日志的智能体动作。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/agents.py#L107"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

附带聊天消息日志的智能体动作。

它扩展了 [`AgentAction`](https://reference.langchain.com/python/langchain-core/agents/AgentAction)，在字符串日志之外保留模型原本生成的聊天消息，用于从智能体的视角还原对话历史。

## 签名 {#signature}

~~~python
AgentActionMessageLog(
    tool: str,
    tool_input: str | dict[Any, Any],
    log: str,
    *,
    type: Literal["AgentActionMessageLog"] = "AgentActionMessageLog",
    message_log: Sequence[BaseMessage],
) -> None
~~~

## 继承关系 {#extends}

[`AgentAction`](https://reference.langchain.com/python/langchain-core/agents/AgentAction)

## 参数 {#parameters}

- <span id="tool"></span>`tool`（`str`）：要执行的工具名称。
- <span id="tool_input"></span>`tool_input`（`str | dict[Any, Any]`）：传给该工具的字符串或字典。
- <span id="log"></span>`log`（`str`）：记录额外信息的文本。
- <span id="message_log"></span>`message_log`（`Sequence[BaseMessage]`）：用于还原对话历史的聊天消息序列，必须以关键字传入。

## 属性 {#properties}

- <span id="member-message_log-0"></span>[`message_log`](https://reference.langchain.com/python/langchain-core/agents/AgentActionMessageLog/message_log)：保留模型在解析工具调用前生成的聊天消息。
- <span id="member-type-1"></span>[`type`](https://reference.langchain.com/python/langchain-core/agents/AgentActionMessageLog/type)：序列化时区分带消息日志的智能体动作的类型字面量。

## 继承自 `AgentAction` {#inherited-agentaction}

- <span id="inherited-AgentAction-tool-0"></span>[`tool`](https://reference.langchain.com/python/langchain-core/agents/AgentAction/tool)：要执行的工具名称。
- <span id="inherited-AgentAction-tool_input-1"></span>[`tool_input`](https://reference.langchain.com/python/langchain-core/agents/AgentAction/tool_input)：调用工具时传入的输入。
- <span id="inherited-AgentAction-log-2"></span>[`log`](https://reference.langchain.com/python/langchain-core/agents/AgentAction/log)：记录该动作的额外信息。
- <span id="inherited-AgentAction-messages-3"></span>[`messages`](https://reference.langchain.com/python/langchain-core/agents/AgentAction/messages)：返回与该动作对应的消息。
- <span id="inherited-AgentAction-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/agents/AgentAction/is_lc_serializable)：声明此类支持 LangChain 序列化。
- <span id="inherited-AgentAction-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/agents/AgentAction/get_lc_namespace)：取得此类的 LangChain 序列化命名空间。

## 继承自 `Serializable` {#inherited-serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：将构造参数名映射到机密标识符。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：列出序列化时也应包含的额外属性。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)：Pydantic 模型的配置。
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：判断此类是否支持 LangChain 序列化。
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：返回 LangChain 对象的序列化命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回该类的唯一序列化标识。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象转换为 LangChain 的 JSON 序列化表示。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：返回表示此对象尚未实现序列化的结果。
