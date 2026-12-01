---
title: Implement a LangChain integration
titleZh: 实现 LangChain 集成
source: https://docs.langchain.com/oss/python/contributing/implement-langchain
status: translated
descriptionZh: 为聊天模型、嵌入模型、工具、中间件、检查点存储或沙箱实现标准接口。
---

# 实现 LangChain 集成

集成包是用户可以安装到项目中的 Python 软件包。它实现一个或多个符合 LangChain 接口规范的组件。

LangChain 组件继承 [`langchain-core`](https://github.com/langchain-ai/langchain/tree/master/libs/core) 中的基类，例如[聊天模型](/oss/python/integrations/chat)、[工具](/oss/python/integrations/tools)和[检索器](/oss/python/integrations/retrievers)。

集成包通常至少要实现其中一种组件的子类。展开下面的选项卡查看各类型的说明。

> [tab] 聊天模型
>
> 聊天模型是 [`BaseChatModel`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel) 的子类。它们实现用于生成聊天补全、处理消息格式和管理模型参数的方法。
>
> > [!WARNING]
> >
> > 聊天模型集成指南尚在编写。可以先阅读[聊天模型概念指南](/oss/python/langchain/models)，了解聊天模型的工作方式，也可参考 [LangChain 仓库](https://github.com/langchain-ai/langchain/tree/master/libs/partners)中的现有集成。

> [tab] 嵌入模型
>
> 嵌入模型是 [`Embeddings`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings) 的子类。
>
> > [!WARNING]
> >
> > 嵌入模型集成指南尚在编写。可以先阅读[嵌入模型概念指南](/oss/python/integrations/embeddings)，了解 LangChain 嵌入模型的工作方式。

> [tab] 工具
>
> 工具主要有两个用途：
>
> 1. 定义输入模式（或参数模式）。把它与文本请求一并交给支持工具调用的聊天模型，使模型生成工具调用，也就是调用工具时所需的参数。
> 2. 接收上一步生成的工具调用、执行操作，然后返回可以作为 `ToolMessage` 传回聊天模型的结果。
>
> 工具类必须继承 [`BaseTool`](https://reference.langchain.com/python/langchain-core/tools/base/BaseTool)。子类应实现接口的 3 个属性与 2 个方法。
>
> > [!WARNING]
> >
> > 工具集成指南尚在编写。可以先阅读[工具概念指南](/oss/python/langchain/tools)，了解 LangChain 工具的工作方式。

> [tab] 中间件
>
> [中间件](/oss/python/langchain/middleware/overview)可以在模型调用、工具调用以及智能体生命周期事件中设置钩子，从而调整智能体行为。中间件类继承 [`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)。
>
> 在构建集成之前，请阅读[自定义中间件指南](/oss/python/langchain/middleware/custom)，了解钩子、状态更新及中间件模式。
>
> 中间件集成通常分为两类：
>
> | 类型 | 说明 | 示例 |
> | --- | --- | --- |
> | **提供商专用** | 使用某个提供商特有的能力 | 提示词缓存、原生工具执行、内容审核 |
> | **跨提供商** | 可配合任意模型或工具 | 速率限制、个人身份信息（PII）检测、日志、护栏 |
>
> 提供商专用中间件放在该提供商的集成包内，例如 `langchain-anthropic`。跨提供商中间件可以作为独立软件包发布。
>
> 也可参考以下中间件集成：
>
> <CardGroup cols={2}>
> <Card title="OpenAI 内容审核" href="/oss/python/integrations/middleware/openai">
> 单个中间件，提供配置选项和退出行为。
> </Card>
> <Card title="Anthropic 中间件" href="/oss/python/integrations/middleware/anthropic">
> 包含多个中间件类，支持提示词缓存、工具、记忆和文件搜索。
> </Card>
> <Card title="AWS 提示词缓存" href="/oss/python/integrations/middleware/aws">
> 提供商专用的提示词缓存，附有不同模型的行为表。
> </Card>
> <Card title="自定义中间件指南" href="/oss/python/langchain/middleware/custom">
> 钩子、状态更新与模式的完整参考。
> </Card>
> </CardGroup>

> [tab] 检查点存储器
>
> 检查点存储器为 LangGraph 提供[持久化](/oss/python/langgraph/persistence)，使智能体能够保存状态并在后续交互中恢复。
>
> 参阅 [LangGraph 仓库](https://github.com/langchain-ai/langgraph/tree/main/libs)中的现有检查点存储集成，了解如何实现。

> [tab] 沙箱
>
> 沙箱集成让 [Deep Agents](/oss/python/deepagents/overview) 在隔离环境下运行代码。
>
> 实现 Deep Agents 的 [`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol)。该协议包括 `execute()`、异步版本，以及 `ls`、`read`、`write`、`edit`、`glob` 和 `grep` 等文件系统工具方法。
>
> 如果沙箱环境可以执行 Shell 命令且有 `python3`，通常应继承 [`BaseSandbox`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox)。`BaseSandbox` 通过 `python3` 提供文件系统操作，因此主要实现 `execute()`、`upload_files()`、`download_files()` 和 `id` 即可。
>
> ```python Example BaseSandbox scaffold expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from __future__ import annotations
>
> from deepagents.backends.protocol import (
>     ExecuteResponse,
>     FileDownloadResponse,
>     FileUploadResponse,
> )
> from deepagents.backends.sandbox import BaseSandbox  # [!code highlight]
>
>
> class MySandbox(BaseSandbox):
>     def __init__(self, client: MySandboxSdkClient) -> None:
>         self._client = client
>
>     @property
>     def id(self) -> str:
>         return self._client.sandbox_id
>
>     def execute(
>         self,
>         command: str,
>         *,
>         timeout: int | None = None,
>     ) -> ExecuteResponse:
>         # Execute `command` in your sandbox and map the provider response
>         # into ExecuteResponse.
>         result = self._client.run(command=command, timeout=timeout)
>         output = result.stdout or ""
>         if result.stderr:
>             output += f"\n<stderr>{result.stderr}</stderr>"
>         return ExecuteResponse(
>             output=output,
>             exit_code=result.exit_code,
>             truncated=False,
>         )
>
>     def upload_files(
>         self,
>         files: list[tuple[str, bytes]],
>     ) -> list[FileUploadResponse]:
>         # Validate paths, batch requests where possible, and map provider
>         # results back into FileUploadResponse objects in input order.
>         # Only catch and normalize errors that an LLM can plausibly retry
>         # or fix, such as invalid_path or file_not_found.
>         return self._client.upload_files(files)
>
>     def download_files(self, paths: list[str]) -> list[FileDownloadResponse]:
>         # Validate paths, batch requests where possible, and map provider
>         # results back into FileDownloadResponse objects in input order.
>         # Only catch and normalize errors that an LLM can plausibly retry
>         # or fix, such as invalid_path or file_not_found.
>         return self._client.download_files(paths)
>
>     async def aexecute(
>         self,
>         command: str,
>         *,
>         timeout: int | None = None,
>     ) -> ExecuteResponse:
>         ...
>
>     async def aupload_files(
>         self,
>         files: list[tuple[str, bytes]],
>     ) -> list[FileUploadResponse]:
>         ...
>
>     async def adownload_files(
>         self,
>         paths: list[str],
>     ) -> list[FileDownloadResponse]:
>         ...
> ```
>
> ## 测试集成 {#test-your-integration}
>
> 用[沙箱标准测试套件](/oss/python/contributing/standard-tests-langchain#sandbox-integrations)验证集成。Python 套件使用 `langchain_tests.integration_tests` 中的 `SandboxIntegrationTests`。继承该类并提供 `sandbox` fixture，让它生成一个初始状态干净的 `SandboxBackendProtocol` 实例。
>
> ```python Example sandbox standard test setup expandable theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from __future__ import annotations
>
> from collections.abc import Iterator
>
> import pytest
> from deepagents.backends.protocol import SandboxBackendProtocol
> from langchain_tests.integration_tests import SandboxIntegrationTests
>
> from langchain_myprovider import MySandbox
> from myprovider_sdk import MySandboxSdkClient
>
>
> class TestMySandboxStandard(SandboxIntegrationTests):
>     @pytest.fixture(scope="class")
>     def sandbox(self) -> Iterator[SandboxBackendProtocol]:
>         client = MySandboxSdkClient()
>         backend = MySandbox(client=client)
>         try:
>             yield backend
>         finally:
>             # Replace this with your provider's cleanup logic.
>             client.delete_sandbox(backend.id)
> ```
>
> 将示例放到 `tests/integration_tests/test_sandbox.py` 等文件中。标准套件会执行文件系统与命令执行相关的断言。
>
> **参考实现**：[Daytona 合作方集成](https://github.com/langchain-ai/deepagents/tree/main/libs/partners/daytona)继承 `BaseSandbox`，并实现 `execute()`、`upload_files()`、`download_files()` 和 `id`。

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/contributing/implement-langchain.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
