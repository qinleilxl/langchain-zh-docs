---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/agents"
title: "agents"
qualifiedName: "langchain_core.agents"
descriptionZh: "表示智能体动作、观察结果和最终返回值的结构定义。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/agents.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

表示智能体动作、观察结果和最终返回值的结构定义。

**兼容性：** 这些结构为向后兼容而保留。新智能体建议使用 [`langchain` 库](https://pypi.org/project/langchain/) 中更简单、灵活的接口。参见[构建智能体](https://docs.langchain.com/oss/python/langchain/agents)。

智能体使用语言模型决定要依次执行哪些动作。基本流程如下：

1. 智能体将提示交给模型，由模型决定下一步动作，例如调用某个工具。
2. 智能体执行动作并取得观察结果。
3. 智能体把观察结果交回模型，用来决定下一步。
4. 达到停止条件后，智能体返回最终结果。

旧版智能体本身的结构定义位于 `langchain.agents.agent`。

## 类 {#classes}

- <span id="member-Serializable-0"></span>[`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)：供 LangChain 对象实现序列化的基类。
- <span id="member-AIMessage-1"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)：由聊天模型生成的 AI 消息。
- <span id="member-BaseMessage-2"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：模型输入和输出所用的抽象消息基类。
- <span id="member-FunctionMessage-3"></span>[`FunctionMessage`](https://reference.langchain.com/python/langchain-core/messages/function/FunctionMessage)：把工具执行结果传回模型的旧版函数消息格式。
- <span id="member-HumanMessage-4"></span>[`HumanMessage`](https://reference.langchain.com/python/langchain-core/messages/human/HumanMessage)：由用户传给聊天模型的消息。
- <span id="member-AgentAction-5"></span>[`AgentAction`](https://reference.langchain.com/python/langchain-core/agents/AgentAction)：表示智能体请求执行的一个动作。
- <span id="member-AgentActionMessageLog-6"></span>[`AgentActionMessageLog`](https://reference.langchain.com/python/langchain-core/agents/AgentActionMessageLog)：附带聊天消息日志的智能体动作。
- <span id="member-AgentStep-7"></span>[`AgentStep`](https://reference.langchain.com/python/langchain-core/agents/AgentStep)：执行单个智能体动作后得到的结果。
- <span id="member-AgentFinish-8"></span>[`AgentFinish`](https://reference.langchain.com/python/langchain-core/agents/AgentFinish)：智能体达到停止条件时的最终返回值。
