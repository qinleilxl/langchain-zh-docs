---
title: "Permissions"
titleZh: "权限"
source: "https://docs.langchain.com/oss/python/deepagents/permissions"
descriptionZh: "使用声明式权限规则控制 Deep Agents 对文件系统的访问。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 权限

> 使用声明式权限规则控制 Deep Agents 对文件系统的访问。

通过声明式权限规则控制智能体可读写哪些文件和目录。向 `permissions=` 传入规则列表，智能体的内置文件系统工具便会遵循这些规则。

> [!NOTE]
>
> 权限功能需要 `deepagents>=0.5.2`。

权限规则仅适用于内置文件系统工具（`ls`、`read_file`、`glob`、`grep`、`write_file`、`edit_file`、`delete`）。访问文件系统的自定义工具和 MCP 工具不受约束。权限规则也不适用于[沙盒后端](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)，因为沙盒后端支持用 `execute` 工具执行任意命令。

> [!TIP]
>
> 如果需要为内置文件系统工具设置**基于路径的允许或拒绝规则**，请使用 `permissions`。若需要自定义校验逻辑（速率限制、审计日志或内容检查），或想控制自定义工具，请使用[后端策略钩子](https://docs.langchain.com/oss/python/deepagents/backends.md#add-policy-hooks)。

## 基本用法 {#basic-usage}

向 [`create_deep_agent`](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 传入 [`FilesystemPermission`](https://reference.langchain.com/python/deepagents/middleware/permissions/FilesystemPermission) 规则列表。规则按声明顺序求值，第一条匹配的规则生效。如果没有匹配的规则，则允许该操作。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import FilesystemPermission, create_deep_agent


# Read-only agent: deny all writes
agent = create_deep_agent(
    model=model,
    backend=backend,
    permissions=[
        FilesystemPermission(
            operations=["write"],
            paths=["/**"],
            mode="deny",
        ),
    ],
)
```

## 规则结构 {#rule-structure}

每个 `FilesystemPermission` 都有三个字段：

| 字段 | 类型 | 说明 |
| - | - | - |
| `operations` | `list["read" \| "write"]` | 此规则适用的操作。`"read"` 包括 `ls`、`read_file`、`glob`、`grep`。`"write"` 包括 `write_file`、`edit_file`、`delete`。 |
| `paths` | `list[str]` | 用于匹配文件路径的 Glob 模式，例如 `["/workspace/**"]`。支持用 `**` 递归匹配，用 `{a,b}` 匹配多个选项。 |
| `mode` | `"allow" \| "deny" \| "interrupt"` | 对匹配的操作选择允许、拒绝或暂停等待人工审批。默认为 `"allow"`。参见[暂停以等待人工审批](#pause-for-human-approval)。 |

权限以第一条匹配规则为准：首条 `operations` 和 `paths` 都与当前调用匹配的规则决定结果。若没有任何规则匹配，则**允许**该调用（默认放行）。

## 暂停以等待人工审批 {#pause-for-human-approval}

> [!NOTE]
>
> `"interrupt"` 模式需要 `deepagents>=0.6.8`。

将模式设为 `mode="interrupt"`，可暂停并等待人工审批，而不是直接允许或拒绝匹配的操作。当智能体对符合中断规则的路径调用内置写入工具（`write_file`、`edit_file`、`delete`）时，`create_deep_agent` 会触发人工介入中断而不是执行工具，审核者可以批准、编辑或拒绝该调用。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import FilesystemPermission, create_deep_agent
from langgraph.checkpoint.memory import InMemorySaver

agent = create_deep_agent(
    model=model,
    permissions=[
        # Pause for approval before writing anything under /secrets.
        FilesystemPermission(
            operations=["write"],
            paths=["/secrets/**"],
            mode="interrupt",
        ),
    ],
    # Interrupt mode requires a checkpointer to pause and resume.
    checkpointer=InMemorySaver(),
)
```

中断模式规则会自动接入智能体的人工介入中间件，并与你传入的任何 `interrupt_on` 配置合并，因此处理和恢复的方式与工具调用中断相同。恢复流程见[人工介入](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)。

> [!NOTE]
>
> 目录删除要么全部成功，要么完全不执行：`delete` 检查目标及每个下级路径的 `write` 权限，只要其中有一个被拒绝，就会拒绝整个操作，而不是只删掉目录树的一部分。`delete` 对已有的空目录也采用这一保守检查，因为它仍是目录，并非已确认的叶子目标。
>
> 删除普通文件则使用精确匹配：`delete` 和 `write_file`、`edit_file` 一样解析目标，并使用首条匹配生效的规则。靠前且范围较窄的 `allow` 规则优先于靠后的兜底 `deny` 规则。精确匹配行为需要 `deepagents>=0.7.3`。

> [!TIP]
>
> 为中断匹配模式指定字面量开头，例如 `/secrets/**` 或 `/projects/*/secrets/**`。如果批量工具（`ls`、`glob`、`grep` 和针对目录的 `delete`）搜索的子树可能与规则的固定前缀重叠，就会触发中断。因此，`/**/secrets` 这种没有固定前缀的模式，出于安全考虑会在更广的范围内触发中断。

## 示例 {#examples}

### 将访问限制在工作目录内 {#isolate-to-a-workspace-directory}

只允许在 `/workspace/` 下读写，拒绝其他所有访问：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model=model,
    backend=backend,
    permissions=[
        FilesystemPermission(
            operations=["read", "write"],
            paths=["/workspace/**"],
            mode="allow",
        ),
        FilesystemPermission(
            operations=["read", "write"],
            paths=["/**"],
            mode="deny",
        ),
    ],
)
```

### 保护特定文件 {#protect-specific-files}

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model=model,
    backend=backend,
    permissions=[
        FilesystemPermission(
            operations=["read", "write"],
            paths=["/workspace/.env", "/workspace/examples/**"],
            mode="deny",
        ),
        FilesystemPermission(
            operations=["read", "write"],
            paths=["/workspace/**"],
            mode="allow",
        ),
        FilesystemPermission(
            operations=["read", "write"],
            paths=["/**"],
            mode="deny",
        ),
    ],
)
```

### 只读记忆 {#read-only-memory}

允许智能体读取记忆文件，但禁止修改。适用于只能由应用代码更新的组织通用政策或共享知识库。更多背景见[只读记忆与可写记忆的对比](https://docs.langchain.com/oss/python/deepagents/memory.md#read-only-vs-writable-memory)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend

agent = create_deep_agent(
    model=model,
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(
                namespace=lambda rt: (rt.server_info.user.identity,),
            ),
            "/policies/": StoreBackend(
                namespace=lambda rt: (rt.context.org_id,),
            ),
        },
    ),
    permissions=[
        FilesystemPermission(
            operations=["write"],
            paths=["/memories/**", "/policies/**"],
            mode="deny",
        ),
    ],
)
```

### 拒绝所有访问 {#deny-all-access}

阻止所有读写操作。这是一个限制严格的基线，可以在它之前加入范围更窄的允许规则：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model=model,
    backend=backend,
    permissions=[
        FilesystemPermission(
            operations=["read", "write"],
            paths=["/**"],
            mode="deny",
        ),
    ],
)
```

### 规则顺序 {#rule-ordering}

因为第一条匹配规则会生效，所以规则顺序很重要。请把具体规则放在宽泛规则之前：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Correct: deny .env, allow workspace, deny everything else
correct_permissions = [
    FilesystemPermission(
        operations=["read", "write"],
        paths=["/workspace/.env"],
        mode="deny",
    ),
    FilesystemPermission(
        operations=["read", "write"],
        paths=["/workspace/**"],
        mode="allow",
    ),
    FilesystemPermission(
        operations=["read", "write"],
        paths=["/**"],
        mode="deny",
    ),
]

# Bug: /workspace/** matches .env first, so the deny never triggers
incorrect_permissions = [
    FilesystemPermission(
        operations=["read", "write"],
        paths=["/workspace/**"],
        mode="allow",
    ),
    FilesystemPermission(
        operations=["read", "write"],
        paths=["/workspace/.env"],
        mode="deny",  # never reached
    ),
    FilesystemPermission(
        operations=["read", "write"],
        paths=["/**"],
        mode="deny",
    ),
]
```

## 子智能体的权限 {#subagent-permissions}

[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)默认继承父智能体的权限。若要给子智能体不同权限，请在其规范中设置 `permissions` 字段。这会**完全替换**父智能体的规则。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model=model,
    backend=backend,
    permissions=[
        FilesystemPermission(
            operations=["read", "write"],
            paths=["/workspace/**"],
            mode="allow",
        ),
        FilesystemPermission(
            operations=["read", "write"],
            paths=["/**"],
            mode="deny",
        ),
    ],
    subagents=[
        {
            "name": "auditor",
            "description": "Read-only code reviewer",
            "system_prompt": "Review the code for issues.",
            "permissions": [
                FilesystemPermission(
                    operations=["write"],
                    paths=["/**"],
                    mode="deny",
                ),
                FilesystemPermission(
                    operations=["read"],
                    paths=["/workspace/**"],
                    mode="allow",
                ),
                FilesystemPermission(
                    operations=["read"],
                    paths=["/**"],
                    mode="deny",
                ),
            ],
        }
    ],
)
```

## 组合后端 {#composite-backends}

使用以沙盒为默认后端的 [`CompositeBackend`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend) 时，每条权限路径都必须位于已知路由前缀下。沙盒支持执行任意命令，因此仅靠路径限制无法防止通过 Shell 命令访问文件系统。将权限限定在特定路由的[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)内，可避免这个冲突。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.backends import CompositeBackend


composite = CompositeBackend(
    default=sandbox,
    routes={"/memories/": memories_backend},
)

# Works: permissions are scoped to the /memories/ route
agent = create_deep_agent(
    model=model,
    backend=composite,
    permissions=[
        FilesystemPermission(
            operations=["write"],
            paths=["/memories/**"],
            mode="deny",
        ),
    ],
)
```

如果权限配置包含任何路由之外的路径，就会抛出 `NotImplementedError`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Raises NotImplementedError: /workspace/** hits the sandbox default
try:
    create_deep_agent(
        model=model,
        backend=composite,
        permissions=[
            FilesystemPermission(
                operations=["write"],
                paths=["/workspace/**"],
                mode="deny",
            ),
        ],
    )
except NotImplementedError:
    pass

# Also raises: /** covers both routes and the default
try:
    create_deep_agent(
        model=model,
        backend=composite,
        permissions=[
            FilesystemPermission(
                operations=["read"],
                paths=["/**"],
                mode="deny",
            ),
        ],
    )
except NotImplementedError:
    pass
```

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/permissions.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
