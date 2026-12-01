---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/agents/AgentStep"
title: "AgentStep"
qualifiedName: "langchain_core.agents.AgentStep"
descriptionZh: "执行单个智能体动作后得到的结果。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/agents.py#L133"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

执行单个智能体动作后得到的结果。

它将已执行的 `action` 与观察结果 `observation` 保存在一起，并可把观察结果转换成智能体后续可用的消息。

## 签名 {#signature}

~~~python
AgentStep(
    *,
    action: AgentAction,
    observation: Any,
) -> None
~~~

## 继承关系 {#extends}

[`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)

## 参数 {#parameters}

- <span id="action"></span>`action`（`AgentAction`）：已执行的智能体动作。
- <span id="observation"></span>`observation`（`Any`）：该动作的观察结果，可为任意类型。

## 属性 {#properties}

- <span id="member-action-0"></span>[`action`](https://reference.langchain.com/python/langchain-core/agents/AgentStep/action)：此步骤实际执行的智能体动作。
- <span id="member-observation-1"></span>[`observation`](https://reference.langchain.com/python/langchain-core/agents/AgentStep/observation)：执行该智能体动作后得到的观察结果。
- <span id="member-messages-2"></span>[`messages`](https://reference.langchain.com/python/langchain-core/agents/AgentStep/messages)：把当前步骤的观察结果表示为消息。

## 继承自 `Serializable` {#inherited-serializable}

- <span id="inherited-Serializable-lc_secrets-0"></span>[`lc_secrets`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_secrets)：将构造参数名映射到机密标识符。
- <span id="inherited-Serializable-lc_attributes-1"></span>[`lc_attributes`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_attributes)：列出序列化时也应包含的额外属性。
- <span id="inherited-Serializable-model_config-2"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/model_config)：Pydantic 模型的配置。
- <span id="inherited-Serializable-is_lc_serializable-0"></span>[`is_lc_serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/is_lc_serializable)：判断此类是否支持 LangChain 序列化。
- <span id="inherited-Serializable-get_lc_namespace-1"></span>[`get_lc_namespace`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/get_lc_namespace)：返回 LangChain 对象的序列化命名空间。
- <span id="inherited-Serializable-lc_id-2"></span>[`lc_id`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id)：返回该类的唯一序列化标识。
- <span id="inherited-Serializable-to_json-3"></span>[`to_json`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json)：将对象转换为 LangChain 的 JSON 序列化表示。
- <span id="inherited-Serializable-to_json_not_implemented-4"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/to_json_not_implemented)：返回表示此对象尚未实现序列化的结果。
