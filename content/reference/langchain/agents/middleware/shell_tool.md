---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool"
title: "shell_tool"
qualifiedName: "langchain.agents.middleware.shell_tool"
descriptionZh: "为智能体提供持久 Shell 工具的中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

为智能体提供持久 Shell 工具的中间件。

## 属性 {#properties}

- <span id="member-SHELL_TEMP_PREFIX-0"></span>[`SHELL_TEMP_PREFIX`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/SHELL_TEMP_PREFIX)：Shell 中间件创建临时工作目录时使用的名称前缀。
- <span id="member-PrivateStateAttr-1"></span>[`PrivateStateAttr`](https://reference.langchain.com/python/langchain/agents/middleware/types/PrivateStateAttr)：标记状态字段仅供当前中间件内部使用的注解。
- <span id="member-ResponseT-2"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)：表示结构化响应类型的类型变量；未指定时默认为 `Any`。
- <span id="member-LOGGER-3"></span>[`LOGGER`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/LOGGER)：Shell 工具模块使用的标准库日志记录器。
- <span id="member-DEFAULT_TOOL_DESCRIPTION-4"></span>[`DEFAULT_TOOL_DESCRIPTION`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/DEFAULT_TOOL_DESCRIPTION)：模型收到的默认 Shell 工具说明，包括工作目录、路径、命令超时和输出截断等使用约定。
- <span id="member-SHELL_TOOL_NAME-5"></span>[`SHELL_TOOL_NAME`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/SHELL_TOOL_NAME)：注册 Shell 工具时使用的默认名称：`'shell'`。

## 类 {#classes}

- <span id="member-BaseExecutionPolicy-0"></span>[`BaseExecutionPolicy`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy)：持久 Shell 会话的执行策略接口。
- <span id="member-CodexSandboxExecutionPolicy-1"></span>[`CodexSandboxExecutionPolicy`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/CodexSandboxExecutionPolicy)：通过 Codex CLI 沙箱启动 Shell。
- <span id="member-DockerExecutionPolicy-2"></span>[`DockerExecutionPolicy`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy)：在专用 Docker 容器内运行 Shell。
- <span id="member-HostExecutionPolicy-3"></span>[`HostExecutionPolicy`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/HostExecutionPolicy)：直接在主机上运行 Shell。
- <span id="member-PIIDetectionError-4"></span>[`PIIDetectionError`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIDetectionError)：配置为阻止检出的敏感值时抛出此异常。
- <span id="member-PIIMatch-5"></span>[`PIIMatch`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIMatch)：表示一项检出的敏感数据。
- <span id="member-RedactionRule-6"></span>[`RedactionRule`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/RedactionRule)：配置单一类型的个人身份信息（PII）的处理方式。
- <span id="member-ResolvedRedactionRule-7"></span>[`ResolvedRedactionRule`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/ResolvedRedactionRule)：已解析、可直接执行的脱敏规则。
- <span id="member-AgentMiddleware-8"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-9"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-ShellToolState-10"></span>[`ShellToolState`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolState)：用于记录 Shell 会话资源的智能体状态扩展。
- <span id="member-CommandExecutionResult-11"></span>[`CommandExecutionResult`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/CommandExecutionResult)：命令执行的结构化结果。
- <span id="member-ShellSession-12"></span>[`ShellSession`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellSession)：支持依次执行命令的持久 Shell 会话。
- <span id="member-ShellToolMiddleware-13"></span>[`ShellToolMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware)：为智能体注册一个复用同一 Shell 会话的工具。
