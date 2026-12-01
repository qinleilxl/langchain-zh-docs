---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types"
title: "types"
qualifiedName: "langchain.agents.middleware.types"
descriptionZh: "用于中间件和智能体的类型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用于中间件和智能体的类型。

## 属性 {#properties}

- <span id="member-JumpTo-0"></span>[`JumpTo`](https://reference.langchain.com/python/langchain/agents/middleware/types/JumpTo)：中间件节点返回后可跳转到的目标。
- <span id="member-ResponseT-1"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)：表示结构化响应类型的类型变量；未指定时默认为 `Any`。
- <span id="member-OmitFromInput-2"></span>[`OmitFromInput`](https://reference.langchain.com/python/langchain/agents/middleware/types/OmitFromInput)：标记状态字段应从输入模式中排除的注解。
- <span id="member-OmitFromOutput-3"></span>[`OmitFromOutput`](https://reference.langchain.com/python/langchain/agents/middleware/types/OmitFromOutput)：标记状态字段应从输出模式中排除的注解。
- <span id="member-PrivateStateAttr-4"></span>[`PrivateStateAttr`](https://reference.langchain.com/python/langchain/agents/middleware/types/PrivateStateAttr)：标记状态字段仅供当前中间件内部使用的注解。
- <span id="member-StateT-5"></span>[`StateT`](https://reference.langchain.com/python/langchain/agents/middleware/types/StateT)：表示智能体状态的类型变量，以上界 `AgentState[Any]` 限定，也默认使用该类型。
- <span id="member-StateT_co-6"></span>[`StateT_co`](https://reference.langchain.com/python/langchain/agents/middleware/types/StateT_co)：表示智能体状态的协变类型变量，以上界 `AgentState[Any]` 限定，默认同为 `AgentState[Any]`。
- <span id="member-StateT_contra-7"></span>[`StateT_contra`](https://reference.langchain.com/python/langchain/agents/middleware/types/StateT_contra)：表示智能体状态的逆变类型变量，以上界 `AgentState[Any]` 限定。此声明不设置默认类型。
- <span id="member-CallableT-8"></span>[`CallableT`](https://reference.langchain.com/python/langchain/agents/middleware/types/CallableT)：表示任意可调用对象的类型变量，以 `Callable[..., Any]` 为上界。用于让钩子装饰器保留原函数的类型。

## 函数 {#functions}

- <span id="member-hook_config-0"></span>[`hook_config()`](https://reference.langchain.com/python/langchain/agents/middleware/types/hook_config)：用于配置中间件方法中钩子行为的装饰器。
- <span id="member-before_model-1"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/before_model)：把函数转换成中间件，在智能体每次调用模型前运行。
- <span id="member-after_model-2"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/after_model)：用函数动态创建带有 `after_model` 钩子的中间件的装饰器。
- <span id="member-before_agent-3"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/before_agent)：用函数动态创建带有 `before_agent` 钩子的中间件的装饰器。
- <span id="member-after_agent-4"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/after_agent)：用函数动态创建带有 `after_agent` 钩子的中间件的装饰器。
- <span id="member-dynamic_prompt-5"></span>[`dynamic_prompt()`](https://reference.langchain.com/python/langchain/agents/middleware/types/dynamic_prompt)：动态生成模型系统提示词的装饰器。
- <span id="member-wrap_model_call-6"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_model_call)：将函数转换为包装模型调用的中间件，方便修改请求、处理异常或加工响应。
- <span id="member-wrap_tool_call-7"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_tool_call)：由函数创建带 `wrap_tool_call` 钩子的中间件。

## 类 {#classes}

- <span id="member-ModelRequest-0"></span>[`ModelRequest`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest)：智能体发起模型调用时使用的请求信息。
- <span id="member-ModelResponse-1"></span>[`ModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelResponse)：模型执行结果，包含消息和可选的结构化输出。
- <span id="member-ExtendedModelResponse-2"></span>[`ExtendedModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ExtendedModelResponse)：将模型响应和可选的图状态更新合并为一个返回对象，供模型包装钩子使用。
- <span id="member-OmitFromSchema-3"></span>[`OmitFromSchema`](https://reference.langchain.com/python/langchain/agents/middleware/types/OmitFromSchema)：标记状态字段应从输入模式或输出模式中排除的注解。
- <span id="member-AgentState-4"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-InputAgentState-5"></span>[`InputAgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/InputAgentState)：智能体的输入状态模式。
- <span id="member-OutputAgentState-6"></span>[`OutputAgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/OutputAgentState)：智能体的输出状态模式。
- <span id="member-AgentMiddleware-7"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。

## 类型别名 {#type-aliases}

- <span id="member-ResponseFormat-0"></span>[`ResponseFormat`](https://reference.langchain.com/python/langchain/agents/structured_output/ResponseFormat)
- <span id="member-ModelCallResult-1"></span>[`ModelCallResult`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelCallResult)：模型调用处理器的返回类型。
