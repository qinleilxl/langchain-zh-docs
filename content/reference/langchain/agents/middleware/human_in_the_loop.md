---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop"
title: "human_in_the_loop"
qualifiedName: "langchain.agents.middleware.human_in_the_loop"
descriptionZh: "人工参与审查（HITL）中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

人工参与审查（HITL）中间件。

## 属性 {#properties}

- <span id="member-PrivateStateAttr-0"></span>[`PrivateStateAttr`](https://reference.langchain.com/python/langchain/agents/middleware/types/PrivateStateAttr)："标记状态字段仅供当前中间件内部使用的注解。"
- <span id="member-ResponseT-1"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)："表示结构化响应类型的类型变量；未指定时默认为 `Any`。"
- <span id="member-StateT-2"></span>[`StateT`](https://reference.langchain.com/python/langchain/agents/middleware/types/StateT)："表示智能体状态的类型变量，以上界 `AgentState[Any]` 限定，也默认使用该类型。"
- <span id="member-DecisionType-3"></span>[`DecisionType`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/DecisionType)：人工决定的标记，可取 `"approve"`、`"edit"`、`"reject"` 或 `"respond"`。
- <span id="member-InterruptMode-4"></span>[`InterruptMode`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/InterruptMode)：HITL 的暂停方式：每轮模型交互中断一次（`batched`），或每个需要审查的工具调用单独中断。

## 类 {#classes}

- <span id="member-AgentMiddleware-0"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-1"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-Action-2"></span>[`Action`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/Action)：表示一个操作，包含名称和参数。
- <span id="member-ActionRequest-3"></span>[`ActionRequest`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ActionRequest)：表示一个操作请求，包含名称、参数和说明。
- <span id="member-ReviewConfig-4"></span>[`ReviewConfig`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ReviewConfig)：审查 HITL 请求所用的策略。
- <span id="member-HITLRequest-5"></span>[`HITLRequest`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HITLRequest)：批量人工审核中断的数据结构，包含待审核的工具动作及其审核规则。
- <span id="member-ApproveDecision-6"></span>[`ApproveDecision`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ApproveDecision)：人工批准操作时的响应。
- <span id="member-EditDecision-7"></span>[`EditDecision`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/EditDecision)：人工编辑操作时的响应。
- <span id="member-RejectDecision-8"></span>[`RejectDecision`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/RejectDecision)：人工拒绝操作时的响应。
- <span id="member-RespondDecision-9"></span>[`RespondDecision`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/RespondDecision)：人工代替工具作答并跳过执行时的响应。
- <span id="member-ToolApprovalRequest-10"></span>[`ToolApprovalRequest`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ToolApprovalRequest)：在 `per_call` 模式下，每个需要审查的工具调用都会触发一次中断，此类型即为中断值。
- <span id="member-HITLResponse-11"></span>[`HITLResponse`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HITLResponse)：对 `HITLRequest` 的响应数据。
- <span id="member-InterruptOnConfig-12"></span>[`InterruptOnConfig`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/InterruptOnConfig)：需要人工参与的操作所用的配置。
- <span id="member-HumanInTheLoopMiddleware-13"></span>[`HumanInTheLoopMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HumanInTheLoopMiddleware)：暂停智能体，在指定工具调用执行前等待人工复核。

## 类型别名 {#type-aliases}

- <span id="member-Decision-0"></span>[`Decision`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/Decision)：人工决定的联合类型，包括批准、编辑、拒绝和代答。
