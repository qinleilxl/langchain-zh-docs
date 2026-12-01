---
source: https://reference.langchain.com/javascript/langchain/index
title: index
kind: module
status: translated
version: 1.6.6
sourceDate: 2026-11-14
since: 1.1
qualifiedName: "langchain"
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
descriptionZh: 列出 langchain 入口导出的函数、类型和其他 API。
---

列出 langchain 入口导出的函数、类型和其他 API。

主入口导出构建智能体所需的模型、消息、工具及中间件。它对应包名 `langchain`。 下列按类别列出上游导出。点名称查看条目的完整说明、签名与示例。

## 导入 {#signature}

```typescript
import { ... } from "langchain";
```

示例中的 `...` 为占位符，请替换为要导入的具体标识符。

## 函数 {#functions}

- <span id="member-anthropicPromptCachingMiddleware-0"></span>[`anthropicPromptCachingMiddleware`](https://reference.langchain.com/javascript/langchain/index/anthropicPromptCachingMiddleware)：为 Anthropic 模型启用提示词缓存。
  - <span id="how-it-works"></span>[工作方式](https://reference.langchain.com/javascript/langchain/index/anthropicPromptCachingMiddleware#how-it-works)
  - <span id="benefits"></span>[优点](https://reference.langchain.com/javascript/langchain/index/anthropicPromptCachingMiddleware#benefits)
- <span id="member-applyStrategy-1"></span>[`applyStrategy`](https://reference.langchain.com/javascript/langchain/index/applyStrategy)
- <span id="member-autoModeMiddleware-2"></span>[`autoModeMiddleware`](https://reference.langchain.com/javascript/langchain/index/autoModeMiddleware)
- <span id="member-bedrockPromptCachingMiddleware-3"></span>[`bedrockPromptCachingMiddleware`](https://reference.langchain.com/javascript/langchain/index/bedrockPromptCachingMiddleware)：为 AWS Bedrock Converse 模型启用提示词缓存。
- <span id="member-context-4"></span>[`context`](https://reference.langchain.com/javascript/langchain/index/context)
- <span id="member-contextEditingMiddleware-5"></span>[`contextEditingMiddleware`](https://reference.langchain.com/javascript/langchain/index/contextEditingMiddleware)：达到 token 阈值时清理旧工具结果以控制上下文长度。
  - <span id="basic-usage"></span>[基本用法](https://reference.langchain.com/javascript/langchain/index/contextEditingMiddleware#basic-usage)
- <span id="member-countTokensApproximately-6"></span>[`countTokensApproximately`](https://reference.langchain.com/javascript/langchain/index/countTokensApproximately)：根据字符数估算 token 用量，也可计入工具 schema。
- <span id="member-createAgent-7"></span>[`createAgent`](https://reference.langchain.com/javascript/langchain/index/createAgent)：创建一个将语言模型、工具和中间件组合在一起的 ReAct 智能体。
  - <span id="core-components"></span>[核心组件](https://reference.langchain.com/javascript/langchain/index/createAgent#core-components)
  - <span id="model"></span>[模型](https://reference.langchain.com/javascript/langchain/index/createAgent#model)
  - <span id="tools"></span>[工具](https://reference.langchain.com/javascript/langchain/index/createAgent#tools)
  - <span id="prompt"></span>[提示词](https://reference.langchain.com/javascript/langchain/index/createAgent#prompt)
  - <span id="middleware"></span>[中间件](https://reference.langchain.com/javascript/langchain/index/createAgent#middleware)
  - <span id="advanced-features"></span>[进阶功能](https://reference.langchain.com/javascript/langchain/index/createAgent#advanced-features)
- <span id="member-createMiddleware-8"></span>[`createMiddleware`](https://reference.langchain.com/javascript/langchain/index/createMiddleware)：创建中间件实例，并从配置自动推导 schema 和相关类型。
- <span id="member-createSubagentTransformer-9"></span>[`createSubagentTransformer`](https://reference.langchain.com/javascript/langchain/index/createSubagentTransformer)：在 `run.subagents` 中提供具名子智能体的类型化流。
- <span id="member-createToolCallTransformer-10"></span>[`createToolCallTransformer`](https://reference.langchain.com/javascript/langchain/index/createToolCallTransformer)：将工具事件归并为对应的工具调用流。
- <span id="member-detectCreditCard-11"></span>[`detectCreditCard`](https://reference.langchain.com/javascript/langchain/index/detectCreditCard)
- <span id="member-detectEmail-12"></span>[`detectEmail`](https://reference.langchain.com/javascript/langchain/index/detectEmail)
- <span id="member-detectIP-13"></span>[`detectIP`](https://reference.langchain.com/javascript/langchain/index/detectIP)
- <span id="member-detectMacAddress-14"></span>[`detectMacAddress`](https://reference.langchain.com/javascript/langchain/index/detectMacAddress)
- <span id="member-detectUrl-15"></span>[`detectUrl`](https://reference.langchain.com/javascript/langchain/index/detectUrl)
- <span id="member-dynamicSystemPromptMiddleware-16"></span>[`dynamicSystemPromptMiddleware`](https://reference.langchain.com/javascript/langchain/index/dynamicSystemPromptMiddleware)：在每次模型调用前根据当前状态或上下文设置系统提示词。
- <span id="member-fakeModel-17"></span>[`fakeModel`](https://reference.langchain.com/javascript/langchain/index/fakeModel)
- <span id="member-filterMessages-18"></span>[`filterMessages`](https://reference.langchain.com/javascript/langchain/index/filterMessages)
- <span id="member-humanInTheLoopMiddleware-19"></span>[`humanInTheLoopMiddleware`](https://reference.langchain.com/javascript/langchain/index/humanInTheLoopMiddleware)：指定哪些工具调用需要人工批准。
  - <span id="features"></span>[功能](https://reference.langchain.com/javascript/langchain/index/humanInTheLoopMiddleware#features)
  - <span id="decision-types"></span>[决策类型](https://reference.langchain.com/javascript/langchain/index/humanInTheLoopMiddleware#decision-types)
- <span id="member-isToolApprovalInterrupt-20"></span>[`isToolApprovalInterrupt`](https://reference.langchain.com/javascript/langchain/index/isToolApprovalInterrupt)：识别按单次工具调用发出的审批中断。
- <span id="member-llmToolSelectorMiddleware-21"></span>[`llmToolSelectorMiddleware`](https://reference.langchain.com/javascript/langchain/index/llmToolSelectorMiddleware)：用语言模型筛选与请求相关的工具。
- <span id="member-modelCallLimitMiddleware-22"></span>[`modelCallLimitMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelCallLimitMiddleware)：限制每次运行或整个会话线程的模型调用次数。
  - <span id="use-cases"></span>[适用场景](https://reference.langchain.com/javascript/langchain/index/modelCallLimitMiddleware#use-cases)
- <span id="member-modelFallbackMiddleware-23"></span>[`modelFallbackMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelFallbackMiddleware)：模型调用失败时按顺序尝试备选模型。
- <span id="member-modelRefusalMiddleware-24"></span>[`modelRefusalMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelRefusalMiddleware)
- <span id="member-modelRetryMiddleware-25"></span>[`modelRetryMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelRetryMiddleware)：为失败的模型调用配置重试。
- <span id="member-modelRouterMiddleware-26"></span>[`modelRouterMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelRouterMiddleware)：根据请求内容将本次调用路由至合适的模型。
- <span id="member-openAIAutoModeMiddleware-27"></span>[`openAIAutoModeMiddleware`](https://reference.langchain.com/javascript/langchain/index/openAIAutoModeMiddleware)
- <span id="member-openAIModelRouterMiddleware-28"></span>[`openAIModelRouterMiddleware`](https://reference.langchain.com/javascript/langchain/index/openAIModelRouterMiddleware)
- <span id="member-openAIModerationMiddleware-29"></span>[`openAIModerationMiddleware`](https://reference.langchain.com/javascript/langchain/index/openAIModerationMiddleware)
- <span id="member-piiMiddleware-30"></span>[`piiMiddleware`](https://reference.langchain.com/javascript/langchain/index/piiMiddleware)：在消息中识别并处理个人身份信息。
- <span id="member-providerStrategy-31"></span>[`providerStrategy`](https://reference.langchain.com/javascript/langchain/index/providerStrategy)：用提供商原生能力产生结构化输出。
- <span id="member-providerToolSearchMiddleware-32"></span>[`providerToolSearchMiddleware`](https://reference.langchain.com/javascript/langchain/index/providerToolSearchMiddleware)
- <span id="member-resolveRedactionRule-33"></span>[`resolveRedactionRule`](https://reference.langchain.com/javascript/langchain/index/resolveRedactionRule)
- <span id="member-summarizationMiddleware-34"></span>[`summarizationMiddleware`](https://reference.langchain.com/javascript/langchain/index/summarizationMiddleware)：在消息历史过长时生成摘要。
- <span id="member-todoListMiddleware-35"></span>[`todoListMiddleware`](https://reference.langchain.com/javascript/langchain/index/todoListMiddleware)：让智能体维护多步骤任务的待办清单。
- <span id="member-toolCallLimitMiddleware-36"></span>[`toolCallLimitMiddleware`](https://reference.langchain.com/javascript/langchain/index/toolCallLimitMiddleware)：限制工具调用次数。
- <span id="member-toolEmulatorMiddleware-37"></span>[`toolEmulatorMiddleware`](https://reference.langchain.com/javascript/langchain/index/toolEmulatorMiddleware)
- <span id="member-toolErrorMiddleware-38"></span>[`toolErrorMiddleware`](https://reference.langchain.com/javascript/langchain/index/toolErrorMiddleware)：统一处理工具执行错误。
- <span id="member-toolRetryMiddleware-39"></span>[`toolRetryMiddleware`](https://reference.langchain.com/javascript/langchain/index/toolRetryMiddleware)：为失败的工具调用配置重试。
- <span id="member-toolStrategy-40"></span>[`toolStrategy`](https://reference.langchain.com/javascript/langchain/index/toolStrategy)：通过工具调用取得结构化输出。
- <span id="member-trimMessages-41"></span>[`trimMessages`](https://reference.langchain.com/javascript/langchain/index/trimMessages)
- <span id="member-initChatModel-42"></span>[`initChatModel`](https://reference.langchain.com/javascript/langchain/index/initChatModel)
- <span id="member-piiRedactionMiddleware-43"></span>[`piiRedactionMiddleware`](https://reference.langchain.com/javascript/langchain/index/piiRedactionMiddleware)：按规则遮盖请求或响应中的个人身份信息。
  - <span id="mechanism"></span>[机制](https://reference.langchain.com/javascript/langchain/index/piiRedactionMiddleware#mechanism)
  - <span id="request-phase-wrapmodelcall"></span>[请求阶段（wrapModelCall）](https://reference.langchain.com/javascript/langchain/index/piiRedactionMiddleware#request-phase-wrapmodelcall)
  - <span id="response-phase-aftermodel"></span>[响应阶段（afterModel）](https://reference.langchain.com/javascript/langchain/index/piiRedactionMiddleware#response-phase-aftermodel)
  - <span id="data-flow"></span>[数据流](https://reference.langchain.com/javascript/langchain/index/piiRedactionMiddleware#data-flow)
  - <span id="limitations"></span>[限制](https://reference.langchain.com/javascript/langchain/index/piiRedactionMiddleware#limitations)

## 类 {#classes}

- <span id="member-AIMessage-0"></span>[`AIMessage`](https://reference.langchain.com/javascript/langchain/index/AIMessage)
- <span id="member-AIMessageChunk-1"></span>[`AIMessageChunk`](https://reference.langchain.com/javascript/langchain/index/AIMessageChunk)
- <span id="member-BaseMessage-2"></span>[`BaseMessage`](https://reference.langchain.com/javascript/langchain/index/BaseMessage)
- <span id="member-BaseMessageChunk-3"></span>[`BaseMessageChunk`](https://reference.langchain.com/javascript/langchain/index/BaseMessageChunk)
- <span id="member-ClearToolUsesEdit-4"></span>[`ClearToolUsesEdit`](https://reference.langchain.com/javascript/langchain/index/ClearToolUsesEdit)
- <span id="member-Document-5"></span>[`Document`](https://reference.langchain.com/javascript/langchain/index/Document)
- <span id="member-DynamicStructuredTool-6"></span>[`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain/index/DynamicStructuredTool)
- <span id="member-DynamicTool-7"></span>[`DynamicTool`](https://reference.langchain.com/javascript/langchain/index/DynamicTool)
- <span id="member-FakeToolCallingModel-8"></span>[`FakeToolCallingModel`](https://reference.langchain.com/javascript/langchain/index/FakeToolCallingModel)
- <span id="member-HumanMessage-9"></span>[`HumanMessage`](https://reference.langchain.com/javascript/langchain/index/HumanMessage)
- <span id="member-HumanMessageChunk-10"></span>[`HumanMessageChunk`](https://reference.langchain.com/javascript/langchain/index/HumanMessageChunk)
- <span id="member-InMemoryStore-11"></span>[`InMemoryStore`](https://reference.langchain.com/javascript/langchain/index/InMemoryStore)
- <span id="member-MiddlewareError-12"></span>[`MiddlewareError`](https://reference.langchain.com/javascript/langchain/index/MiddlewareError)
- <span id="member-MultipleStructuredOutputsError-13"></span>[`MultipleStructuredOutputsError`](https://reference.langchain.com/javascript/langchain/index/MultipleStructuredOutputsError)：表示单次响应意外生成了多项结构化输出。
- <span id="member-MultipleToolsBoundError-14"></span>[`MultipleToolsBoundError`](https://reference.langchain.com/javascript/langchain/index/MultipleToolsBoundError)：表示传给智能体的模型已预先绑定工具。
- <span id="member-PIIDetectionError-15"></span>[`PIIDetectionError`](https://reference.langchain.com/javascript/langchain/index/PIIDetectionError)
- <span id="member-ProviderStrategy-16"></span>[`ProviderStrategy`](https://reference.langchain.com/javascript/langchain/index/ProviderStrategy)：表示提供商原生的结构化输出策略。
- <span id="member-StructuredOutputParsingError-17"></span>[`StructuredOutputParsingError`](https://reference.langchain.com/javascript/langchain/index/StructuredOutputParsingError)：表示结构化输出解析或校验失败。
- <span id="member-StructuredTool-18"></span>[`StructuredTool`](https://reference.langchain.com/javascript/langchain/index/StructuredTool)
- <span id="member-SystemMessage-19"></span>[`SystemMessage`](https://reference.langchain.com/javascript/langchain/index/SystemMessage)
- <span id="member-SystemMessageChunk-20"></span>[`SystemMessageChunk`](https://reference.langchain.com/javascript/langchain/index/SystemMessageChunk)
- <span id="member-Tool-21"></span>[`Tool`](https://reference.langchain.com/javascript/langchain/index/Tool)
- <span id="member-ToolCallLimitExceededError-22"></span>[`ToolCallLimitExceededError`](https://reference.langchain.com/javascript/langchain/index/ToolCallLimitExceededError)
- <span id="member-ToolInvocationError-23"></span>[`ToolInvocationError`](https://reference.langchain.com/javascript/langchain/index/ToolInvocationError)
- <span id="member-ToolMessage-24"></span>[`ToolMessage`](https://reference.langchain.com/javascript/langchain/index/ToolMessage)
- <span id="member-ToolMessageChunk-25"></span>[`ToolMessageChunk`](https://reference.langchain.com/javascript/langchain/index/ToolMessageChunk)
- <span id="member-ToolStrategy-26"></span>[`ToolStrategy`](https://reference.langchain.com/javascript/langchain/index/ToolStrategy)：表示使用工具调用的结构化输出策略。

## 接口 {#interfaces}

- <span id="member-Action-0"></span>[`Action`](https://reference.langchain.com/javascript/langchain/index/Action)
- <span id="member-ActionRequest-1"></span>[`ActionRequest`](https://reference.langchain.com/javascript/langchain/index/ActionRequest)
- <span id="member-AgentMiddleware-2"></span>[`AgentMiddleware`](https://reference.langchain.com/javascript/langchain/index/AgentMiddleware)：定义可接入智能体执行流程的中间件。
- <span id="member-AgentTypeConfig-3"></span>[`AgentTypeConfig`](https://reference.langchain.com/javascript/langchain/index/AgentTypeConfig)：在一个接口中汇总智能体的泛型配置。
- <span id="member-ApproveDecision-4"></span>[`ApproveDecision`](https://reference.langchain.com/javascript/langchain/index/ApproveDecision)
- <span id="member-AutoModeMiddlewareConfig-5"></span>[`AutoModeMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/AutoModeMiddlewareConfig)
- <span id="member-BuiltInState-6"></span>[`BuiltInState`](https://reference.langchain.com/javascript/langchain/index/BuiltInState)：保存智能体的内置状态，包括消息、中断和可选的跳转目标。
- <span id="member-ClearToolUsesEditConfig-7"></span>[`ClearToolUsesEditConfig`](https://reference.langchain.com/javascript/langchain/index/ClearToolUsesEditConfig)
- <span id="member-ContentBlock-8"></span>[`ContentBlock`](https://reference.langchain.com/javascript/langchain/index/ContentBlock)
- <span id="member-ContextEdit-9"></span>[`ContextEdit`](https://reference.langchain.com/javascript/langchain/index/ContextEdit)
- <span id="member-ContextEditingMiddlewareConfig-10"></span>[`ContextEditingMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ContextEditingMiddlewareConfig)
- <span id="member-DefaultAgentTypeConfig-11"></span>[`DefaultAgentTypeConfig`](https://reference.langchain.com/javascript/langchain/index/DefaultAgentTypeConfig)：为未显式提供类型参数的智能体定义默认类型。
- <span id="member-DocumentInput-12"></span>[`DocumentInput`](https://reference.langchain.com/javascript/langchain/index/DocumentInput)
- <span id="member-EditDecision-13"></span>[`EditDecision`](https://reference.langchain.com/javascript/langchain/index/EditDecision)
- <span id="member-ExecutedToolCall-14"></span>[`ExecutedToolCall`](https://reference.langchain.com/javascript/langchain/index/ExecutedToolCall)
- <span id="member-HITLRequest-15"></span>[`HITLRequest`](https://reference.langchain.com/javascript/langchain/index/HITLRequest)
- <span id="member-HITLResponse-16"></span>[`HITLResponse`](https://reference.langchain.com/javascript/langchain/index/HITLResponse)
- <span id="member-Interrupt-17"></span>[`Interrupt`](https://reference.langchain.com/javascript/langchain/index/Interrupt)
- <span id="member-LangChainMatchers-18"></span>[`LangChainMatchers`](https://reference.langchain.com/javascript/langchain/index/LangChainMatchers)
- <span id="member-MiddlewareTypeConfig-19"></span>[`MiddlewareTypeConfig`](https://reference.langchain.com/javascript/langchain/index/MiddlewareTypeConfig)：在一个接口中汇总中间件所需的泛型配置。
- <span id="member-ModelChoice-20"></span>[`ModelChoice`](https://reference.langchain.com/javascript/langchain/index/ModelChoice)
- <span id="member-ModelRequest-21"></span>[`ModelRequest`](https://reference.langchain.com/javascript/langchain/index/ModelRequest)：表示模型调用包装钩子收到的本次请求。
- <span id="member-ModelRouterMiddlewareConfig-22"></span>[`ModelRouterMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ModelRouterMiddlewareConfig)
- <span id="member-OpenAIAutoModeMiddlewareOptions-23"></span>[`OpenAIAutoModeMiddlewareOptions`](https://reference.langchain.com/javascript/langchain/index/OpenAIAutoModeMiddlewareOptions)
- <span id="member-OpenAIDecisionsLike-24"></span>[`OpenAIDecisionsLike`](https://reference.langchain.com/javascript/langchain/index/OpenAIDecisionsLike)
- <span id="member-OpenAIModelRouterMiddlewareOptions-25"></span>[`OpenAIModelRouterMiddlewareOptions`](https://reference.langchain.com/javascript/langchain/index/OpenAIModelRouterMiddlewareOptions)
- <span id="member-OpenAIModerationMiddlewareOptions-26"></span>[`OpenAIModerationMiddlewareOptions`](https://reference.langchain.com/javascript/langchain/index/OpenAIModerationMiddlewareOptions)
- <span id="member-PIIMatch-27"></span>[`PIIMatch`](https://reference.langchain.com/javascript/langchain/index/PIIMatch)
- <span id="member-ReactAgent-28"></span>[`ReactAgent`](https://reference.langchain.com/javascript/langchain/index/ReactAgent)：封装将语言模型、工具和中间件组合起来的 ReAct 智能体。
- <span id="member-RedactionRuleConfig-29"></span>[`RedactionRuleConfig`](https://reference.langchain.com/javascript/langchain/index/RedactionRuleConfig)
- <span id="member-RejectDecision-30"></span>[`RejectDecision`](https://reference.langchain.com/javascript/langchain/index/RejectDecision)
- <span id="member-ResolvedRedactionRule-31"></span>[`ResolvedRedactionRule`](https://reference.langchain.com/javascript/langchain/index/ResolvedRedactionRule)
- <span id="member-RespondDecision-32"></span>[`RespondDecision`](https://reference.langchain.com/javascript/langchain/index/RespondDecision)
- <span id="member-ReviewConfig-33"></span>[`ReviewConfig`](https://reference.langchain.com/javascript/langchain/index/ReviewConfig)
- <span id="member-SubagentRunStream-34"></span>[`SubagentRunStream`](https://reference.langchain.com/javascript/langchain/index/SubagentRunStream)
- <span id="member-TodoListMiddlewareOptions-35"></span>[`TodoListMiddlewareOptions`](https://reference.langchain.com/javascript/langchain/index/TodoListMiddlewareOptions)
- <span id="member-ToolCall-36"></span>[`ToolCall`](https://reference.langchain.com/javascript/langchain/index/ToolCall)
- <span id="member-ToolCallRequest-37"></span>[`ToolCallRequest`](https://reference.langchain.com/javascript/langchain/index/ToolCallRequest)：表示 `wrapToolCall` 钩子收到的一次工具调用请求。
- <span id="member-ToolEmulatorOptions-38"></span>[`ToolEmulatorOptions`](https://reference.langchain.com/javascript/langchain/index/ToolEmulatorOptions)
- <span id="member-ToolErrorMiddlewareConfig-39"></span>[`ToolErrorMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ToolErrorMiddlewareConfig)
- <span id="member-ToolResult-40"></span>[`ToolResult`](https://reference.langchain.com/javascript/langchain/index/ToolResult)
- <span id="member-TypedToolStrategy-41"></span>[`TypedToolStrategy`](https://reference.langchain.com/javascript/langchain/index/TypedToolStrategy)：为工具策略保留从 schema 推导的输出类型。

## 类型别名 {#type-aliases}

- <span id="member-AfterAgentHook-0"></span>[`AfterAgentHook`](https://reference.langchain.com/javascript/langchain/index/AfterAgentHook)：定义 `afterAgent` 生命周期钩子的类型。
- <span id="member-AfterModelHook-1"></span>[`AfterModelHook`](https://reference.langchain.com/javascript/langchain/index/AfterModelHook)：定义 `afterModel` 生命周期钩子的类型。
- <span id="member-AgentRunStream-2"></span>[`AgentRunStream`](https://reference.langchain.com/javascript/langchain/index/AgentRunStream)
- <span id="member-AnyAgentMiddleware-3"></span>[`AnyAgentMiddleware`](https://reference.langchain.com/javascript/langchain/index/AnyAgentMiddleware)：为智能体配置中的中间件数组提供通用类型。
- <span id="member-AnyAnnotationRoot-4"></span>[`AnyAnnotationRoot`](https://reference.langchain.com/javascript/langchain/index/AnyAnnotationRoot)
- <span id="member-BedrockConversePromptCachingMiddlewareConfig-5"></span>[`BedrockConversePromptCachingMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/BedrockConversePromptCachingMiddlewareConfig)
- <span id="member-BeforeAgentHook-6"></span>[`BeforeAgentHook`](https://reference.langchain.com/javascript/langchain/index/BeforeAgentHook)：定义 `beforeAgent` 生命周期钩子的类型。
- <span id="member-BeforeModelHook-7"></span>[`BeforeModelHook`](https://reference.langchain.com/javascript/langchain/index/BeforeModelHook)：定义 `beforeModel` 生命周期钩子的类型。
- <span id="member-BuiltInPIIType-8"></span>[`BuiltInPIIType`](https://reference.langchain.com/javascript/langchain/index/BuiltInPIIType)
- <span id="member-CombineStreamTransformers-9"></span>[`CombineStreamTransformers`](https://reference.langchain.com/javascript/langchain/index/CombineStreamTransformers)
- <span id="member-CombineTools-10"></span>[`CombineTools`](https://reference.langchain.com/javascript/langchain/index/CombineTools)
- <span id="member-CreateAgentParams-11"></span>[`CreateAgentParams`](https://reference.langchain.com/javascript/langchain/index/CreateAgentParams)：配置智能体使用的模型、工具、中间件及状态和输出格式。
- <span id="member-Decision-12"></span>[`Decision`](https://reference.langchain.com/javascript/langchain/index/Decision)
- <span id="member-DecisionType-13"></span>[`DecisionType`](https://reference.langchain.com/javascript/langchain/index/DecisionType)
- <span id="member-DefaultMiddlewareTypeConfig-14"></span>[`DefaultMiddlewareTypeConfig`](https://reference.langchain.com/javascript/langchain/index/DefaultMiddlewareTypeConfig)
- <span id="member-DescriptionFactory-15"></span>[`DescriptionFactory`](https://reference.langchain.com/javascript/langchain/index/DescriptionFactory)
- <span id="member-DynamicSystemPromptMiddlewareConfig-16"></span>[`DynamicSystemPromptMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/DynamicSystemPromptMiddlewareConfig)
- <span id="member-ExtractZodArrayTypes-17"></span>[`ExtractZodArrayTypes`](https://reference.langchain.com/javascript/langchain/index/ExtractZodArrayTypes)
- <span id="member-HeadlessTool-18"></span>[`HeadlessTool`](https://reference.langchain.com/javascript/langchain/index/HeadlessTool)
- <span id="member-HeadlessToolFields-19"></span>[`HeadlessToolFields`](https://reference.langchain.com/javascript/langchain/index/HeadlessToolFields)
- <span id="member-HeadlessToolImplementation-20"></span>[`HeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain/index/HeadlessToolImplementation)
- <span id="member-HumanInTheLoopMiddlewareConfig-21"></span>[`HumanInTheLoopMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/HumanInTheLoopMiddlewareConfig)
- <span id="member-InferAgentContext-22"></span>[`InferAgentContext`](https://reference.langchain.com/javascript/langchain/index/InferAgentContext)
- <span id="member-InferAgentContextSchema-23"></span>[`InferAgentContextSchema`](https://reference.langchain.com/javascript/langchain/index/InferAgentContextSchema)
- <span id="member-InferAgentMiddleware-24"></span>[`InferAgentMiddleware`](https://reference.langchain.com/javascript/langchain/index/InferAgentMiddleware)
- <span id="member-InferAgentResponse-25"></span>[`InferAgentResponse`](https://reference.langchain.com/javascript/langchain/index/InferAgentResponse)
- <span id="member-InferAgentState-26"></span>[`InferAgentState`](https://reference.langchain.com/javascript/langchain/index/InferAgentState)
- <span id="member-InferAgentStateSchema-27"></span>[`InferAgentStateSchema`](https://reference.langchain.com/javascript/langchain/index/InferAgentStateSchema)
- <span id="member-InferAgentStreamTransformers-28"></span>[`InferAgentStreamTransformers`](https://reference.langchain.com/javascript/langchain/index/InferAgentStreamTransformers)
- <span id="member-InferAgentTools-29"></span>[`InferAgentTools`](https://reference.langchain.com/javascript/langchain/index/InferAgentTools)
- <span id="member-InferAgentType-30"></span>[`InferAgentType`](https://reference.langchain.com/javascript/langchain/index/InferAgentType)
- <span id="member-InferChannelType-31"></span>[`InferChannelType`](https://reference.langchain.com/javascript/langchain/index/InferChannelType)
- <span id="member-InferContextInput-32"></span>[`InferContextInput`](https://reference.langchain.com/javascript/langchain/index/InferContextInput)
- <span id="member-InferMergedInputState-33"></span>[`InferMergedInputState`](https://reference.langchain.com/javascript/langchain/index/InferMergedInputState)
- <span id="member-InferMergedState-34"></span>[`InferMergedState`](https://reference.langchain.com/javascript/langchain/index/InferMergedState)
- <span id="member-InferMiddlewareContext-35"></span>[`InferMiddlewareContext`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareContext)
- <span id="member-InferMiddlewareContextInput-36"></span>[`InferMiddlewareContextInput`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareContextInput)
- <span id="member-InferMiddlewareContextInputs-37"></span>[`InferMiddlewareContextInputs`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareContextInputs)
- <span id="member-InferMiddlewareContexts-38"></span>[`InferMiddlewareContexts`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareContexts)
- <span id="member-InferMiddlewareContextSchema-39"></span>[`InferMiddlewareContextSchema`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareContextSchema)
- <span id="member-InferMiddlewareFullContext-40"></span>[`InferMiddlewareFullContext`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareFullContext)
- <span id="member-InferMiddlewareInputState-41"></span>[`InferMiddlewareInputState`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareInputState)
- <span id="member-InferMiddlewareInputStates-42"></span>[`InferMiddlewareInputStates`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareInputStates)
- <span id="member-InferMiddlewareSchema-43"></span>[`InferMiddlewareSchema`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareSchema)
- <span id="member-InferMiddlewareState-44"></span>[`InferMiddlewareState`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareState)
- <span id="member-InferMiddlewareStates-45"></span>[`InferMiddlewareStates`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareStates)
- <span id="member-InferMiddlewareStreamTransformers-46"></span>[`InferMiddlewareStreamTransformers`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareStreamTransformers)
- <span id="member-InferMiddlewareStreamTransformersArray-47"></span>[`InferMiddlewareStreamTransformersArray`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareStreamTransformersArray)
- <span id="member-InferMiddlewareStreamTransformersFromConfig-48"></span>[`InferMiddlewareStreamTransformersFromConfig`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareStreamTransformersFromConfig)
- <span id="member-InferMiddlewareTools-49"></span>[`InferMiddlewareTools`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareTools)
- <span id="member-InferMiddlewareToolsArray-50"></span>[`InferMiddlewareToolsArray`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareToolsArray)
- <span id="member-InferMiddlewareToolsFromConfig-51"></span>[`InferMiddlewareToolsFromConfig`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareToolsFromConfig)
- <span id="member-InferMiddlewareType-52"></span>[`InferMiddlewareType`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareType)
- <span id="member-InferSchemaInput-53"></span>[`InferSchemaInput`](https://reference.langchain.com/javascript/langchain/index/InferSchemaInput)
- <span id="member-InferSchemaUpdateType-54"></span>[`InferSchemaUpdateType`](https://reference.langchain.com/javascript/langchain/index/InferSchemaUpdateType)
- <span id="member-InferSchemaValue-55"></span>[`InferSchemaValue`](https://reference.langchain.com/javascript/langchain/index/InferSchemaValue)
- <span id="member-InferSchemaValueType-56"></span>[`InferSchemaValueType`](https://reference.langchain.com/javascript/langchain/index/InferSchemaValueType)
- <span id="member-InterruptOnConfig-57"></span>[`InterruptOnConfig`](https://reference.langchain.com/javascript/langchain/index/InterruptOnConfig)
- <span id="member-JumpTo-58"></span>[`JumpTo`](https://reference.langchain.com/javascript/langchain/index/JumpTo)：表示智能体内部路由使用的目标。
- <span id="member-JumpToTarget-59"></span>[`JumpToTarget`](https://reference.langchain.com/javascript/langchain/index/JumpToTarget)：指定中间件可以请求跳转到的公开目标。
- <span id="member-LLMToolSelectorConfig-60"></span>[`LLMToolSelectorConfig`](https://reference.langchain.com/javascript/langchain/index/LLMToolSelectorConfig)
- <span id="member-MiddlewareResult-61"></span>[`MiddlewareResult`](https://reference.langchain.com/javascript/langchain/index/MiddlewareResult)：约束中间件钩子返回的状态更新和可选的跳转目标。
- <span id="member-ModelCallLimitMiddlewareConfig-62"></span>[`ModelCallLimitMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ModelCallLimitMiddlewareConfig)
- <span id="member-ModelRetryMiddlewareConfig-63"></span>[`ModelRetryMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ModelRetryMiddlewareConfig)
- <span id="member-N-64"></span>[`N`](https://reference.langchain.com/javascript/langchain/index/N)
- <span id="member-NormalizedSchemaInput-65"></span>[`NormalizedSchemaInput`](https://reference.langchain.com/javascript/langchain/index/NormalizedSchemaInput)
- <span id="member-NormalizedSchemaUpdate-66"></span>[`NormalizedSchemaUpdate`](https://reference.langchain.com/javascript/langchain/index/NormalizedSchemaUpdate)
- <span id="member-PIIDetector-67"></span>[`PIIDetector`](https://reference.langchain.com/javascript/langchain/index/PIIDetector)
- <span id="member-PIIMiddlewareConfig-68"></span>[`PIIMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/PIIMiddlewareConfig)
- <span id="member-PIIStrategy-69"></span>[`PIIStrategy`](https://reference.langchain.com/javascript/langchain/index/PIIStrategy)
- <span id="member-PromptCachingMiddlewareConfig-70"></span>[`PromptCachingMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/PromptCachingMiddlewareConfig)
- <span id="member-ProviderToolSearchMiddlewareConfig-71"></span>[`ProviderToolSearchMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ProviderToolSearchMiddlewareConfig)
- <span id="member-ResolveAgentTypeConfig-72"></span>[`ResolveAgentTypeConfig`](https://reference.langchain.com/javascript/langchain/index/ResolveAgentTypeConfig)
- <span id="member-ResolveMiddlewareTypeConfig-73"></span>[`ResolveMiddlewareTypeConfig`](https://reference.langchain.com/javascript/langchain/index/ResolveMiddlewareTypeConfig)
- <span id="member-ResponseFormat-74"></span>[`ResponseFormat`](https://reference.langchain.com/javascript/langchain/index/ResponseFormat)：表示工具策略或提供商原生策略。
- <span id="member-ResponseFormatUndefined-75"></span>[`ResponseFormatUndefined`](https://reference.langchain.com/javascript/langchain/index/ResponseFormatUndefined)：标记未定义结构化输出格式。
- <span id="member-Runtime-76"></span>[`Runtime`](https://reference.langchain.com/javascript/langchain/index/Runtime)：描述可从中间件访问的运行时上下文。
- <span id="member-SummarizationMiddlewareConfig-77"></span>[`SummarizationMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/SummarizationMiddlewareConfig)
- <span id="member-ToAnnotationRoot-78"></span>[`ToAnnotationRoot`](https://reference.langchain.com/javascript/langchain/index/ToAnnotationRoot)
- <span id="member-Todo-79"></span>[`Todo`](https://reference.langchain.com/javascript/langchain/index/Todo)
- <span id="member-TokenCounter-80"></span>[`TokenCounter`](https://reference.langchain.com/javascript/langchain/index/TokenCounter)
- <span id="member-ToolApprovalDecision-81"></span>[`ToolApprovalDecision`](https://reference.langchain.com/javascript/langchain/index/ToolApprovalDecision)
- <span id="member-ToolApprovalRequest-82"></span>[`ToolApprovalRequest`](https://reference.langchain.com/javascript/langchain/index/ToolApprovalRequest)
- <span id="member-ToolCallHandler-83"></span>[`ToolCallHandler`](https://reference.langchain.com/javascript/langchain/index/ToolCallHandler)：定义工具调用包装钩子用于执行工具的处理函数。
- <span id="member-ToolCallLimitConfig-84"></span>[`ToolCallLimitConfig`](https://reference.langchain.com/javascript/langchain/index/ToolCallLimitConfig)
- <span id="member-ToolCallStreamUnion-85"></span>[`ToolCallStreamUnion`](https://reference.langchain.com/javascript/langchain/index/ToolCallStreamUnion)
- <span id="member-ToolErrorHandler-86"></span>[`ToolErrorHandler`](https://reference.langchain.com/javascript/langchain/index/ToolErrorHandler)
- <span id="member-ToolRetryMiddlewareConfig-87"></span>[`ToolRetryMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ToolRetryMiddlewareConfig)
- <span id="member-ToolRuntime-88"></span>[`ToolRuntime`](https://reference.langchain.com/javascript/langchain/index/ToolRuntime)
- <span id="member-ToolsToMessageToolSet-89"></span>[`ToolsToMessageToolSet`](https://reference.langchain.com/javascript/langchain/index/ToolsToMessageToolSet)
- <span id="member-UserInput-90"></span>[`UserInput`](https://reference.langchain.com/javascript/langchain/index/UserInput)
- <span id="member-WhenPredicate-91"></span>[`WhenPredicate`](https://reference.langchain.com/javascript/langchain/index/WhenPredicate)
- <span id="member-WithStateGraphNodes-92"></span>[`WithStateGraphNodes`](https://reference.langchain.com/javascript/langchain/index/WithStateGraphNodes)
- <span id="member-WrapModelCallHandler-93"></span>[`WrapModelCallHandler`](https://reference.langchain.com/javascript/langchain/index/WrapModelCallHandler)：定义模型调用包装钩子用于调用模型的处理函数。
- <span id="member-WrapModelCallHook-94"></span>[`WrapModelCallHook`](https://reference.langchain.com/javascript/langchain/index/WrapModelCallHook)：定义用于包装模型调用的 `wrapModelCall` 钩子。
- <span id="member-WrapToolCallHook-95"></span>[`WrapToolCallHook`](https://reference.langchain.com/javascript/langchain/index/WrapToolCallHook)：定义用于包装工具执行的 `wrapToolCall` 钩子。
- <span id="member-PIIRedactionMiddlewareConfig-96"></span>[`PIIRedactionMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/PIIRedactionMiddlewareConfig)

## 变量 {#variables}

- <span id="member-langchainMatchers-0"></span>`langchainMatchers`
- <span id="member-MIDDLEWARE_BRAND-1"></span>`MIDDLEWARE_BRAND`
- <span id="member-TODO_LIST_MIDDLEWARE_SYSTEM_PROMPT-2"></span>`TODO_LIST_MIDDLEWARE_SYSTEM_PROMPT`
- <span id="member-tool-3"></span>`tool`

## 命名空间 {#namespaces}

- <span id="member-ContentBlock-0"></span>`ContentBlock`

## `humanInTheLoopMiddleware` 示例 {#humanInTheLoopMiddleware-examples}

以下上游示例读取需要审核的工具请求，再按每项决策恢复运行。

```typescript
import { type HITLRequest, type HITLResponse } from "langchain";
import { type Interrupt } from "langchain";

const result = await agent.invoke(request);
const interruptRequest = result.__interrupt__?.[0] as Interrupt<HITLRequest>;

// Examine the action requests and review configs
const actionRequests = interruptRequest.value.actionRequests;
const reviewConfigs = interruptRequest.value.reviewConfigs;

// Create decisions for each action
const resume: HITLResponse = {
  decisions: actionRequests.map((action, i) => {
    if (action.name === "calculator") {
      return { type: "approve" };
    } else if (action.name === "write_file") {
      return {
        type: "edit",
        editedAction: { name: "write_file", args: { filename: "safe.txt", content: "Safe content" } }
      };
    }
    return { type: "reject", message: "Action not allowed" };
  })
};

// Resume with decisions
await agent.invoke(new Command({ resume }), config);
```

## `piiRedactionMiddleware` 示例 {#piiRedactionMiddleware-examples}

以下上游示例展示个人信息在中间件处理前后的流向。其中号码仅为演示占位值。

```text
User Input: "My SSN is 123-45-6789"
    ↓ [beforeModel]
Model Request: "My SSN is [REDACTED_SSN_abc123]"
    ↓ [model invocation]
Model Response: tool_call({ "ssn": "[REDACTED_SSN_abc123]" })
    ↓ [afterModel]
Tool Execution: tool({ "ssn": "123-45-6789" })

```

## `tool` 示例 {#tool-examples}

以下上游示例展示如何定义工具，以及如何在服务端声明工具供客户端使用。

```typescript
import { tool } from "langchain/tools";
import { z } from "zod";

const getWeather = tool(
  async ({ city }) => `The weather in ${city} is sunny.`,
  {
    name: "get_weather",
    description: "Get the weather for a city",
    schema: z.object({ city: z.string() }),
  }
);
```

```typescript
import { tool } from "langchain/tools";
import { z } from "zod";

// Server: define the tool shape — no implementation needed
export const getLocation = tool({
  name: "get_location",
  description: "Get the user's current GPS location",
  schema: z.object({
    highAccuracy: z.boolean().optional().describe("Request high accuracy GPS"),
  }),
});

// Server: register with the agent
const agent = createAgent({
  model: "openai:gpt-4o",
  tools: [getLocation],
});

// Client: provide the implementation in useStream
const stream = useStream({
  assistantId: "agent",
  tools: [
    getLocation.implement(async ({ highAccuracy }) => {
      return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          (pos) => resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          }),
          (err) => reject(new Error(err.message)),
          { enableHighAccuracy: highAccuracy }
        );
      });
    }),
  ],
});
```

