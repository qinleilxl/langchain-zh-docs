---
descriptionZh: 把智能体写成一组项目文件，由 LangSmith 负责运行 Deep Agents 和部署服务。
---

# 托管版 Deep Agents

Managed Deep Agents（MDA）适合需要处理长任务、又不想自己部署 Agent Server 的团队。你定义业务逻辑：智能体用哪个模型、遵守什么指令、可以调用哪些工具，以及何时加载技能。LangSmith 提供相同的 [开源 Deep Agents 运行框架](https://docs.langchain.com/oss/python/deepagents/overview) 和托管的 Agent Server，后者提供线程（thread）、运行（run）、流式输出与 MCP 调用入口。

该服务处于公开测试阶段。使用 LangSmith Cloud，或者在自己的云环境（BYOC）中部署时，请先核对 [平台支持与部署条件（官方英文）](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy)。

## 一个项目包含什么 {#project-files}

| 文件或目录 | 作用 |
| --- | --- |
| `agent.py` | 必需。用 `define_deep_agent` 声明名称、模型和工具 |
| `instructions.md` | 为智能体设定角色、任务边界和答复方式 |
| `skills/` | 按任务需要加载的操作指南，例如如何整理并验证研究材料 |
| `tools/`、`tools/mcp.py` | 分别放置自定义工具和 MCP 连接器 |
| `middleware/` | 在模型或工具调用前后添加自定义逻辑 |
| `memory.py`、`identity.py` | 可选。分别处理长期记忆和多人使用时的身份隔离 |
| `sandbox/`、`channels/`、`schedules/`、`evals/` | 按需增加沙盒、消息渠道、定时计划和评估 |

部署时，项目指令和技能可同步到 LangSmith Context Hub。若多个用户使用同一部署，请提前决定哪些状态按用户隔离、哪些工具使用用户单独授权的连接，避免在线程之间混用数据。

## 快速开始：本地验证后再部署 {#quickstart}

准备 Python、`uv`、模型提供商凭据和 LangSmith 工作区。按以下步骤从脚手架开始：

```bash
uvx --from managed-deepagents mda init research-assistant
cd research-assistant
```

1. 按提供商要求在本地 `.env` 中配置模型凭据和 `LANGSMITH_API_KEY`。不要把 `.env` 提交到仓库。
2. 编辑 `instructions.md`，说明角色、允许使用的信息和输出要求；在 `agent.py` 中设置 `model`，把工具加入 `tools`。首次验证可以先不添加具有写入权限的工具。
3. 安装依赖并启动本地开发服务：

```bash
uv sync
uv run mda dev
```

CLI 会启动本地 Agent Server，并打开 LangSmith Studio 供你测试。发送一条知道预期结果的请求，在轨迹中检查是否执行了正确的工具以及输出是否符合要求。准备好发布时，托管部署使用 `uv run mda deploy`；BYOC 的镜像仓库等额外参数请查阅 [官方快速开始（英文）](https://docs.langchain.com/langsmith/python/managed-deep-agents-quickstart)。

## 托管版与开源 SDK 的区别 {#relationship-to-deep-agents}

开源 SDK 的 `create_deep_agent` 返回可直接调用的已编译智能体，由你的应用选择后端、存储和检查点。托管版使用 `define_deep_agent` 返回定义，随后由 LangSmith 的运行服务补上托管组件并编译。底层规划、文件工具和子智能体机制相同，差别主要在运行环境由谁配置。

- 想自己控制生命周期，参阅 [Deep Agents SDK 中文指南](https://docs.langchain.com/oss/python/deepagents/overview)。
- 想调试执行过程，参阅 [Studio](/docs/studio/) 和 [LangSmith 可观测性](/docs/observability/) 中文指南。
- 想在现有项目上增加记忆与定时运行，参阅 [官方进阶教程（英文）](https://docs.langchain.com/langsmith/python/managed-deep-agents-tutorial)。
