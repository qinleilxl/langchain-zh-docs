---
source: https://reference.langchain.com/javascript/langchain
title: langchain
kind: package
status: translated
version: 1.6.6
sourceDate: 2026-11-14
qualifiedName: "langchain"
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/README.md
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
descriptionZh: LangChain.js 的 TypeScript API 入口，汇总包的说明、导出模块与公开符号。
---

LangChain.js 的 TypeScript API 入口，汇总包的说明、导出模块与公开符号。

## 概览 {#section-description}

<span id="️-langchainjs"></span>

LangChain 是构建大语言模型（LLM）应用的框架。它把可互操作的组件与第三方集成组合起来，简化开发，也方便在底层技术变化时替换实现。

- 参见 [LangChain TypeScript 文档](https://docs.langchain.com/oss/javascript/langchain/overview)。
- 如需更细粒度的智能体定制和编排，可以使用 [LangGraph.js](https://langchain-ai.github.io/langgraphjs/)，构建可控的智能体和工作流程。
- 查阅 [LangChain 的 Python 版本](https://github.com/langchain-ai/langchain)。
- [LangSmith](https://smith.langchain.com) 是用于构建、测试和监控 LLM 应用的统一平台，可帮助应用更快投入生产。
- [npm 包](https://www.npmjs.com/package/langchain) · [MIT 许可](https://opensource.org/licenses/MIT) · [LangChain.js 动态](https://x.com/langchain_js)。

## 快速安装 {#️-quick-install}

可用 npm、pnpm 或 yarn 安装 LangChain.js。

```bash
npm install -S langchain
# or
pnpm install langchain
# or
yarn add langchain
```

## 为什么使用 LangChain？ {#-why-use-langchain}

LangChain 为智能体、模型、嵌入模型和向量存储等组件提供统一接口，便于在应用中使用大语言模型。

- **实时接入数据**：使用现有的模型提供商、工具、向量存储和检索器集成，把 LLM 接入各类数据源及内部或外部系统。
- **互换模型**：团队试用不同模型时，可以保留应用的其他部分不变。模型能力发展后，也可通过同一抽象接口替换模型。

## LangChain 生态 {#-langchains-ecosystem}

- [LangSmith](https://www.langchain.com/langsmith)：统一构建、测试和监控 LLM 应用。可排查表现不佳的运行、评估智能体执行轨迹、观测生产环境并部署智能体。
- [LangGraph](https://docs.langchain.com/oss/javascript/langgraph/overview)：底层智能体编排框架，可定制架构并支持长期记忆和人工介入工作流。官方列举的生产使用者包括 LinkedIn、Uber、Klarna 和 GitLab。
- [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/overview)：构建能够完成复杂多步骤任务的智能体。它结合规划工具、子智能体、文件系统访问和详细提示词，可处理超出简单工具调用循环的工作。其设计受到 Claude Code、Deep Research 等应用的启发。

## 支持的环境 {#-supported-environments}

LangChain.js 使用 TypeScript 编写，可用于以下环境：

- Node.js 20.x、22.x 和 24.x，支持 ESM 和 CommonJS
- Cloudflare Workers
- Vercel / Next.js，包括浏览器、Serverless 和 Edge 函数
- Supabase Edge Functions
- 浏览器
- Deno
- Bun

## 更多资源 {#-additional-resources}

- [快速入门](https://docs.langchain.com/oss/javascript/langchain/overview)：安装、设置环境和简单示例。
- [学习资料](https://docs.langchain.com/oss/javascript/langchain/learn)：了解 LangChain 的核心概念。
- [LangChain 论坛](https://forum.langchain.com)：与社区交流技术问题、想法和反馈。
- [Chat LangChain](https://chat.langchain.com)：针对文档提问。

## 参与贡献 {#-contributing}

欢迎为这个开源项目贡献功能、基础设施和文档。有关参与方式，请阅读[贡献指南](https://github.com/langchain-ai/langchainjs/blob/main/CONTRIBUTING.md)。如需报告安全漏洞或隐患，请遵循[安全指南](https://github.com/langchain-ai/.github/blob/main/SECURITY.md)。

## 类 {#section-classes}

- [`AIMessage`](https://reference.langchain.com/javascript/langchain/browser/AIMessage)（浏览器入口）
- [`AIMessageChunk`](https://reference.langchain.com/javascript/langchain/browser/AIMessageChunk)（浏览器入口）
- [`BaseMessage`](https://reference.langchain.com/javascript/langchain/browser/BaseMessage)（浏览器入口）
- [`BaseMessageChunk`](https://reference.langchain.com/javascript/langchain/browser/BaseMessageChunk)（浏览器入口）
- [`ClearToolUsesEdit`](https://reference.langchain.com/javascript/langchain/browser/ClearToolUsesEdit)（浏览器入口）
- [`Document`](https://reference.langchain.com/javascript/langchain/browser/Document)（浏览器入口）
- [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain/browser/DynamicStructuredTool)（浏览器入口）
- [`DynamicTool`](https://reference.langchain.com/javascript/langchain/browser/DynamicTool)（浏览器入口）
- [`FakeToolCallingModel`](https://reference.langchain.com/javascript/langchain/browser/FakeToolCallingModel)（浏览器入口）
- [`HumanMessage`](https://reference.langchain.com/javascript/langchain/browser/HumanMessage)（浏览器入口）
- [`HumanMessageChunk`](https://reference.langchain.com/javascript/langchain/browser/HumanMessageChunk)（浏览器入口）
- [`InMemoryStore`](https://reference.langchain.com/javascript/langchain/browser/InMemoryStore)（浏览器入口）
- [`MiddlewareError`](https://reference.langchain.com/javascript/langchain/browser/MiddlewareError)（浏览器入口）
- [`MultipleStructuredOutputsError`](https://reference.langchain.com/javascript/langchain/browser/MultipleStructuredOutputsError)（浏览器入口）：表示单次响应意外生成了多项结构化输出。
- [`MultipleToolsBoundError`](https://reference.langchain.com/javascript/langchain/browser/MultipleToolsBoundError)（浏览器入口）：表示传给智能体的模型已预先绑定工具。
- [`PIIDetectionError`](https://reference.langchain.com/javascript/langchain/browser/PIIDetectionError)（浏览器入口）
- [`ProviderStrategy`](https://reference.langchain.com/javascript/langchain/browser/ProviderStrategy)（浏览器入口）：表示提供商原生的结构化输出策略。
- [`StructuredOutputParsingError`](https://reference.langchain.com/javascript/langchain/browser/StructuredOutputParsingError)（浏览器入口）：表示结构化输出解析或校验失败。
- [`StructuredTool`](https://reference.langchain.com/javascript/langchain/browser/StructuredTool)（浏览器入口）
- [`SystemMessage`](https://reference.langchain.com/javascript/langchain/browser/SystemMessage)（浏览器入口）
- [`SystemMessageChunk`](https://reference.langchain.com/javascript/langchain/browser/SystemMessageChunk)（浏览器入口）
- [`Tool`](https://reference.langchain.com/javascript/langchain/browser/Tool)（浏览器入口）
- [`ToolCallLimitExceededError`](https://reference.langchain.com/javascript/langchain/browser/ToolCallLimitExceededError)（浏览器入口）
- [`ToolInvocationError`](https://reference.langchain.com/javascript/langchain/browser/ToolInvocationError)（浏览器入口）
- [`ToolMessage`](https://reference.langchain.com/javascript/langchain/browser/ToolMessage)（浏览器入口）
- [`ToolMessageChunk`](https://reference.langchain.com/javascript/langchain/browser/ToolMessageChunk)（浏览器入口）
- [`ToolStrategy`](https://reference.langchain.com/javascript/langchain/browser/ToolStrategy)（浏览器入口）：表示使用工具调用的结构化输出策略。
- [`AIMessage`](https://reference.langchain.com/javascript/langchain/index/AIMessage)（包入口）
- [`AIMessageChunk`](https://reference.langchain.com/javascript/langchain/index/AIMessageChunk)（包入口）
- [`BaseMessage`](https://reference.langchain.com/javascript/langchain/index/BaseMessage)（包入口）
- [`BaseMessageChunk`](https://reference.langchain.com/javascript/langchain/index/BaseMessageChunk)（包入口）
- [`ClearToolUsesEdit`](https://reference.langchain.com/javascript/langchain/index/ClearToolUsesEdit)（包入口）
- [`Document`](https://reference.langchain.com/javascript/langchain/index/Document)（包入口）
- [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain/index/DynamicStructuredTool)（包入口）
- [`DynamicTool`](https://reference.langchain.com/javascript/langchain/index/DynamicTool)（包入口）
- [`FakeToolCallingModel`](https://reference.langchain.com/javascript/langchain/index/FakeToolCallingModel)（包入口）
- [`HumanMessage`](https://reference.langchain.com/javascript/langchain/index/HumanMessage)（包入口）
- [`HumanMessageChunk`](https://reference.langchain.com/javascript/langchain/index/HumanMessageChunk)（包入口）
- [`InMemoryStore`](https://reference.langchain.com/javascript/langchain/index/InMemoryStore)（包入口）
- [`MiddlewareError`](https://reference.langchain.com/javascript/langchain/index/MiddlewareError)（包入口）
- [`MultipleStructuredOutputsError`](https://reference.langchain.com/javascript/langchain/index/MultipleStructuredOutputsError)（包入口）：表示单次响应意外生成了多项结构化输出。
- [`MultipleToolsBoundError`](https://reference.langchain.com/javascript/langchain/index/MultipleToolsBoundError)（包入口）：表示传给智能体的模型已预先绑定工具。
- [`PIIDetectionError`](https://reference.langchain.com/javascript/langchain/index/PIIDetectionError)（包入口）
- [`ProviderStrategy`](https://reference.langchain.com/javascript/langchain/index/ProviderStrategy)（包入口）：表示提供商原生的结构化输出策略。
- [`StructuredOutputParsingError`](https://reference.langchain.com/javascript/langchain/index/StructuredOutputParsingError)（包入口）：表示结构化输出解析或校验失败。
- [`StructuredTool`](https://reference.langchain.com/javascript/langchain/index/StructuredTool)（包入口）
- [`SystemMessage`](https://reference.langchain.com/javascript/langchain/index/SystemMessage)（包入口）
- [`SystemMessageChunk`](https://reference.langchain.com/javascript/langchain/index/SystemMessageChunk)（包入口）
- [`Tool`](https://reference.langchain.com/javascript/langchain/index/Tool)（包入口）
- [`ToolCallLimitExceededError`](https://reference.langchain.com/javascript/langchain/index/ToolCallLimitExceededError)（包入口）
- [`ToolInvocationError`](https://reference.langchain.com/javascript/langchain/index/ToolInvocationError)（包入口）
- [`ToolMessage`](https://reference.langchain.com/javascript/langchain/index/ToolMessage)（包入口）
- [`ToolMessageChunk`](https://reference.langchain.com/javascript/langchain/index/ToolMessageChunk)（包入口）
- [`ToolStrategy`](https://reference.langchain.com/javascript/langchain/index/ToolStrategy)（包入口）：表示使用工具调用的结构化输出策略。
- [`Serializable`](https://reference.langchain.com/javascript/langchain/load/serializable/Serializable)
- [`EncoderBackedStore`](https://reference.langchain.com/javascript/langchain/storage/encoder_backed/EncoderBackedStore)
- [`LocalFileStore`](https://reference.langchain.com/javascript/langchain/storage/file_system/LocalFileStore)
- [`InMemoryStore`](https://reference.langchain.com/javascript/langchain/storage/in_memory/InMemoryStore)

## 函数 {#section-functions}

- [`anthropicPromptCachingMiddleware`](https://reference.langchain.com/javascript/langchain/browser/anthropicPromptCachingMiddleware)（浏览器入口）：为 Anthropic 模型启用提示词缓存。
- [`applyStrategy`](https://reference.langchain.com/javascript/langchain/browser/applyStrategy)（浏览器入口）
- [`autoModeMiddleware`](https://reference.langchain.com/javascript/langchain/browser/autoModeMiddleware)（浏览器入口）
- [`bedrockPromptCachingMiddleware`](https://reference.langchain.com/javascript/langchain/browser/bedrockPromptCachingMiddleware)（浏览器入口）：为 AWS Bedrock Converse 模型启用提示词缓存。
- [`context`](https://reference.langchain.com/javascript/langchain/browser/context)（浏览器入口）
- [`contextEditingMiddleware`](https://reference.langchain.com/javascript/langchain/browser/contextEditingMiddleware)（浏览器入口）：达到 token 阈值时清理旧工具结果以控制上下文长度。
- [`countTokensApproximately`](https://reference.langchain.com/javascript/langchain/browser/countTokensApproximately)（浏览器入口）：根据字符数估算 token 用量，也可计入工具 schema。
- [`createAgent`](https://reference.langchain.com/javascript/langchain/browser/createAgent)（浏览器入口）：创建一个将语言模型、工具和中间件组合在一起的 ReAct 智能体。
- [`createMiddleware`](https://reference.langchain.com/javascript/langchain/browser/createMiddleware)（浏览器入口）：创建中间件实例，并从配置自动推导 schema 和相关类型。
- [`createSubagentTransformer`](https://reference.langchain.com/javascript/langchain/browser/createSubagentTransformer)（浏览器入口）：在 `run.subagents` 中提供具名子智能体的类型化流。
- [`createToolCallTransformer`](https://reference.langchain.com/javascript/langchain/browser/createToolCallTransformer)（浏览器入口）：将工具事件归并为对应的工具调用流。
- [`detectCreditCard`](https://reference.langchain.com/javascript/langchain/browser/detectCreditCard)（浏览器入口）
- [`detectEmail`](https://reference.langchain.com/javascript/langchain/browser/detectEmail)（浏览器入口）
- [`detectIP`](https://reference.langchain.com/javascript/langchain/browser/detectIP)（浏览器入口）
- [`detectMacAddress`](https://reference.langchain.com/javascript/langchain/browser/detectMacAddress)（浏览器入口）
- [`detectUrl`](https://reference.langchain.com/javascript/langchain/browser/detectUrl)（浏览器入口）
- [`dynamicSystemPromptMiddleware`](https://reference.langchain.com/javascript/langchain/browser/dynamicSystemPromptMiddleware)（浏览器入口）：在每次模型调用前根据当前状态或上下文设置系统提示词。
- [`fakeModel`](https://reference.langchain.com/javascript/langchain/browser/fakeModel)（浏览器入口）
- [`filterMessages`](https://reference.langchain.com/javascript/langchain/browser/filterMessages)（浏览器入口）
- [`humanInTheLoopMiddleware`](https://reference.langchain.com/javascript/langchain/browser/humanInTheLoopMiddleware)（浏览器入口）：指定哪些工具调用需要人工批准。
- [`initChatModel`](https://reference.langchain.com/javascript/langchain/browser/initChatModel)（浏览器入口）
- [`isToolApprovalInterrupt`](https://reference.langchain.com/javascript/langchain/browser/isToolApprovalInterrupt)（浏览器入口）：识别按单次工具调用发出的审批中断。
- [`llmToolSelectorMiddleware`](https://reference.langchain.com/javascript/langchain/browser/llmToolSelectorMiddleware)（浏览器入口）：用语言模型筛选与请求相关的工具。
- [`modelCallLimitMiddleware`](https://reference.langchain.com/javascript/langchain/browser/modelCallLimitMiddleware)（浏览器入口）：限制每次运行或整个会话线程的模型调用次数。
- [`modelFallbackMiddleware`](https://reference.langchain.com/javascript/langchain/browser/modelFallbackMiddleware)（浏览器入口）：模型调用失败时按顺序尝试备选模型。
- [`modelRefusalMiddleware`](https://reference.langchain.com/javascript/langchain/browser/modelRefusalMiddleware)（浏览器入口）
- [`modelRetryMiddleware`](https://reference.langchain.com/javascript/langchain/browser/modelRetryMiddleware)（浏览器入口）：为失败的模型调用配置重试。
- [`modelRouterMiddleware`](https://reference.langchain.com/javascript/langchain/browser/modelRouterMiddleware)（浏览器入口）：根据请求内容将本次调用路由至合适的模型。
- [`openAIAutoModeMiddleware`](https://reference.langchain.com/javascript/langchain/browser/openAIAutoModeMiddleware)（浏览器入口）
- [`openAIModelRouterMiddleware`](https://reference.langchain.com/javascript/langchain/browser/openAIModelRouterMiddleware)（浏览器入口）
- [`openAIModerationMiddleware`](https://reference.langchain.com/javascript/langchain/browser/openAIModerationMiddleware)（浏览器入口）
- [`piiMiddleware`](https://reference.langchain.com/javascript/langchain/browser/piiMiddleware)（浏览器入口）：在消息中识别并处理个人身份信息。
- [`providerStrategy`](https://reference.langchain.com/javascript/langchain/browser/providerStrategy)（浏览器入口）：用提供商原生能力产生结构化输出。
- [`providerToolSearchMiddleware`](https://reference.langchain.com/javascript/langchain/browser/providerToolSearchMiddleware)（浏览器入口）
- [`resolveRedactionRule`](https://reference.langchain.com/javascript/langchain/browser/resolveRedactionRule)（浏览器入口）
- [`summarizationMiddleware`](https://reference.langchain.com/javascript/langchain/browser/summarizationMiddleware)（浏览器入口）：在消息历史过长时生成摘要。
- [`todoListMiddleware`](https://reference.langchain.com/javascript/langchain/browser/todoListMiddleware)（浏览器入口）：让智能体维护多步骤任务的待办清单。
- [`toolCallLimitMiddleware`](https://reference.langchain.com/javascript/langchain/browser/toolCallLimitMiddleware)（浏览器入口）：限制工具调用次数。
- [`toolEmulatorMiddleware`](https://reference.langchain.com/javascript/langchain/browser/toolEmulatorMiddleware)（浏览器入口）
- [`toolErrorMiddleware`](https://reference.langchain.com/javascript/langchain/browser/toolErrorMiddleware)（浏览器入口）：统一处理工具执行错误。
- [`toolRetryMiddleware`](https://reference.langchain.com/javascript/langchain/browser/toolRetryMiddleware)（浏览器入口）：为失败的工具调用配置重试。
- [`toolStrategy`](https://reference.langchain.com/javascript/langchain/browser/toolStrategy)（浏览器入口）：通过工具调用取得结构化输出。
- [`trimMessages`](https://reference.langchain.com/javascript/langchain/browser/trimMessages)（浏览器入口）
- [`_inferModelProvider`](https://reference.langchain.com/javascript/langchain/chat_models/universal/_inferModelProvider)
- [`getChatModelByClassName`](https://reference.langchain.com/javascript/langchain/chat_models/universal/getChatModelByClassName)
- [`initChatModel`](https://reference.langchain.com/javascript/langchain/chat_models/universal/initChatModel)
- [`pull`](https://reference.langchain.com/javascript/langchain/hub/pull)
- [`push`](https://reference.langchain.com/javascript/langchain/hub/push)
- [`inferModelProviderFromNamespace`](https://reference.langchain.com/javascript/langchain/hub/node/inferModelProviderFromNamespace)
- [`pull`](https://reference.langchain.com/javascript/langchain/hub/node/pull)
- [`push`](https://reference.langchain.com/javascript/langchain/hub/node/push)
- [`anthropicPromptCachingMiddleware`](https://reference.langchain.com/javascript/langchain/index/anthropicPromptCachingMiddleware)（包入口）：为 Anthropic 模型启用提示词缓存。
- [`applyStrategy`](https://reference.langchain.com/javascript/langchain/index/applyStrategy)（包入口）
- [`autoModeMiddleware`](https://reference.langchain.com/javascript/langchain/index/autoModeMiddleware)（包入口）
- [`bedrockPromptCachingMiddleware`](https://reference.langchain.com/javascript/langchain/index/bedrockPromptCachingMiddleware)（包入口）：为 AWS Bedrock Converse 模型启用提示词缓存。
- [`context`](https://reference.langchain.com/javascript/langchain/index/context)（包入口）
- [`contextEditingMiddleware`](https://reference.langchain.com/javascript/langchain/index/contextEditingMiddleware)（包入口）：达到 token 阈值时清理旧工具结果以控制上下文长度。
- [`countTokensApproximately`](https://reference.langchain.com/javascript/langchain/index/countTokensApproximately)（包入口）：根据字符数估算 token 用量，也可计入工具 schema。
- [`createAgent`](https://reference.langchain.com/javascript/langchain/index/createAgent)（包入口）：创建一个将语言模型、工具和中间件组合在一起的 ReAct 智能体。
- [`createMiddleware`](https://reference.langchain.com/javascript/langchain/index/createMiddleware)（包入口）：创建中间件实例，并从配置自动推导 schema 和相关类型。
- [`createSubagentTransformer`](https://reference.langchain.com/javascript/langchain/index/createSubagentTransformer)（包入口）：在 `run.subagents` 中提供具名子智能体的类型化流。
- [`createToolCallTransformer`](https://reference.langchain.com/javascript/langchain/index/createToolCallTransformer)（包入口）：将工具事件归并为对应的工具调用流。
- [`detectCreditCard`](https://reference.langchain.com/javascript/langchain/index/detectCreditCard)（包入口）
- [`detectEmail`](https://reference.langchain.com/javascript/langchain/index/detectEmail)（包入口）
- [`detectIP`](https://reference.langchain.com/javascript/langchain/index/detectIP)（包入口）
- [`detectMacAddress`](https://reference.langchain.com/javascript/langchain/index/detectMacAddress)（包入口）
- [`detectUrl`](https://reference.langchain.com/javascript/langchain/index/detectUrl)（包入口）
- [`dynamicSystemPromptMiddleware`](https://reference.langchain.com/javascript/langchain/index/dynamicSystemPromptMiddleware)（包入口）：在每次模型调用前根据当前状态或上下文设置系统提示词。
- [`fakeModel`](https://reference.langchain.com/javascript/langchain/index/fakeModel)（包入口）
- [`filterMessages`](https://reference.langchain.com/javascript/langchain/index/filterMessages)（包入口）
- [`humanInTheLoopMiddleware`](https://reference.langchain.com/javascript/langchain/index/humanInTheLoopMiddleware)（包入口）：指定哪些工具调用需要人工批准。
- [`isToolApprovalInterrupt`](https://reference.langchain.com/javascript/langchain/index/isToolApprovalInterrupt)（包入口）：识别按单次工具调用发出的审批中断。
- [`llmToolSelectorMiddleware`](https://reference.langchain.com/javascript/langchain/index/llmToolSelectorMiddleware)（包入口）：用语言模型筛选与请求相关的工具。
- [`modelCallLimitMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelCallLimitMiddleware)（包入口）：限制每次运行或整个会话线程的模型调用次数。
- [`modelFallbackMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelFallbackMiddleware)（包入口）：模型调用失败时按顺序尝试备选模型。
- [`modelRefusalMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelRefusalMiddleware)（包入口）
- [`modelRetryMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelRetryMiddleware)（包入口）：为失败的模型调用配置重试。
- [`modelRouterMiddleware`](https://reference.langchain.com/javascript/langchain/index/modelRouterMiddleware)（包入口）：根据请求内容将本次调用路由至合适的模型。
- [`openAIAutoModeMiddleware`](https://reference.langchain.com/javascript/langchain/index/openAIAutoModeMiddleware)（包入口）
- [`openAIModelRouterMiddleware`](https://reference.langchain.com/javascript/langchain/index/openAIModelRouterMiddleware)（包入口）
- [`openAIModerationMiddleware`](https://reference.langchain.com/javascript/langchain/index/openAIModerationMiddleware)（包入口）
- [`piiMiddleware`](https://reference.langchain.com/javascript/langchain/index/piiMiddleware)（包入口）：在消息中识别并处理个人身份信息。
- [`providerStrategy`](https://reference.langchain.com/javascript/langchain/index/providerStrategy)（包入口）：用提供商原生能力产生结构化输出。
- [`providerToolSearchMiddleware`](https://reference.langchain.com/javascript/langchain/index/providerToolSearchMiddleware)（包入口）
- [`resolveRedactionRule`](https://reference.langchain.com/javascript/langchain/index/resolveRedactionRule)（包入口）
- [`summarizationMiddleware`](https://reference.langchain.com/javascript/langchain/index/summarizationMiddleware)（包入口）：在消息历史过长时生成摘要。
- [`todoListMiddleware`](https://reference.langchain.com/javascript/langchain/index/todoListMiddleware)（包入口）：让智能体维护多步骤任务的待办清单。
- [`toolCallLimitMiddleware`](https://reference.langchain.com/javascript/langchain/index/toolCallLimitMiddleware)（包入口）：限制工具调用次数。
- [`toolEmulatorMiddleware`](https://reference.langchain.com/javascript/langchain/index/toolEmulatorMiddleware)（包入口）
- [`toolErrorMiddleware`](https://reference.langchain.com/javascript/langchain/index/toolErrorMiddleware)（包入口）：统一处理工具执行错误。
- [`toolRetryMiddleware`](https://reference.langchain.com/javascript/langchain/index/toolRetryMiddleware)（包入口）：为失败的工具调用配置重试。
- [`toolStrategy`](https://reference.langchain.com/javascript/langchain/index/toolStrategy)（包入口）：通过工具调用取得结构化输出。
- [`trimMessages`](https://reference.langchain.com/javascript/langchain/index/trimMessages)（包入口）
- [`initChatModel`](https://reference.langchain.com/javascript/langchain/index/initChatModel)（包入口）
- [`load`](https://reference.langchain.com/javascript/langchain/load/load)
- [`get_lc_unique_name`](https://reference.langchain.com/javascript/langchain/load/serializable/get_lc_unique_name)
- [`createDocumentStoreFromByteStore`](https://reference.langchain.com/javascript/langchain/storage/encoder_backed/createDocumentStoreFromByteStore)
- [`piiRedactionMiddleware`](https://reference.langchain.com/javascript/langchain/browser/piiRedactionMiddleware)（浏览器入口）：按规则遮盖请求或响应中的个人身份信息。
- [`piiRedactionMiddleware`](https://reference.langchain.com/javascript/langchain/index/piiRedactionMiddleware)（包入口）：按规则遮盖请求或响应中的个人身份信息。

## 导出模块 {#section-modules}

构建智能体、使用中间件或接入结构化输出时，可从 [`langchain`](https://reference.langchain.com/javascript/langchain/index) 导入所需的 API；浏览器环境可查看 [`langchain/browser`](https://reference.langchain.com/javascript/langchain/browser) 的导出列表。

- [`browser`](https://reference.langchain.com/javascript/langchain/browser)
- [`chat_models/universal`](https://reference.langchain.com/javascript/langchain/chat_models/universal)
- [`hub`](https://reference.langchain.com/javascript/langchain/hub)
- [`hub/node`](https://reference.langchain.com/javascript/langchain/hub/node)
- [`index`](https://reference.langchain.com/javascript/langchain/index)
- [`load`](https://reference.langchain.com/javascript/langchain/load)
- [`load/serializable`](https://reference.langchain.com/javascript/langchain/load/serializable)
- [`storage/encoder_backed`](https://reference.langchain.com/javascript/langchain/storage/encoder_backed)
- [`storage/file_system`](https://reference.langchain.com/javascript/langchain/storage/file_system)
- [`storage/in_memory`](https://reference.langchain.com/javascript/langchain/storage/in_memory)
- [`tools`](https://reference.langchain.com/javascript/langchain/tools)

## 接口 {#section-interfaces}

- [`Action`](https://reference.langchain.com/javascript/langchain/browser/Action)（浏览器入口）
- [`ActionRequest`](https://reference.langchain.com/javascript/langchain/browser/ActionRequest)（浏览器入口）
- [`AgentMiddleware`](https://reference.langchain.com/javascript/langchain/browser/AgentMiddleware)（浏览器入口）：定义可接入智能体执行流程的中间件。
- [`AgentTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/AgentTypeConfig)（浏览器入口）：在一个接口中汇总智能体的泛型配置。
- [`ApproveDecision`](https://reference.langchain.com/javascript/langchain/browser/ApproveDecision)（浏览器入口）
- [`AutoModeMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/AutoModeMiddlewareConfig)（浏览器入口）
- [`BuiltInState`](https://reference.langchain.com/javascript/langchain/browser/BuiltInState)（浏览器入口）：保存智能体的内置状态，包括消息、中断和可选的跳转目标。
- [`ClearToolUsesEditConfig`](https://reference.langchain.com/javascript/langchain/browser/ClearToolUsesEditConfig)（浏览器入口）
- [`ContentBlock`](https://reference.langchain.com/javascript/langchain/browser/ContentBlock)（浏览器入口）
- [`ContextEdit`](https://reference.langchain.com/javascript/langchain/browser/ContextEdit)（浏览器入口）
- [`ContextEditingMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/ContextEditingMiddlewareConfig)（浏览器入口）
- [`DefaultAgentTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/DefaultAgentTypeConfig)（浏览器入口）：为未显式提供类型参数的智能体定义默认类型。
- [`DocumentInput`](https://reference.langchain.com/javascript/langchain/browser/DocumentInput)（浏览器入口）
- [`EditDecision`](https://reference.langchain.com/javascript/langchain/browser/EditDecision)（浏览器入口）
- [`ExecutedToolCall`](https://reference.langchain.com/javascript/langchain/browser/ExecutedToolCall)（浏览器入口）
- [`HITLRequest`](https://reference.langchain.com/javascript/langchain/browser/HITLRequest)（浏览器入口）
- [`HITLResponse`](https://reference.langchain.com/javascript/langchain/browser/HITLResponse)（浏览器入口）
- [`Interrupt`](https://reference.langchain.com/javascript/langchain/browser/Interrupt)（浏览器入口）
- [`LangChainMatchers`](https://reference.langchain.com/javascript/langchain/browser/LangChainMatchers)（浏览器入口）
- [`MiddlewareTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/MiddlewareTypeConfig)（浏览器入口）：在一个接口中汇总中间件所需的泛型配置。
- [`ModelChoice`](https://reference.langchain.com/javascript/langchain/browser/ModelChoice)（浏览器入口）
- [`ModelRequest`](https://reference.langchain.com/javascript/langchain/browser/ModelRequest)（浏览器入口）：表示模型调用包装钩子收到的本次请求。
- [`ModelRouterMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/ModelRouterMiddlewareConfig)（浏览器入口）
- [`OpenAIAutoModeMiddlewareOptions`](https://reference.langchain.com/javascript/langchain/browser/OpenAIAutoModeMiddlewareOptions)（浏览器入口）
- [`OpenAIDecisionsLike`](https://reference.langchain.com/javascript/langchain/browser/OpenAIDecisionsLike)（浏览器入口）
- [`OpenAIModelRouterMiddlewareOptions`](https://reference.langchain.com/javascript/langchain/browser/OpenAIModelRouterMiddlewareOptions)（浏览器入口）
- [`OpenAIModerationMiddlewareOptions`](https://reference.langchain.com/javascript/langchain/browser/OpenAIModerationMiddlewareOptions)（浏览器入口）
- [`PIIMatch`](https://reference.langchain.com/javascript/langchain/browser/PIIMatch)（浏览器入口）
- [`ReactAgent`](https://reference.langchain.com/javascript/langchain/browser/ReactAgent)（浏览器入口）：封装将语言模型、工具和中间件组合起来的 ReAct 智能体。
- [`RedactionRuleConfig`](https://reference.langchain.com/javascript/langchain/browser/RedactionRuleConfig)（浏览器入口）
- [`RejectDecision`](https://reference.langchain.com/javascript/langchain/browser/RejectDecision)（浏览器入口）
- [`ResolvedRedactionRule`](https://reference.langchain.com/javascript/langchain/browser/ResolvedRedactionRule)（浏览器入口）
- [`RespondDecision`](https://reference.langchain.com/javascript/langchain/browser/RespondDecision)（浏览器入口）
- [`ReviewConfig`](https://reference.langchain.com/javascript/langchain/browser/ReviewConfig)（浏览器入口）
- [`SubagentRunStream`](https://reference.langchain.com/javascript/langchain/browser/SubagentRunStream)（浏览器入口）
- [`TodoListMiddlewareOptions`](https://reference.langchain.com/javascript/langchain/browser/TodoListMiddlewareOptions)（浏览器入口）
- [`ToolCall`](https://reference.langchain.com/javascript/langchain/browser/ToolCall)（浏览器入口）
- [`ToolCallRequest`](https://reference.langchain.com/javascript/langchain/browser/ToolCallRequest)（浏览器入口）：表示 `wrapToolCall` 钩子收到的一次工具调用请求。
- [`ToolEmulatorOptions`](https://reference.langchain.com/javascript/langchain/browser/ToolEmulatorOptions)（浏览器入口）
- [`ToolErrorMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/ToolErrorMiddlewareConfig)（浏览器入口）
- [`ToolResult`](https://reference.langchain.com/javascript/langchain/browser/ToolResult)（浏览器入口）
- [`TypedToolStrategy`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy)（浏览器入口）：为工具策略保留从 schema 推导的输出类型。
- [`ConfigurableChatModelCallOptions`](https://reference.langchain.com/javascript/langchain/chat_models/universal/ConfigurableChatModelCallOptions)
- [`InitChatModelFields`](https://reference.langchain.com/javascript/langchain/chat_models/universal/InitChatModelFields)
- [`InvalidToolCall`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Tools/InvalidToolCall)（包入口）
- [`ServerToolCall`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Tools/ServerToolCall)（包入口）
- [`ServerToolCallChunk`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Tools/ServerToolCallChunk)（包入口）
- [`ServerToolCallResult`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Tools/ServerToolCallResult)（包入口）
- [`ToolCall`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Tools/ToolCall)（包入口）
- [`ToolCallChunk`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Tools/ToolCallChunk)（包入口）
- [`Citation`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Citation)（包入口）
- [`NonStandard`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/NonStandard)（包入口）
- [`Reasoning`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Reasoning)（包入口）
- [`Refusal`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Refusal)（包入口）
- [`Text`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Text)（包入口）
- [`Action`](https://reference.langchain.com/javascript/langchain/index/Action)（包入口）
- [`ActionRequest`](https://reference.langchain.com/javascript/langchain/index/ActionRequest)（包入口）
- [`AgentMiddleware`](https://reference.langchain.com/javascript/langchain/index/AgentMiddleware)（包入口）：定义可接入智能体执行流程的中间件。
- [`AgentTypeConfig`](https://reference.langchain.com/javascript/langchain/index/AgentTypeConfig)（包入口）：在一个接口中汇总智能体的泛型配置。
- [`ApproveDecision`](https://reference.langchain.com/javascript/langchain/index/ApproveDecision)（包入口）
- [`AutoModeMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/AutoModeMiddlewareConfig)（包入口）
- [`BuiltInState`](https://reference.langchain.com/javascript/langchain/index/BuiltInState)（包入口）：保存智能体的内置状态，包括消息、中断和可选的跳转目标。
- [`ClearToolUsesEditConfig`](https://reference.langchain.com/javascript/langchain/index/ClearToolUsesEditConfig)（包入口）
- [`ContentBlock`](https://reference.langchain.com/javascript/langchain/index/ContentBlock)（包入口）
- [`ContextEdit`](https://reference.langchain.com/javascript/langchain/index/ContextEdit)（包入口）
- [`ContextEditingMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ContextEditingMiddlewareConfig)（包入口）
- [`DefaultAgentTypeConfig`](https://reference.langchain.com/javascript/langchain/index/DefaultAgentTypeConfig)（包入口）：为未显式提供类型参数的智能体定义默认类型。
- [`DocumentInput`](https://reference.langchain.com/javascript/langchain/index/DocumentInput)（包入口）
- [`EditDecision`](https://reference.langchain.com/javascript/langchain/index/EditDecision)（包入口）
- [`ExecutedToolCall`](https://reference.langchain.com/javascript/langchain/index/ExecutedToolCall)（包入口）
- [`HITLRequest`](https://reference.langchain.com/javascript/langchain/index/HITLRequest)（包入口）
- [`HITLResponse`](https://reference.langchain.com/javascript/langchain/index/HITLResponse)（包入口）
- [`Interrupt`](https://reference.langchain.com/javascript/langchain/index/Interrupt)（包入口）
- [`LangChainMatchers`](https://reference.langchain.com/javascript/langchain/index/LangChainMatchers)（包入口）
- [`MiddlewareTypeConfig`](https://reference.langchain.com/javascript/langchain/index/MiddlewareTypeConfig)（包入口）：在一个接口中汇总中间件所需的泛型配置。
- [`ModelChoice`](https://reference.langchain.com/javascript/langchain/index/ModelChoice)（包入口）
- [`ModelRequest`](https://reference.langchain.com/javascript/langchain/index/ModelRequest)（包入口）：表示模型调用包装钩子收到的本次请求。
- [`ModelRouterMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ModelRouterMiddlewareConfig)（包入口）
- [`OpenAIAutoModeMiddlewareOptions`](https://reference.langchain.com/javascript/langchain/index/OpenAIAutoModeMiddlewareOptions)（包入口）
- [`OpenAIDecisionsLike`](https://reference.langchain.com/javascript/langchain/index/OpenAIDecisionsLike)（包入口）
- [`OpenAIModelRouterMiddlewareOptions`](https://reference.langchain.com/javascript/langchain/index/OpenAIModelRouterMiddlewareOptions)（包入口）
- [`OpenAIModerationMiddlewareOptions`](https://reference.langchain.com/javascript/langchain/index/OpenAIModerationMiddlewareOptions)（包入口）
- [`PIIMatch`](https://reference.langchain.com/javascript/langchain/index/PIIMatch)（包入口）
- [`ReactAgent`](https://reference.langchain.com/javascript/langchain/index/ReactAgent)（包入口）：封装将语言模型、工具和中间件组合起来的 ReAct 智能体。
- [`RedactionRuleConfig`](https://reference.langchain.com/javascript/langchain/index/RedactionRuleConfig)（包入口）
- [`RejectDecision`](https://reference.langchain.com/javascript/langchain/index/RejectDecision)（包入口）
- [`ResolvedRedactionRule`](https://reference.langchain.com/javascript/langchain/index/ResolvedRedactionRule)（包入口）
- [`RespondDecision`](https://reference.langchain.com/javascript/langchain/index/RespondDecision)（包入口）
- [`ReviewConfig`](https://reference.langchain.com/javascript/langchain/index/ReviewConfig)（包入口）
- [`SubagentRunStream`](https://reference.langchain.com/javascript/langchain/index/SubagentRunStream)（包入口）
- [`TodoListMiddlewareOptions`](https://reference.langchain.com/javascript/langchain/index/TodoListMiddlewareOptions)（包入口）
- [`ToolCall`](https://reference.langchain.com/javascript/langchain/index/ToolCall)（包入口）
- [`ToolCallRequest`](https://reference.langchain.com/javascript/langchain/index/ToolCallRequest)（包入口）：表示 `wrapToolCall` 钩子收到的一次工具调用请求。
- [`ToolEmulatorOptions`](https://reference.langchain.com/javascript/langchain/index/ToolEmulatorOptions)（包入口）
- [`ToolErrorMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ToolErrorMiddlewareConfig)（包入口）
- [`ToolResult`](https://reference.langchain.com/javascript/langchain/index/ToolResult)（包入口）
- [`TypedToolStrategy`](https://reference.langchain.com/javascript/langchain/index/TypedToolStrategy)（包入口）：为工具策略保留从 schema 推导的输出类型。
- [`BaseSerialized`](https://reference.langchain.com/javascript/langchain/load/serializable/BaseSerialized)
- [`SerializableInterface`](https://reference.langchain.com/javascript/langchain/load/serializable/SerializableInterface)
- [`SerializableLike`](https://reference.langchain.com/javascript/langchain/load/serializable/SerializableLike)
- [`SerializedConstructor`](https://reference.langchain.com/javascript/langchain/load/serializable/SerializedConstructor)
- [`SerializedNotImplemented`](https://reference.langchain.com/javascript/langchain/load/serializable/SerializedNotImplemented)
- [`SerializedSecret`](https://reference.langchain.com/javascript/langchain/load/serializable/SerializedSecret)
- [`Base64ContentBlock`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Data/Base64ContentBlock)（包入口）
- [`BaseDataContentBlock`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Data/BaseDataContentBlock)（包入口）
- [`IDContentBlock`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Data/IDContentBlock)（包入口）
- [`PlainTextContentBlock`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Data/PlainTextContentBlock)（包入口）
- [`URLContentBlock`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Data/URLContentBlock)（包入口）

## 类型 {#section-types}

- [`AfterAgentHook`](https://reference.langchain.com/javascript/langchain/browser/AfterAgentHook)（浏览器入口）：定义 `afterAgent` 生命周期钩子的类型。
- [`AfterModelHook`](https://reference.langchain.com/javascript/langchain/browser/AfterModelHook)（浏览器入口）：定义 `afterModel` 生命周期钩子的类型。
- [`AgentRunStream`](https://reference.langchain.com/javascript/langchain/browser/AgentRunStream)（浏览器入口）
- [`AnyAgentMiddleware`](https://reference.langchain.com/javascript/langchain/browser/AnyAgentMiddleware)（浏览器入口）：为智能体配置中的中间件数组提供通用类型。
- [`AnyAnnotationRoot`](https://reference.langchain.com/javascript/langchain/browser/AnyAnnotationRoot)（浏览器入口）
- [`BedrockConversePromptCachingMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/BedrockConversePromptCachingMiddlewareConfig)（浏览器入口）
- [`BeforeAgentHook`](https://reference.langchain.com/javascript/langchain/browser/BeforeAgentHook)（浏览器入口）：定义 `beforeAgent` 生命周期钩子的类型。
- [`BeforeModelHook`](https://reference.langchain.com/javascript/langchain/browser/BeforeModelHook)（浏览器入口）：定义 `beforeModel` 生命周期钩子的类型。
- [`BuiltInPIIType`](https://reference.langchain.com/javascript/langchain/browser/BuiltInPIIType)（浏览器入口）
- [`CombineStreamTransformers`](https://reference.langchain.com/javascript/langchain/browser/CombineStreamTransformers)（浏览器入口）
- [`CombineTools`](https://reference.langchain.com/javascript/langchain/browser/CombineTools)（浏览器入口）
- [`CreateAgentParams`](https://reference.langchain.com/javascript/langchain/browser/CreateAgentParams)（浏览器入口）：配置智能体使用的模型、工具、中间件及状态和输出格式。
- [`Decision`](https://reference.langchain.com/javascript/langchain/browser/Decision)（浏览器入口）
- [`DecisionType`](https://reference.langchain.com/javascript/langchain/browser/DecisionType)（浏览器入口）
- [`DefaultMiddlewareTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/DefaultMiddlewareTypeConfig)（浏览器入口）
- [`DescriptionFactory`](https://reference.langchain.com/javascript/langchain/browser/DescriptionFactory)（浏览器入口）
- [`DynamicSystemPromptMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/DynamicSystemPromptMiddlewareConfig)（浏览器入口）
- [`ExtractZodArrayTypes`](https://reference.langchain.com/javascript/langchain/browser/ExtractZodArrayTypes)（浏览器入口）
- [`HeadlessTool`](https://reference.langchain.com/javascript/langchain/browser/HeadlessTool)（浏览器入口）
- [`HeadlessToolFields`](https://reference.langchain.com/javascript/langchain/browser/HeadlessToolFields)（浏览器入口）
- [`HeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain/browser/HeadlessToolImplementation)（浏览器入口）
- [`HumanInTheLoopMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/HumanInTheLoopMiddlewareConfig)（浏览器入口）
- [`InferAgentContext`](https://reference.langchain.com/javascript/langchain/browser/InferAgentContext)（浏览器入口）
- [`InferAgentContextSchema`](https://reference.langchain.com/javascript/langchain/browser/InferAgentContextSchema)（浏览器入口）
- [`InferAgentMiddleware`](https://reference.langchain.com/javascript/langchain/browser/InferAgentMiddleware)（浏览器入口）
- [`InferAgentResponse`](https://reference.langchain.com/javascript/langchain/browser/InferAgentResponse)（浏览器入口）
- [`InferAgentState`](https://reference.langchain.com/javascript/langchain/browser/InferAgentState)（浏览器入口）
- [`InferAgentStateSchema`](https://reference.langchain.com/javascript/langchain/browser/InferAgentStateSchema)（浏览器入口）
- [`InferAgentStreamTransformers`](https://reference.langchain.com/javascript/langchain/browser/InferAgentStreamTransformers)（浏览器入口）
- [`InferAgentTools`](https://reference.langchain.com/javascript/langchain/browser/InferAgentTools)（浏览器入口）
- [`InferAgentType`](https://reference.langchain.com/javascript/langchain/browser/InferAgentType)（浏览器入口）
- [`InferChannelType`](https://reference.langchain.com/javascript/langchain/browser/InferChannelType)（浏览器入口）
- [`InferContextInput`](https://reference.langchain.com/javascript/langchain/browser/InferContextInput)（浏览器入口）
- [`InferMergedInputState`](https://reference.langchain.com/javascript/langchain/browser/InferMergedInputState)（浏览器入口）
- [`InferMergedState`](https://reference.langchain.com/javascript/langchain/browser/InferMergedState)（浏览器入口）
- [`InferMiddlewareContext`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareContext)（浏览器入口）
- [`InferMiddlewareContextInput`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareContextInput)（浏览器入口）
- [`InferMiddlewareContextInputs`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareContextInputs)（浏览器入口）
- [`InferMiddlewareContexts`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareContexts)（浏览器入口）
- [`InferMiddlewareContextSchema`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareContextSchema)（浏览器入口）
- [`InferMiddlewareFullContext`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareFullContext)（浏览器入口）
- [`InferMiddlewareInputState`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareInputState)（浏览器入口）
- [`InferMiddlewareInputStates`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareInputStates)（浏览器入口）
- [`InferMiddlewareSchema`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareSchema)（浏览器入口）
- [`InferMiddlewareState`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareState)（浏览器入口）
- [`InferMiddlewareStates`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareStates)（浏览器入口）
- [`InferMiddlewareStreamTransformers`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareStreamTransformers)（浏览器入口）
- [`InferMiddlewareStreamTransformersArray`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareStreamTransformersArray)（浏览器入口）
- [`InferMiddlewareStreamTransformersFromConfig`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareStreamTransformersFromConfig)（浏览器入口）
- [`InferMiddlewareTools`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareTools)（浏览器入口）
- [`InferMiddlewareToolsArray`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareToolsArray)（浏览器入口）
- [`InferMiddlewareToolsFromConfig`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareToolsFromConfig)（浏览器入口）
- [`InferMiddlewareType`](https://reference.langchain.com/javascript/langchain/browser/InferMiddlewareType)（浏览器入口）
- [`InferSchemaInput`](https://reference.langchain.com/javascript/langchain/browser/InferSchemaInput)（浏览器入口）
- [`InferSchemaUpdateType`](https://reference.langchain.com/javascript/langchain/browser/InferSchemaUpdateType)（浏览器入口）
- [`InferSchemaValue`](https://reference.langchain.com/javascript/langchain/browser/InferSchemaValue)（浏览器入口）
- [`InferSchemaValueType`](https://reference.langchain.com/javascript/langchain/browser/InferSchemaValueType)（浏览器入口）
- [`InterruptOnConfig`](https://reference.langchain.com/javascript/langchain/browser/InterruptOnConfig)（浏览器入口）
- [`JumpTo`](https://reference.langchain.com/javascript/langchain/browser/JumpTo)（浏览器入口）：表示智能体内部路由使用的目标。
- [`JumpToTarget`](https://reference.langchain.com/javascript/langchain/browser/JumpToTarget)（浏览器入口）：指定中间件可以请求跳转到的公开目标。
- [`LLMToolSelectorConfig`](https://reference.langchain.com/javascript/langchain/browser/LLMToolSelectorConfig)（浏览器入口）
- [`MiddlewareResult`](https://reference.langchain.com/javascript/langchain/browser/MiddlewareResult)（浏览器入口）：约束中间件钩子返回的状态更新和可选的跳转目标。
- [`ModelCallLimitMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/ModelCallLimitMiddlewareConfig)（浏览器入口）
- [`ModelRetryMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/ModelRetryMiddlewareConfig)（浏览器入口）
- [`N`](https://reference.langchain.com/javascript/langchain/browser/N)（浏览器入口）
- [`NormalizedSchemaInput`](https://reference.langchain.com/javascript/langchain/browser/NormalizedSchemaInput)（浏览器入口）
- [`NormalizedSchemaUpdate`](https://reference.langchain.com/javascript/langchain/browser/NormalizedSchemaUpdate)（浏览器入口）
- [`PIIDetector`](https://reference.langchain.com/javascript/langchain/browser/PIIDetector)（浏览器入口）
- [`PIIMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/PIIMiddlewareConfig)（浏览器入口）
- [`PIIStrategy`](https://reference.langchain.com/javascript/langchain/browser/PIIStrategy)（浏览器入口）
- [`PromptCachingMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/PromptCachingMiddlewareConfig)（浏览器入口）
- [`ProviderToolSearchMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/ProviderToolSearchMiddlewareConfig)（浏览器入口）
- [`ResolveAgentTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/ResolveAgentTypeConfig)（浏览器入口）
- [`ResolveMiddlewareTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/ResolveMiddlewareTypeConfig)（浏览器入口）
- [`ResponseFormat`](https://reference.langchain.com/javascript/langchain/browser/ResponseFormat)（浏览器入口）：表示工具策略或提供商原生策略。
- [`ResponseFormatUndefined`](https://reference.langchain.com/javascript/langchain/browser/ResponseFormatUndefined)（浏览器入口）：标记未定义结构化输出格式。
- [`Runtime`](https://reference.langchain.com/javascript/langchain/browser/Runtime)（浏览器入口）：描述可从中间件访问的运行时上下文。
- [`SummarizationMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/SummarizationMiddlewareConfig)（浏览器入口）
- [`ToAnnotationRoot`](https://reference.langchain.com/javascript/langchain/browser/ToAnnotationRoot)（浏览器入口）
- [`Todo`](https://reference.langchain.com/javascript/langchain/browser/Todo)（浏览器入口）
- [`TokenCounter`](https://reference.langchain.com/javascript/langchain/browser/TokenCounter)（浏览器入口）
- [`ToolApprovalDecision`](https://reference.langchain.com/javascript/langchain/browser/ToolApprovalDecision)（浏览器入口）
- [`ToolApprovalRequest`](https://reference.langchain.com/javascript/langchain/browser/ToolApprovalRequest)（浏览器入口）
- [`ToolCallHandler`](https://reference.langchain.com/javascript/langchain/browser/ToolCallHandler)（浏览器入口）：定义工具调用包装钩子用于执行工具的处理函数。
- [`ToolCallLimitConfig`](https://reference.langchain.com/javascript/langchain/browser/ToolCallLimitConfig)（浏览器入口）
- [`ToolCallStreamUnion`](https://reference.langchain.com/javascript/langchain/browser/ToolCallStreamUnion)（浏览器入口）
- [`ToolErrorHandler`](https://reference.langchain.com/javascript/langchain/browser/ToolErrorHandler)（浏览器入口）
- [`ToolRetryMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/ToolRetryMiddlewareConfig)（浏览器入口）
- [`ToolRuntime`](https://reference.langchain.com/javascript/langchain/browser/ToolRuntime)（浏览器入口）
- [`ToolsToMessageToolSet`](https://reference.langchain.com/javascript/langchain/browser/ToolsToMessageToolSet)（浏览器入口）
- [`UserInput`](https://reference.langchain.com/javascript/langchain/browser/UserInput)（浏览器入口）
- [`WhenPredicate`](https://reference.langchain.com/javascript/langchain/browser/WhenPredicate)（浏览器入口）
- [`WithStateGraphNodes`](https://reference.langchain.com/javascript/langchain/browser/WithStateGraphNodes)（浏览器入口）
- [`WrapModelCallHandler`](https://reference.langchain.com/javascript/langchain/browser/WrapModelCallHandler)（浏览器入口）：定义模型调用包装钩子用于调用模型的处理函数。
- [`WrapModelCallHook`](https://reference.langchain.com/javascript/langchain/browser/WrapModelCallHook)（浏览器入口）：定义用于包装模型调用的 `wrapModelCall` 钩子。
- [`WrapToolCallHook`](https://reference.langchain.com/javascript/langchain/browser/WrapToolCallHook)（浏览器入口）：定义用于包装工具执行的 `wrapToolCall` 钩子。
- [`ChatModelProvider`](https://reference.langchain.com/javascript/langchain/chat_models/universal/ChatModelProvider)
- [`ConfigurableFields`](https://reference.langchain.com/javascript/langchain/chat_models/universal/ConfigurableFields)
- [`Audio`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Multimodal/Audio)（包入口）
- [`BaseDataRecord`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Multimodal/BaseDataRecord)（包入口）
- [`Data`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Multimodal/Data)（包入口）
- [`DataRecord`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Multimodal/DataRecord)（包入口）
- [`DataRecordBase64`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Multimodal/DataRecordBase64)（包入口）
- [`DataRecordFileId`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Multimodal/DataRecordFileId)（包入口）
- [`DataRecordUrl`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Multimodal/DataRecordUrl)（包入口）
- [`File`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Multimodal/File)（包入口）
- [`Image`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Multimodal/Image)（包入口）
- [`PlainText`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Multimodal/PlainText)（包入口）
- [`Standard`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Multimodal/Standard)（包入口）
- [`Video`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Multimodal/Video)（包入口）
- [`Standard`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Tools/Standard)（包入口）
- [`Data`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Data)（包入口）
- [`Multimodal`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Multimodal)（包入口）
- [`Standard`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Standard)（包入口）
- [`Tools`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Tools)（包入口）
- [`AfterAgentHook`](https://reference.langchain.com/javascript/langchain/index/AfterAgentHook)（包入口）：定义 `afterAgent` 生命周期钩子的类型。
- [`AfterModelHook`](https://reference.langchain.com/javascript/langchain/index/AfterModelHook)（包入口）：定义 `afterModel` 生命周期钩子的类型。
- [`AgentRunStream`](https://reference.langchain.com/javascript/langchain/index/AgentRunStream)（包入口）
- [`AnyAgentMiddleware`](https://reference.langchain.com/javascript/langchain/index/AnyAgentMiddleware)（包入口）：为智能体配置中的中间件数组提供通用类型。
- [`AnyAnnotationRoot`](https://reference.langchain.com/javascript/langchain/index/AnyAnnotationRoot)（包入口）
- [`BedrockConversePromptCachingMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/BedrockConversePromptCachingMiddlewareConfig)（包入口）
- [`BeforeAgentHook`](https://reference.langchain.com/javascript/langchain/index/BeforeAgentHook)（包入口）：定义 `beforeAgent` 生命周期钩子的类型。
- [`BeforeModelHook`](https://reference.langchain.com/javascript/langchain/index/BeforeModelHook)（包入口）：定义 `beforeModel` 生命周期钩子的类型。
- [`BuiltInPIIType`](https://reference.langchain.com/javascript/langchain/index/BuiltInPIIType)（包入口）
- [`CombineStreamTransformers`](https://reference.langchain.com/javascript/langchain/index/CombineStreamTransformers)（包入口）
- [`CombineTools`](https://reference.langchain.com/javascript/langchain/index/CombineTools)（包入口）
- [`CreateAgentParams`](https://reference.langchain.com/javascript/langchain/index/CreateAgentParams)（包入口）：配置智能体使用的模型、工具、中间件及状态和输出格式。
- [`Decision`](https://reference.langchain.com/javascript/langchain/index/Decision)（包入口）
- [`DecisionType`](https://reference.langchain.com/javascript/langchain/index/DecisionType)（包入口）
- [`DefaultMiddlewareTypeConfig`](https://reference.langchain.com/javascript/langchain/index/DefaultMiddlewareTypeConfig)（包入口）
- [`DescriptionFactory`](https://reference.langchain.com/javascript/langchain/index/DescriptionFactory)（包入口）
- [`DynamicSystemPromptMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/DynamicSystemPromptMiddlewareConfig)（包入口）
- [`ExtractZodArrayTypes`](https://reference.langchain.com/javascript/langchain/index/ExtractZodArrayTypes)（包入口）
- [`HeadlessTool`](https://reference.langchain.com/javascript/langchain/index/HeadlessTool)（包入口）
- [`HeadlessToolFields`](https://reference.langchain.com/javascript/langchain/index/HeadlessToolFields)（包入口）
- [`HeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain/index/HeadlessToolImplementation)（包入口）
- [`HumanInTheLoopMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/HumanInTheLoopMiddlewareConfig)（包入口）
- [`InferAgentContext`](https://reference.langchain.com/javascript/langchain/index/InferAgentContext)（包入口）
- [`InferAgentContextSchema`](https://reference.langchain.com/javascript/langchain/index/InferAgentContextSchema)（包入口）
- [`InferAgentMiddleware`](https://reference.langchain.com/javascript/langchain/index/InferAgentMiddleware)（包入口）
- [`InferAgentResponse`](https://reference.langchain.com/javascript/langchain/index/InferAgentResponse)（包入口）
- [`InferAgentState`](https://reference.langchain.com/javascript/langchain/index/InferAgentState)（包入口）
- [`InferAgentStateSchema`](https://reference.langchain.com/javascript/langchain/index/InferAgentStateSchema)（包入口）
- [`InferAgentStreamTransformers`](https://reference.langchain.com/javascript/langchain/index/InferAgentStreamTransformers)（包入口）
- [`InferAgentTools`](https://reference.langchain.com/javascript/langchain/index/InferAgentTools)（包入口）
- [`InferAgentType`](https://reference.langchain.com/javascript/langchain/index/InferAgentType)（包入口）
- [`InferChannelType`](https://reference.langchain.com/javascript/langchain/index/InferChannelType)（包入口）
- [`InferContextInput`](https://reference.langchain.com/javascript/langchain/index/InferContextInput)（包入口）
- [`InferMergedInputState`](https://reference.langchain.com/javascript/langchain/index/InferMergedInputState)（包入口）
- [`InferMergedState`](https://reference.langchain.com/javascript/langchain/index/InferMergedState)（包入口）
- [`InferMiddlewareContext`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareContext)（包入口）
- [`InferMiddlewareContextInput`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareContextInput)（包入口）
- [`InferMiddlewareContextInputs`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareContextInputs)（包入口）
- [`InferMiddlewareContexts`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareContexts)（包入口）
- [`InferMiddlewareContextSchema`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareContextSchema)（包入口）
- [`InferMiddlewareFullContext`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareFullContext)（包入口）
- [`InferMiddlewareInputState`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareInputState)（包入口）
- [`InferMiddlewareInputStates`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareInputStates)（包入口）
- [`InferMiddlewareSchema`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareSchema)（包入口）
- [`InferMiddlewareState`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareState)（包入口）
- [`InferMiddlewareStates`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareStates)（包入口）
- [`InferMiddlewareStreamTransformers`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareStreamTransformers)（包入口）
- [`InferMiddlewareStreamTransformersArray`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareStreamTransformersArray)（包入口）
- [`InferMiddlewareStreamTransformersFromConfig`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareStreamTransformersFromConfig)（包入口）
- [`InferMiddlewareTools`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareTools)（包入口）
- [`InferMiddlewareToolsArray`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareToolsArray)（包入口）
- [`InferMiddlewareToolsFromConfig`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareToolsFromConfig)（包入口）
- [`InferMiddlewareType`](https://reference.langchain.com/javascript/langchain/index/InferMiddlewareType)（包入口）
- [`InferSchemaInput`](https://reference.langchain.com/javascript/langchain/index/InferSchemaInput)（包入口）
- [`InferSchemaUpdateType`](https://reference.langchain.com/javascript/langchain/index/InferSchemaUpdateType)（包入口）
- [`InferSchemaValue`](https://reference.langchain.com/javascript/langchain/index/InferSchemaValue)（包入口）
- [`InferSchemaValueType`](https://reference.langchain.com/javascript/langchain/index/InferSchemaValueType)（包入口）
- [`InterruptOnConfig`](https://reference.langchain.com/javascript/langchain/index/InterruptOnConfig)（包入口）
- [`JumpTo`](https://reference.langchain.com/javascript/langchain/index/JumpTo)（包入口）：表示智能体内部路由使用的目标。
- [`JumpToTarget`](https://reference.langchain.com/javascript/langchain/index/JumpToTarget)（包入口）：指定中间件可以请求跳转到的公开目标。
- [`LLMToolSelectorConfig`](https://reference.langchain.com/javascript/langchain/index/LLMToolSelectorConfig)（包入口）
- [`MiddlewareResult`](https://reference.langchain.com/javascript/langchain/index/MiddlewareResult)（包入口）：约束中间件钩子返回的状态更新和可选的跳转目标。
- [`ModelCallLimitMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ModelCallLimitMiddlewareConfig)（包入口）
- [`ModelRetryMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ModelRetryMiddlewareConfig)（包入口）
- [`N`](https://reference.langchain.com/javascript/langchain/index/N)（包入口）
- [`NormalizedSchemaInput`](https://reference.langchain.com/javascript/langchain/index/NormalizedSchemaInput)（包入口）
- [`NormalizedSchemaUpdate`](https://reference.langchain.com/javascript/langchain/index/NormalizedSchemaUpdate)（包入口）
- [`PIIDetector`](https://reference.langchain.com/javascript/langchain/index/PIIDetector)（包入口）
- [`PIIMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/PIIMiddlewareConfig)（包入口）
- [`PIIStrategy`](https://reference.langchain.com/javascript/langchain/index/PIIStrategy)（包入口）
- [`PromptCachingMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/PromptCachingMiddlewareConfig)（包入口）
- [`ProviderToolSearchMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ProviderToolSearchMiddlewareConfig)（包入口）
- [`ResolveAgentTypeConfig`](https://reference.langchain.com/javascript/langchain/index/ResolveAgentTypeConfig)（包入口）
- [`ResolveMiddlewareTypeConfig`](https://reference.langchain.com/javascript/langchain/index/ResolveMiddlewareTypeConfig)（包入口）
- [`ResponseFormat`](https://reference.langchain.com/javascript/langchain/index/ResponseFormat)（包入口）：表示工具策略或提供商原生策略。
- [`ResponseFormatUndefined`](https://reference.langchain.com/javascript/langchain/index/ResponseFormatUndefined)（包入口）：标记未定义结构化输出格式。
- [`Runtime`](https://reference.langchain.com/javascript/langchain/index/Runtime)（包入口）：描述可从中间件访问的运行时上下文。
- [`SummarizationMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/SummarizationMiddlewareConfig)（包入口）
- [`ToAnnotationRoot`](https://reference.langchain.com/javascript/langchain/index/ToAnnotationRoot)（包入口）
- [`Todo`](https://reference.langchain.com/javascript/langchain/index/Todo)（包入口）
- [`TokenCounter`](https://reference.langchain.com/javascript/langchain/index/TokenCounter)（包入口）
- [`ToolApprovalDecision`](https://reference.langchain.com/javascript/langchain/index/ToolApprovalDecision)（包入口）
- [`ToolApprovalRequest`](https://reference.langchain.com/javascript/langchain/index/ToolApprovalRequest)（包入口）
- [`ToolCallHandler`](https://reference.langchain.com/javascript/langchain/index/ToolCallHandler)（包入口）：定义工具调用包装钩子用于执行工具的处理函数。
- [`ToolCallLimitConfig`](https://reference.langchain.com/javascript/langchain/index/ToolCallLimitConfig)（包入口）
- [`ToolCallStreamUnion`](https://reference.langchain.com/javascript/langchain/index/ToolCallStreamUnion)（包入口）
- [`ToolErrorHandler`](https://reference.langchain.com/javascript/langchain/index/ToolErrorHandler)（包入口）
- [`ToolRetryMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/ToolRetryMiddlewareConfig)（包入口）
- [`ToolRuntime`](https://reference.langchain.com/javascript/langchain/index/ToolRuntime)（包入口）
- [`ToolsToMessageToolSet`](https://reference.langchain.com/javascript/langchain/index/ToolsToMessageToolSet)（包入口）
- [`UserInput`](https://reference.langchain.com/javascript/langchain/index/UserInput)（包入口）
- [`WhenPredicate`](https://reference.langchain.com/javascript/langchain/index/WhenPredicate)（包入口）
- [`WithStateGraphNodes`](https://reference.langchain.com/javascript/langchain/index/WithStateGraphNodes)（包入口）
- [`WrapModelCallHandler`](https://reference.langchain.com/javascript/langchain/index/WrapModelCallHandler)（包入口）：定义模型调用包装钩子用于调用模型的处理函数。
- [`WrapModelCallHook`](https://reference.langchain.com/javascript/langchain/index/WrapModelCallHook)（包入口）：定义用于包装模型调用的 `wrapModelCall` 钩子。
- [`WrapToolCallHook`](https://reference.langchain.com/javascript/langchain/index/WrapToolCallHook)（包入口）：定义用于包装工具执行的 `wrapToolCall` 钩子。
- [`Serialized`](https://reference.langchain.com/javascript/langchain/load/serializable/Serialized)
- [`HeadlessTool`](https://reference.langchain.com/javascript/langchain/tools/HeadlessTool)
- [`HeadlessToolFields`](https://reference.langchain.com/javascript/langchain/tools/HeadlessToolFields)
- [`HeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain/tools/HeadlessToolImplementation)
- [`PIIRedactionMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/browser/PIIRedactionMiddlewareConfig)（浏览器入口）
- [`DataContentBlock`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Data/DataContentBlock)（包入口）
- [`DataContentBlockType`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Data/DataContentBlockType)（包入口）
- [`StandardAudioBlock`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Data/StandardAudioBlock)（包入口）
- [`StandardFileBlock`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Data/StandardFileBlock)（包入口）
- [`StandardImageBlock`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Data/StandardImageBlock)（包入口）
- [`StandardTextBlock`](https://reference.langchain.com/javascript/langchain/index/ContentBlock/Data/StandardTextBlock)（包入口）
- [`PIIRedactionMiddlewareConfig`](https://reference.langchain.com/javascript/langchain/index/PIIRedactionMiddlewareConfig)（包入口）

