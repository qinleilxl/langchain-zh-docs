---
title: "Visualize your graph"
titleZh: "将图可视化"
source: "https://docs.langchain.com/oss/python/langgraph/graph-api-visualize"
descriptionZh: "将 LangGraph 图渲染为 Mermaid 图或 PNG 图片，用于调试和编写文档。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 将图可视化

> 将 LangGraph 图渲染为 Mermaid 图或 PNG 图片，用于调试和编写文档。

把已编译的图渲染为 Mermaid 文本或 PNG 图片，便于检查图的拓扑结构和调试路由。如果需要交互界面，可以搭配[本地服务器](https://docs.langchain.com/oss/python/langgraph/local-server.md)使用 [LangSmith Studio](https://docs.langchain.com/langsmith/studio.md)。

任何提供 `get_graph()` 方法的已编译图都可以可视化，包括 [`StateGraph`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph)。请参阅 [Graph API 参考](https://reference.langchain.com/python/langgraph/graphs/)。

下面的示例在两种语言中使用同一个小图：两个节点、一条从 `node1` 出发的条件边，以及一条从 `node2` 返回的循环边。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Literal

from typing_extensions import TypedDict

from langgraph.graph import END, START, StateGraph


class State(TypedDict):
    value: int


def node1(state: State):
    return {"value": state["value"] + 1}


def node2(state: State):
    return {"value": state["value"] * 2}


def router(state: State) -> Literal["node2", "__end__"]:
    if state["value"] < 10:
        return "node2"
    return END


app = (
    StateGraph(State)
    .add_node("node1", node1)
    .add_node("node2", node2)
    .add_edge(START, "node1")
    .add_conditional_edges("node1", router)
    .add_edge("node2", "node1")
    .compile()
)
```

## Mermaid {#mermaid}

在可绘制的图对象上调用 `draw_mermaid()`，即可得到 Mermaid 源码。将返回的字符串粘贴到任意 Mermaid 渲染器中，或放入文档和拉取请求。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
print(app.get_graph().draw_mermaid())
```

```
---
config:
  flowchart:
    curve: linear
---
graph TD;
	__start__([<p>__start__</p>]):::first
	node1(node1)
	node2(node2)
	__end__([<p>__end__</p>]):::last
	__start__ --> node1;
	node1 -.-> __end__;
	node1 -.-> node2;
	node2 --> node1;
	classDef default fill:#f2f0ff,line-height:1.2
	classDef first fill-opacity:0
	classDef last fill:#bfb6fc
```

## PNG {#png}

有三种方式可以把同一张图渲染为 `.png`：

* Mermaid.ink API（默认，不需要额外的软件包）
* Mermaid + Pyppeteer（`pip install pyppeteer`）
* Graphviz（`pip install pygraphviz`，并在系统中安装 [Graphviz](https://graphviz.org/download/)）

**使用 Mermaid.ink**

默认情况下，`draw_mermaid_png()` 使用 Mermaid.ink API 生成图形。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from IPython.display import Image, display

display(Image(app.get_graph().draw_mermaid_png()))
```

![简单的图可视化结果](https://mintcdn.com/langchain-5e9cc07a/AYevcpCoSD_dyIjm/oss/images/graph_api_image_10.png?fit=max\&auto=format\&n=AYevcpCoSD_dyIjm\&q=85\&s=c980c58f22863551d738293283e64e65)

**使用 Mermaid + Pyppeteer**

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import nest_asyncio
from IPython.display import Image, display
from langchain_core.runnables.graph import CurveStyle, MermaidDrawMethod, NodeStyles

nest_asyncio.apply()  # Required for Jupyter Notebook to run async functions

display(
    Image(
        app.get_graph().draw_mermaid_png(
            curve_style=CurveStyle.LINEAR,
            node_colors=NodeStyles(first="#ffdfba", last="#baffc9", default="#fad7de"),
            wrap_label_n_words=9,
            output_file_path=None,
            draw_method=MermaidDrawMethod.PYPPETEER,
            background_color="white",
            padding=10,
        )
    )
)
```

**使用 Graphviz**

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from IPython.display import Image, display

try:
    display(Image(app.get_graph().draw_png()))
except ImportError:
    print(
        "Install pygraphviz to draw graphs with Graphviz: `pip install pygraphviz`. "
        "You also need the Graphviz system binary: https://graphviz.org/download/"
    )
```

## 另请参阅 {#see-also}

* [图 API 概览](https://docs.langchain.com/oss/python/langgraph/graph-api.md)
* [图 API 构建检查清单](https://docs.langchain.com/oss/python/langgraph/use-graph-api.md)
* [LangSmith Studio](https://docs.langchain.com/langsmith/studio.md)
* [运行本地服务器](https://docs.langchain.com/oss/python/langgraph/local-server.md)

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/graph-api-visualize.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
