---
title: "Sandbox integrations"
titleZh: "沙箱集成"
source: "https://docs.langchain.com/oss/python/integrations/sandboxes/index"
status: "translated"
descriptionZh: "使用 LangChain Python 接入各类沙箱供应商。"
---

# 沙箱集成

沙箱是隔离的执行环境，能安全运行智能体生成的代码。有关详细信息，请参阅[沙箱](/oss/deepagents/sandboxes)。


> **集成组件**
>
> 箭头表示常见的检索流程。加粗的组件是本页的主题。
>
> **典型检索流程**：[文档加载器](/oss/python/integrations/document_loaders) → [文本切分器](/oss/python/integrations/splitters) → [嵌入模型](/oss/python/integrations/embeddings) → [向量存储](/oss/python/integrations/vectorstores) → [检索器](/oss/python/integrations/retrievers) → [对话模型](/oss/python/integrations/chat)
>
> **智能体能力**：[工具](/oss/python/integrations/tools) · [中间件](/oss/python/integrations/middleware)
>
> **执行与状态**：**沙箱（当前页）** · [后端](/oss/python/integrations/backends) · [检查点存储器](/oss/python/integrations/checkpointers) · [长期记忆存储](/oss/python/integrations/long-term-memory)



| 集成 | 下载次数 |
| :--- | :--- |
| [`DatabricksSandbox`](/oss/integrations/sandboxes/databricks) | <span data-sort-value="522000"><a href="https://pypi.org/project/databricks-langchain/" target="_blank"><img src="https://static.pepy.tech/badge/databricks-langchain/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`DaytonaSandbox`](/oss/integrations/sandboxes/daytona) | <span data-sort-value="244000"><a href="https://pypi.org/project/langchain-daytona/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-daytona/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`ModalSandbox`](/oss/integrations/sandboxes/modal) | <span data-sort-value="145000"><a href="https://pypi.org/project/langchain-modal/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-modal/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`AgentCoreSandbox`](/oss/integrations/sandboxes/aws) | <span data-sort-value="76000"><a href="https://pypi.org/project/langchain-agentcore-codeinterpreter/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-agentcore-codeinterpreter/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`VercelSandbox`](https://vercel.com/docs/sandbox) | <span data-sort-value="34000"><a href="https://pypi.org/project/langchain-vercel-sandbox/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-vercel-sandbox/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`E2BSandbox`](https://e2b.dev/docs) | <span data-sort-value="12000"><a href="https://pypi.org/project/langchain-e2b/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-e2b/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`RunloopSandbox`](https://docs.runloop.ai/docs/overview/what-is-runloop) | <span data-sort-value="8000"><a href="https://pypi.org/project/langchain-runloop/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-runloop/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OpenSandboxBackend`](https://github.com/AyushSonuu/langchain-sandbox-opensandbox#readme) | <span data-sort-value="7000"><a href="https://pypi.org/project/langchain-sandbox-opensandbox/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-sandbox-opensandbox/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OpenShellSandbox`](https://github.com/langchain-ai/langchain-nvidia/tree/main/libs/openshell) | <span data-sort-value="944"><a href="https://pypi.org/project/langchain-nvidia-openshell/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-nvidia-openshell/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`OpsenSandbox`](https://opsen.dev/docs) | <span data-sort-value="679"><a href="https://pypi.org/project/langchain-opsen/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-opsen/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`LizardSandbox`](https://github.com/lizard-build/langchain-lizard#readme) | <span data-sort-value="482"><a href="https://pypi.org/project/langchain-lizard/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-lizard/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`KubernetesSandbox`](https://gitlab.com/bitkaio/langchain/kubernetes-sandbox) | <span data-sort-value="442"><a href="https://pypi.org/project/langchain-kubernetes/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-kubernetes/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Agent37Sandbox`](https://www.agent37.com/docs/agents-api/langchain) | <span data-sort-value="413"><a href="https://pypi.org/project/langchain-agent37/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-agent37/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`NonoSandbox`](https://github.com/always-further/langchain-nono) | <span data-sort-value="394"><a href="https://pypi.org/project/langchain-nono/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-nono/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`IsloSandbox`](https://docs.islo.dev) | <span data-sort-value="370"><a href="https://pypi.org/project/langchain-islo/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-islo/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`PrizedSandbox`](https://prized.dev/docs/sandboxes-langchain?utm_source=langchain&utm_medium=listing&utm_campaign=lw-sdk) | <span data-sort-value="347"><a href="https://pypi.org/project/langchain-prized/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-prized/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`RuntimeSandbox`](https://withruntime.com/docs/langchain) | <span data-sort-value="338"><a href="https://pypi.org/project/langchain-withruntime/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-withruntime/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`NovitaSandbox`](https://github.com/novitalabs/langchain-novita) | <span data-sort-value="324"><a href="https://pypi.org/project/langchain-novita/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-novita/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`UpstashBoxSandbox`](https://upstash.com/docs/box/overall/quickstart) | <span data-sort-value="307"><a href="https://pypi.org/project/langchain-upstash-box/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-upstash-box/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`BriqSandbox`](https://github.com/briq-cloud/langchain-briq#readme) | <span data-sort-value="291"><a href="https://pypi.org/project/langchain-briq/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-briq/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`Leap0Sandbox`](https://leap0.dev/docs) | <span data-sort-value="289"><a href="https://pypi.org/project/langchain-leap0/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-leap0/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`BaponiSandbox`](https://baponi.ai/docs/guides/deep-agents) | <span data-sort-value="279"><a href="https://pypi.org/project/langchain-baponi/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-baponi/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`SuperserveSandbox`](https://docs.superserve.ai/introduction) | <span data-sort-value="256"><a href="https://pypi.org/project/langchain-superserve/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-superserve/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`WBXSandbox`](https://github.com/WBX-Sandbox/langchain-wbxsandbox#readme) | <span data-sort-value="120"><a href="https://pypi.org/project/langchain-wbxsandbox/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-wbxsandbox/month" alt="每月下载次数" noZoom class="rounded not-prose" /></a></span> |
| [`BoxdSandbox`](https://github.com/boxd-sh/boxd-langchain#readme) | <span data-sort-value="-1">N/A</span> |
| [`LangSmith sandbox`](/oss/integrations/sandboxes/langsmith) | <span data-sort-value="-1">N/A</span> |
| [`NoMacSandbox`](https://github.com/NoMac-app/langchain-nomac#readme) | <span data-sort-value="-1">N/A</span> |



如需贡献沙箱，请参阅[实现沙箱集成](/oss/contributing/implement-langchain)。
