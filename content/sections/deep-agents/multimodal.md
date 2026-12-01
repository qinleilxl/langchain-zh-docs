---
title: "Multimodal inputs and outputs"
titleZh: "多模态输入与输出"
source: "https://docs.langchain.com/oss/python/deepagents/multimodal"
descriptionZh: "如果模型支持多模态输入和工具结果，就可以在 Deep Agents 中使用图像、音频、视频和文档。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 多模态输入与输出

> 如果模型支持多模态输入和工具结果，就可以在 Deep Agents 中使用图像、音频、视频和文档。

如果使用的[大语言模型](https://docs.langchain.com/oss/python/integrations/chat.md)能接收多模态输入和工具结果，或能返回多模态输出，Deep Agents 就支持多模态工作流。你可以在用户消息中附加图像或其他媒体，使用内置的 `read_file` 工具读取非文本文件，也可以让自定义工具返回多模态内容。

内置[上下文压缩](https://docs.langchain.com/oss/python/deepagents/context-engineering.md#context-compression)主要针对文本优化。设计多模态任务时，请尽量把大型媒体存到后端，在消息中传递引用。

## 多模态用户输入 {#multimodal-user-input}

在发给智能体的 `messages` 中传入多模态内容，使用与 LangChain 聊天模型相同的[标准内容块](https://docs.langchain.com/oss/python/langchain/messages.md#standard-content-blocks)：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
result = agent.invoke({
    "messages": [{
        "role": "user",
        "content": [
            {"type": "text", "text": "What is in this screenshot?"},
            {"type": "image", "url": "https://example.com/screenshot.png"},
        ],
    }],
})
```

有关内容块类型、不同提供商的要求，以及 PDF、音频和视频等示例，请参阅[多模态消息](https://docs.langchain.com/oss/python/langchain/messages.md#multimodal)。

## 内置的 `read_file` 工具 {#built-in-read-file-tool}

读取受支持的多模态文件时，框架的 `read_file` 工具会返回[标准内容块](https://docs.langchain.com/oss/python/langchain/messages.md#standard-content-blocks)，而不是纯文本。如果所选模型支持相应的模态，智能体就可以检查其[文件系统](https://docs.langchain.com/oss/python/deepagents/overview.md#virtual-filesystem-access)中的图像、文档和其他媒体。模型支持的 MIME 类型请查阅提供商的文档。

> [accordion] 支持的多模态文件扩展名
>
> | 类型 | 扩展名 |
> | - | - |
> | [图像](https://docs.langchain.com/oss/python/langchain/messages.md#multimodal) | `.png`、`.jpg`、`.jpeg`、`.gif`、`.webp`、`.heic`、`.heif` |
> | [视频](https://docs.langchain.com/oss/python/langchain/messages.md#multimodal) | `.mp4`、`.mpeg`、`.mov`、`.avi`、`.flv`、`.mpg`、`.webm`、`.wmv`、`.3gpp` |
> | [音频](https://docs.langchain.com/oss/python/langchain/messages.md#multimodal) | `.wav`、`.mp3`、`.aiff`、`.aac`、`.ogg`、`.flac` |
> | [文件](https://docs.langchain.com/oss/python/langchain/messages.md#multimodal) | `.pdf`、`.ppt`、`.pptx` |

## 自定义工具输出 {#custom-tool-outputs}

[自定义工具](https://docs.langchain.com/oss/python/deepagents/tools.md#custom-tools)可以返回图像等多模态文件：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool


@tool
def capture_screenshot() -> list[dict]:
    """Capture a screenshot of the current page."""
    return [
        {"type": "text", "text": "Screenshot of the current page:"},
        {"type": "image", "url": "https://example.com/page.png"},
    ]
```

返回值会转换成模型在下一轮读取的 `ToolMessage`。通过生成消息的 `content_blocks` 可以访问规范化后的表示。

关于返回类型选项、序列化行为及 MCP 示例，请参阅[多模态内容](https://docs.langchain.com/oss/python/langchain/mcp/tools.md#multimodal-content)。

> [!TIP]
>
> 当工具产生图像或其他大型二进制数据时，将产物保存到[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)，工具只返回简短文字描述及路径或 URL。这样可以缩减消息历史，也更适用于[上下文压缩](https://docs.langchain.com/oss/python/deepagents/context-engineering.md#context-compression)。

## 上下文压缩与多模态内容 {#context-compression-and-multimodal-content}

内置的上下文转存和摘要功能针对文本与消息历史进行了优化：

* **转存**只计算文本令牌。非文本内容块（包括图像）会保留在替换后的消息中，不会被压缩。只包含图像的消息不会仅因图像过大而转存。
* **摘要**将较早的消息压缩成纯文本摘要。这些消息里的图像、音频、视频和文件内容块不会继续保留；模型只能看到摘要中对它们的描述。低于保留阈值的近期消息不变。

  执行摘要时，早期轮次中的媒体内容块会从当前上下文中移除：

  ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
  # Before — model receives image blocks in older turns
  [
      HumanMessage(
          content=[
              {"type": "text", "text": "What trends do you see in this chart?"},
              {"type": "image", "base64": IMG, "mime_type": "image/png"},
          ]
      ),
      ToolMessage(
          content=[
              {"type": "text", "text": "Updated chart:"},
              {"type": "image", "base64": IMG, "mime_type": "image/png"},
          ],
          tool_call_id="call_chart_1",
      ),
      AIMessage(content="Revenue rose in Q3 based on the chart trend."),
      HumanMessage(content="Reply with one sentence summarizing our analysis."),
  ]

  # After — those turns collapse to text; image blocks are gone
  {"content": (
      "User asked about trends in a chart screenshot. "
      "Tool returned an updated chart. Agent identified Q3 revenue growth."
  )}
  ```

  原始对话仍会以文本形式写入文件系统。触发条件、保留阈值和完整流程见[摘要](https://docs.langchain.com/oss/python/deepagents/context-engineering.md#summarization)。

对于大量使用多模态内容的任务：

* 将图像、截图和图表存放在文件系统后端或外部对象存储中，再通过消息传递文件路径或 URL。
* 在长对话中，优先使用引用，而不是 Base64 编码的图像内容块。
* 对需要检查大量图像的任务使用[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)，让主智能体只接收精简的文本结果。
* 若提供商的图像令牌成本较高，可以调整摘要阈值，或提供自定义令牌计数器。

有关转存阈值、摘要触发条件和自定义选项，请参阅[上下文压缩](https://docs.langchain.com/oss/python/deepagents/context-engineering.md#context-compression)。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/multimodal.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
