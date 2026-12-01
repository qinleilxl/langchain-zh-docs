---
title: "Add a sandbox to Managed Deep Agents"
titleZh: "为 Managed Deep Agents 添加沙盒"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes"
descriptionZh: "为托管智能体配置隔离的文件系统和 Shell。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 为 Managed Deep Agents 添加沙盒

> 为托管智能体配置隔离的文件系统和 Shell。

沙盒为托管智能体提供隔离的文件系统和 Shell，用于处理文件、运行代码与执行命令。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

把沙盒声明放到 `sandbox/` 下。仅在需要预构建快照时添加 `sandbox/setup.sh`：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
  agent.py
  sandbox/
    __init__.py
    setup.sh   # optional
```

完整目录布局见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。

## 配置沙盒 {#configure-a-sandbox}

当智能体需要写入文件、运行代码或执行 Shell 命令时，请使用沙盒。

`mda init` 会生成沙盒声明。只要存在 `sandbox/` 目录，Managed Deep Agents 就会启用沙盒。

`mda init` 不会创建 `setup.sh`。如果希望在快照中安装软件包、克隆目录树或以其他方式改动镜像，请自行添加这个文件。

Managed Deep Agents 使用 [LangSmith Sandboxes](https://docs.langchain.com/langsmith/sandboxes.md) 作为后端。始终是每个持久线程复用一个沙盒。

用 `define_sandbox` 声明沙盒：

```python sandbox/__init__.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_sandbox

sandbox = define_sandbox(
    idle_ttl_seconds=600,
    default_timeout=600,
)
```

| 选项 | 默认值 | 说明 |
| - | - | - |
| `idle_ttl_seconds` | `600` | 沙盒及其内容因闲置而删除前的秒数。删除后不可恢复。 |
| `default_timeout` | `600` | 每条命令允许执行的秒数。 |

## 配置沙盒代理 {#configure-the-sandbox-proxy}

沙盒代理向匹配的出站请求注入请求头，并控制沙盒可访问哪些目标。代理运行在沙盒之外，因此沙盒中的代码无需处理凭据，就可调用需要身份验证的 API。

例如，要在沙盒中调用 OpenAI API，请把 `OPENAI_API_KEY` 存放到 LangSmith 工作区密钥中，然后配置以下代理规则：

```python sandbox/__init__.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_sandbox

sandbox = define_sandbox(
    proxy_config={
        "rules": [
            {
                "name": "openai-api",
                "match_hosts": ["api.openai.com"],
                "headers": [
                    {
                        "name": "Authorization",
                        "type": "workspace_secret",
                        "value": "Bearer {OPENAI_API_KEY}",
                    },
                ],
            },
        ],
    },
)
```

配置选项和网络限制见[沙盒身份验证代理](https://docs.langchain.com/langsmith/sandbox-auth-proxy.md)。

### 在代理请求头中使用连接 {#use-connections-in-proxy-headers}

在沙盒中使用[连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)，为 CLI 命令及 API 请求进行身份验证。

例如，若要在沙盒中以当前用户身份调用 GitHub API，请先创建 `github` 连接，再配置代理：

```python sandbox/__init__.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import bearer, connections, define_sandbox

github = connections.get("github", {"type": "user"})

sandbox = define_sandbox(
    proxy_config={
        "rules": [
            {
                "name": "github-api",
                "match_hosts": ["api.github.com"],
                "headers": [{"name": "Authorization", "value": bearer(github)}],
            },
        ],
        "access_control": {"allow_list": ["api.github.com"]},
    },
)
```

可以将连接引用直接用作请求头的值，也可以使用 `bearer(ref)` 或 `basic(username, ref)` 格式化。对连接值，请省略请求头的 `type`；Managed Deep Agents 会将其设为 `opaque`。

## 预构建快照 {#provision-a-snapshot}

如果存在 `sandbox/setup.sh`，`mda deploy` 和 `mda dev` 会执行脚本一次，并将所得环境保存为快照。这次执行造成的改动，例如克隆仓库、安装软件包，都会留在快照中。新线程会克隆快照，而不必执行 `setup.sh`。只要 `setup.sh` 未变就复用快照；改动时再重建。

脚本通过 `bash -e` 运行。非零退出会导致快照以及部署或 `mda dev` 会话失败。LangSmith 不会让正在运行的部署使用失败的快照，先前成功的快照会继续提供服务。

```bash sandbox/setup.sh theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
#!/usr/bin/env bash
set -euo pipefail

apt-get update && apt-get install -y jq
mkdir -p /workspace
```

部署转发的项目 `.env` 值在 `setup.sh` 执行时作为环境变量提供，例如用于克隆私有仓库的令牌。克隆该快照的线程沙盒不会继承这些变量。执行 `setup.sh` 时不要把密钥写到文件系统，因为磁盘上的任何内容都会进入每个线程的镜像。

修改 `setup.sh` 并重新部署，不会清除活动线程中的 `/workspace`。这些沙盒会保留已有文件。只有新线程才会克隆新的快照。

## 选择快照构建基础 {#choose-a-bake-base}

如果不指定快照构建基础，则从 LangSmith 默认沙盒模板开始。要采用其他起点，必须且只能设置以下一个选项：

| 选项 | 用途 |
| - | - |
| `snapshot_name` | LangSmith 快照名称。允许使用标签。 |
| `snapshot_id` | LangSmith 快照 ID。 |
| `docker_image` | 已发布的 Docker 镜像。 |

```python sandbox/__init__.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_sandbox

sandbox = define_sandbox(
    idle_ttl_seconds=600,
    docker_image="python:3.12-slim",
)
```

对于私有镜像，请传入镜像和 `registry`。Managed Deep Agents 在构建快照时创建或更新归部署管理的宿主机镜像仓库配置。只有环境变量名会编译进去，凭据值不会进入构建产物或快照。

在 `password_env` 中指定保存密码的变量名称：

```python sandbox/__init__.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_sandbox

sandbox = define_sandbox(
    docker_image="ghcr.io/acme/agent-base:1",
    registry={
        "url": "ghcr.io",
        "username": "octocat",
        "password_env": "GHCR_TOKEN",
    },
)
```

将 `GHCR_TOKEN` 放在项目的 `.env` 或进程环境中。构建快照后，Managed Deep Agents 不会将该值转发给运行中的 Agent Server。

## 智能体如何使用沙盒 {#how-the-agent-uses-the-sandbox}

智能体使用内置文件系统工具，例如 [`ls`](https://docs.langchain.com/oss/python/deepagents/tools#built-in-harness-tools)、[`read_file`](https://docs.langchain.com/oss/python/deepagents/tools#built-in-harness-tools)、[`write_file`](https://docs.langchain.com/oss/python/deepagents/tools#built-in-harness-tools)、[`edit_file`](https://docs.langchain.com/oss/python/deepagents/tools#built-in-harness-tools)、[`delete`](https://docs.langchain.com/oss/python/deepagents/tools#built-in-harness-tools)、[`glob`](https://docs.langchain.com/oss/python/deepagents/tools#built-in-harness-tools)和 [`grep`](https://docs.langchain.com/oss/python/deepagents/tools#built-in-harness-tools)，并通过 [`execute`](https://docs.langchain.com/oss/python/deepagents/tools#built-in-harness-tools) 运行 Shell 命令。使用[指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md)告知智能体应在哪里工作、不得改动什么。

## 从代码读写沙盒文件 {#read-and-write-sandbox-files-from-code}

[自定义工具](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools.md)和[中间件](https://docs.langchain.com/langsmith/python/managed-deep-agents-middleware.md)可通过 `runtime.backend` 访问沙盒文件系统。自己的代码需要文件时用它直接访问，不用提示智能体代为获取。

> [!NOTE]
>
> `runtime.backend` 需要 `managed-deepagents>=0.8.0`。

对 `runtime` 参数添加类型标注，即可获得带类型的接口：

```python tools/report.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from managed_deepagents import ManagedDeepAgentRuntime


@tool(parse_docstring=True)
def write_report(summary: str, runtime: ManagedDeepAgentRuntime) -> str:
    """Write a summary to the sandbox and return its path.

    Args:
        summary: Report body to store.
    """
    if runtime.backend is None:
        raise RuntimeError("write_report requires a sandbox")
    result = runtime.backend.write("/workspace/report.txt", summary)
    if result.error:
        raise RuntimeError(result.error)
    return "/workspace/report.txt"
```

每次操作都绑定到处理本次运行的线程沙盒，所以两个线程读取 `/workspace/report.txt` 时会看到各自的副本。后端按需解析，从不访问后端的工具不会创建沙盒。

### 可用操作 {#available-operations}

| 方法 | 用途 |
| - | - |
| `ls(path)` | 列出目录中的内容。 |
| `read(file_path, offset, limit)` | 读取文本，默认 2000 行。 |
| `write(file_path, content)` | 写入文本，覆盖已存在的文件。 |
| `edit(file_path, old_string, new_string, replace_all)` | 原地替换子字符串。 |
| `delete(file_path)` | 删除文件。 |
| `grep(pattern, path, glob, max_count)` | 搜索文件内容。 |
| `glob(pattern, path)` | 匹配路径。 |
| `execute(command, timeout)` | 运行 Shell 命令。 |
| `upload_files(files)` | 根据 `(path, bytes)` 对写入原始字节。 |
| `download_files(paths)` | 读取指定路径的原始字节。 |

每个方法都有一个以 `a` 开头的异步版本，例如 `aread`、`awrite` 和 `adownload_files`。

参数及返回类型取决于 Deep Agents 的后端接口约定，参见[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)。

### 传输二进制文件 {#transfer-binary-files}

`upload_files` 和 `download_files` 传输原始字节，适用于图像、归档等会被文本操作破坏的文件。下载时返回每个请求路径的字节：

```python tools/checksum.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import hashlib

from langchain.tools import tool
from managed_deepagents import ManagedDeepAgentRuntime


@tool(parse_docstring=True)
def checksum_file(file_path: str, runtime: ManagedDeepAgentRuntime) -> str:
    """Return the SHA-256 checksum of a sandbox file.

    Args:
        file_path: Absolute path inside the sandbox.
    """
    if runtime.backend is None:
        raise RuntimeError("checksum_file requires a sandbox")
    result = runtime.backend.download_files([file_path])[0]
    if result.error or result.content is None:
        raise RuntimeError(result.error or "file_not_found")
    return hashlib.sha256(result.content).hexdigest()
```

上传时接收一组路径与内容的配对，每个文件一对：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uploaded = runtime.backend.upload_files([("/workspace/logo.png", payload)])
if uploaded[0].error:
    raise RuntimeError(uploaded[0].error)
```

每个结果都包含 `path` 与 `error`，下载结果还包含 `content`。失败时，`error` 是 `file_not_found`、`permission_denied`、`is_directory` 或 `invalid_path` 之一，下载结果中的 `content` 为空。请检查 `error`，不要假定传输已经成功。

### 限制 {#limits}

`runtime.backend` 只涵盖沙盒，不能路由到 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md)，所以不能用它访问[技能](https://docs.langchain.com/langsmith/python/managed-deep-agents-skills.md)、[指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md)或[记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md)。

没有沙盒时，`runtime.backend` 为 `None`。请在每次调用前检查，因为项目可能在工具上线后移除 `sandbox/`。

`delete`、`upload_files` 和 `download_files` 依赖所安装的后端；后端未实现时会抛出异常。在根路径执行 `glob` 会返回错误，不会创建沙盒。

## 禁用沙盒 {#disable-the-sandbox}

移除 `sandbox/` 目录即可禁用沙盒，例如当智能体只需要提示词、记忆和工具时。

对于已有部署，使用 `mda delete` 删除部署，也会删除其托管沙盒、`{deployment}--setup-*` 构建快照，以及已有的归部署管理的镜像仓库配置。

## 部署 {#deployment}

Managed Deep Agents 管理沙盒的命名、快照构建、复用、恢复与清理。每个持久线程都有自己的沙盒，从当前的构建快照克隆而来。平台层的生命周期详情见[沙盒](https://docs.langchain.com/langsmith/sandboxes.md)。

## 何时使用沙盒 {#when-to-use-a-sandbox}

| 目标 | 使用方式 |
| - | - |
| 在隔离环境中写入文件、运行代码或执行 Shell 命令 | 沙盒 |
| 跨线程保留知识 | [记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md) |
| 不使用文件系统但始终生效的行为 | [指令](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions.md) |

更多信息见[项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)。如需查看部署前发布较大的沙盒快照的项目，请参阅[设计智能体模板](https://docs.langchain.com/langsmith/python/managed-deep-agents-design-agent.md)。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-sandboxes.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
