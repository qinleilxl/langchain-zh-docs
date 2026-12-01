---
title: "Browser use"
titleZh: "浏览器操作"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-browser-use"
descriptionZh: "为托管智能体配置浏览器共享、网站登录和人工接管。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 浏览器操作

> 为托管智能体配置浏览器共享、网站登录和人工接管。

让托管智能体使用浏览器，可以在没有公开 API 的网站上操作。例如预订餐厅、沿着不同网站的链接研究话题，或在修改应用代码后通过界面测试。智能体可以导航、点击、填写表单并检查结果。浏览器及其工具由 Managed Deep Agents 管理。

如果直接 API 支持任务，优先使用 API。如何用用户已连接的账户进行 API 身份验证，参见[连接](https://docs.langchain.com/langsmith/python/managed-deep-agents-connections.md)。浏览器选项和开源版设置方法见 [Deep Agents 浏览器操作](https://docs.langchain.com/oss/python/deepagents/browser-use.md)。

## 声明浏览器 {#declare-a-browser}

在[项目根目录](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)导出名为 `browser` 的变量：

```python browser.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_browser

browser = define_browser(
    scope="thread",
    idle_ttl_seconds=600,
)
```

CLI 会发现这个根目录文件。不要把声明放入 `browser/` 或 `sandbox/`，这两个位置不会启用浏览器支持。

| 选项 | 默认值 | 说明 |
| - | - | - |
| `scope` | `"thread"` | 在一个线程内，或在同一已登录用户的多个线程间共享浏览器 |
| `idle_ttl_seconds` | `600` | 浏览器因闲置而停止前等待的秒数，可设为 `60` 到 `86400` |

## 选择作用域 {#choose-a-scope}

| 作用域 | 浏览器状态 | 适用场景 |
| - | - | - |
| `"thread"`（默认） | 每次对话一个浏览器，获得授权的参与者可跨轮次共享 | 在同一对话的多个轮次中测试 Web 应用的修改 |
| `"user"` | 每位已验证身份的用户一个浏览器，每个线程有单独窗口，但共享 Cookie 和登录状态 | 跨对话复用网站登录 |

线程作用域下，新对话不会使用其他线程的 Cookie 或登录状态。例如，你可以用测试账号登录 Web 应用，然后在同一线程反复修改时继续使用标签页和登录状态。另一条应用测试对话会得到独立的浏览器。启动新线程不会删除原浏览器。

要设置为用户作用域，请修改声明：

```python browser.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import define_browser

browser = define_browser(scope="user", idle_ttl_seconds=600)
```

例如，先在一个对话中登录预订网站，再在新线程中请求另一次预订。同一用户的新窗口可以复用登录，其他已验证身份的用户则会得到不同的浏览器。用户作用域依据[已验证的调用者身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)，不看提示词中写的姓名；非人员主体使用线程作用域。

共享登录状态不等于账户隔离。退出登录或切换账户可能影响用户的其他线程，因此请在不同对话之间协调购买和预订。一次运行结束时会释放客户端，但不会退出登录；闲置超时会停止浏览器，而不是退出网站。网站会话过期或浏览器更换仍可能使已保存的状态失效。

## 浏览器工具 {#browser-tools}

声明浏览器后，Managed Deep Agents 会自动加入以下工具：

| 工具 | 功能 |
| - | - |
| `browser_snapshot` | 读取当前页面的无障碍树，并为可交互元素分配 ID |
| `browser_run` | 通过 JavaScript 或对快照 ID 执行成批操作，实现导航和交互 |
| `browser_screenshot` | 截取页面；可以通过可选的绝对 `path` 将图片保存到智能体沙盒 |
| `browser_handoff` | 让人接管窗口，完成登录、验证码或双因素身份验证 |

导航后或元素 ID 失效时，请获取新快照。浏览网页不需要智能体[沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)，但保存截图文件需要。

## 交接浏览器控制权 {#hand-off-the-browser}

人工接管让你登录，或处理智能体无法自行完成的页面操作。智能体调用 `browser_handoff(reason)`，将它所在的线程窗口交给你控制。

自定义客户端必须呈现交接时返回的内容，提供嵌入式浏览器或浏览器链接。

要完成登录并交还控制权：

1. 让智能体执行网站任务。如果登录、验证码或双因素身份验证需要你操作，智能体会请求交接并说明原因。
2. 使用客户端提供的嵌入式浏览器，或打开浏览器链接。Studio 会显示 **The agent needs you in the browser**（智能体需要你操作浏览器）卡片，其中嵌入浏览器，并提供在新标签页打开的选项。直接在网站上输入凭据，不要在聊天中发送，并完成所需的身份验证步骤。
3. 完成后，在浏览器窗口点击 **Hand back**（交还控制权）。
4. 智能体会收到你交还控制权的通知。它会检查当前页面，确认登录是否成功，然后继续任务。

![动画演示：智能体交接旅行业务网站的控制权，由人工登录，再接回控制权继续工作。](https://mintcdn.com/langchain-5e9cc07a/oBWRTKyHBthUkwnX/images/managed-deep-agents-browser-handoff-demo.gif?s=2bd14a5bebbfee3087b53cef765b288c)

浏览器交接动画：在网站上登录，然后交还控制权。

在 Studio 中，交接卡片会嵌入浏览器并说明当前是否由你控制。使用 **Hand back** 把控制权还给智能体：

![Studio 聊天画面显示浏览器操作提示、嵌入的 Hacker News 页面和交还控制权按钮。](https://mintcdn.com/langchain-5e9cc07a/oBWRTKyHBthUkwnX/images/managed-deep-agents-studio-browser-handoff.png?fit=max\&auto=format\&n=oBWRTKyHBthUkwnX\&q=85\&s=9f4d9ef969bb00ba2a62c12e5ac4dcc5)

Studio 中的浏览器交接界面打开了 Hacker News，交还控制权按钮位于页面上方。

当你控制窗口时，智能体的浏览器工具不能操作它。交接调用立即返回，因此智能体可以继续处理其他工作。链接在 15 分钟后过期。过期会结束交接，但并不代表网站任务已经完成。

你交还控制权后，智能体会收到继续工作的通知。如果对话还在等待其他审批，请先完成那项审批。如果智能体没有继续，请发送新消息。再次请求交接会替换上一次链接。

> [!WARNING]
>
> 请妥善保管交接链接：持有有效链接的人都可以控制浏览器。不要在提示词、聊天消息或智能体编写的文件中存放密码。接管时直接登录，并避免在智能体日后可以检查的网页内容中暴露密钥。浏览器作用域决定能否复用会话，不能用作密码保险库。

## 为每次运行选择浏览器 {#choose-a-browser-per-run}

在[图工厂](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md#select-configuration-per-run)中显式设置 `browser`，可指定某次运行的作用域和闲置超时：

```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from managed_deepagents import ManagedServerRuntime, define_browser, define_deep_agent


def agent(runtime: ManagedServerRuntime):
    return define_deep_agent(
        name="browsing",
        browser=define_browser(scope="user", idle_ttl_seconds=900),
    )
```

即使工厂选择了不同的配置，也要保留根目录的浏览器声明。它会启用浏览器支持并安装部署所需的浏览器依赖。没有该文件，工厂就不能加入浏览器。

要为某次运行禁用浏览器工具，在 Python 中传入 `browser=None`，或在 TypeScript 中传入 `browser: null`。请传入浏览器定义，而非中间件实例。静态智能体定义则在声明文件中配置浏览器支持。

## 另请参阅 {#see-also}

* [浏览器操作](https://docs.langchain.com/oss/python/deepagents/browser-use.md)
* [项目结构](https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure.md)
* [沙盒](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md)
* [身份](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md)

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-browser-use.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
