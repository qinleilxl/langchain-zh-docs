---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/tracers/context/tracing_v2_enabled"
title: "tracing_v2_enabled"
qualifiedName: "langchain_core.tracers.context.tracing_v2_enabled"
descriptionZh: "在当前上下文中启用 LangChain 追踪，将运行记录发送到 LangSmith。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/context.py#L40"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在当前上下文中启用 LangChain 追踪，将运行记录发送到 LangSmith。

进入上下文时设置当前追踪器，退出时恢复之前的值，包括代码块抛出异常的情况。传入字符串形式的示例 ID 时会先转换为 `UUID`。

## 签名 {#signature}

~~~python
@contextmanager
def tracing_v2_enabled(
    project_name: str | None = None,
    *,
    example_id: str | UUID | None = None,
    tags: list[str] | None = None,
    client: LangSmithClient | None = None,
    address: AgentAddress | None = None,
) -> Generator[LangChainTracer, None, None]:
~~~

## 参数 {#parameters}

- <span id="project_name"></span>`project_name: str | None`：LangSmith 项目名称。如果没有显式指定目的地，会从 LangSmith 配置和环境中一并解析项目与 `address`。
- <span id="example_id"></span>`example_id: str | UUID | None`：要关联的示例 ID。
- <span id="tags"></span>`tags: list[str] | None`：要附加到运行的标签。
- <span id="client"></span>`client: LangSmithClient | None`：用于发送轨迹的 LangSmith 客户端。
- <span id="address"></span>`address: AgentAddress | None`：用于代替项目接收轨迹的 LangSmith Agent 地址。**Beta：**工作区必须启用 Agent 寻址。

## 示例 {#description}

进入上下文后，该代码块中的 LangChain 调用会自动被追踪。以下首段是上游原样保留的示意片段，注释位置需填入实际调用。

~~~pycon
>>> with tracing_v2_enabled():
...     # LangChain code will automatically be traced
~~~

也可取得 LangSmith 中的运行 URL。示例中的 `chain` 表示已构建的链。

~~~pycon
>>> with tracing_v2_enabled() as cb:
...     chain.invoke("foo")
...     run_url = cb.get_run_url()
~~~

## 产出值 {#yields}

进入 `with` 块时提供一个 `LangChainTracer`。
