---
source: https://reference.langchain.com/python/langchain-core/messages/utils/get_buffer_string
title: get_buffer_string
kind: function
descriptionZh: 将消息序列转换为字符串，再拼接成一个字符串。
qualifiedName: langchain_core.messages.utils.get_buffer_string
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/utils.py#L297
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将消息序列转换为字符串，再拼接成一个字符串。

## 签名 {#signature}

```python
def get_buffer_string(
    messages: Sequence[BaseMessage],
    human_prefix: str='Human',
    ai_prefix: str='AI',
    *,
    system_prefix: str='System',
    function_prefix: str='Function',
    tool_prefix: str='Tool',
    message_separator: str='\n',
    format: Literal['prefix', 'xml']='prefix',
) -> str: ...
```

## 说明 {#description}

**警告**

如果一条 `AIMessage` 同时在 `tool_calls` 中包含工具调用、在 `additional_kwargs["function_call"]` 中包含函数调用，只会在字符串末尾追加工具调用。使用 XML 格式时，超过 64 个字符的工具调用 ID 只显示前 64 个字符，随后加上 `...`；原消息不会被修改。

**XML 格式**

使用 `format='xml'` 时：

- 所有消息统一采用 `<message type="role">content</message>` 格式。

- `type` 属性：`HumanMessage` 使用转为小写的 `human_prefix`，`AIMessage` 使用转为小写的 `ai_prefix`，`SystemMessage` 使用转为小写的 `system_prefix`，`FunctionMessage` 使用转为小写的 `function_prefix`，`ToolMessage` 使用转为小写的 `tool_prefix`。`ChatMessage` 保留原始角色，不改变大小写。
- 消息内容用 `xml.sax.saxutils.escape()` 转义，属性值用 `xml.sax.saxutils.quoteattr()` 转义。
- 包含工具调用的 AI 消息使用嵌套的 `<content>` 和 `<tool_call>` 元素。
- 对于以内容块列表表示的多模态内容，支持 `text`、`reasoning`、`image`（仅 URL 或 `file_id`）、`image_url`（OpenAI 格式，仅 URL）、`audio` 和 `video`（均只支持 URL 或 `file_id`）、`text-plain`、`server_tool_call` 及 `server_tool_result`。
- 跳过包含 Base64 编码数据的内容块，包括带有 `base64` 字段或 `data:` URL 的内容块。
- 跳过未知类型的内容块。
- 纯文本文档内容（`text-plain`）、服务端工具调用的参数及服务端工具调用的输出会被截断为 500 个字符。

**示例：**

默认的角色前缀格式：

```python
from langchain_core.messages import AIMessage, HumanMessage, get_buffer_string

messages = [
    HumanMessage(content="Hi, how are you?"),
    AIMessage(content="Good, how are you?"),
]
get_buffer_string(messages)
# -> "Human: Hi, how are you?\nAI: Good, how are you?"
```

XML 格式，适用于内容里含有类似角色前缀的文本：

```python
messages = [
    HumanMessage(content="Example: Human: some text"),
    AIMessage(content="I see the example."),
]
get_buffer_string(messages, format="xml")
# -> '<message type="human">Example: Human: some text</message>\\n'
# -> '<message type="ai">I see the example.</message>'
```

含有特殊字符的 XML 格式，特殊字符会自动转义：

```python
messages = [
    HumanMessage(content="Is 5 < 10 & 10 > 5?"),
]
get_buffer_string(messages, format="xml")
# -> '<message type="human">Is 5 &lt; 10 &amp; 10 &gt; 5?</message>'
```

含有工具调用的 XML 格式：

```python
messages = [
    AIMessage(
        content="I'll search for that.",
        tool_calls=[
            {"id": "call_123", "name": "search", "args": {"query": "weather"}}
        ],
    ),
]
get_buffer_string(messages, format="xml")
# -> '<message type="ai">\\n'
# -> '  <content>I\\'ll search for that.</content>\\n'
# -> '  <tool_call id="call_123" name="search">'
# -> '{"query": "weather"}</tool_call>\\n'
# -> '</message>'
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Sequence[BaseMessage]` | 是 | 要转换为字符串的消息。 |
| <span id="human_prefix"></span>`human_prefix` | `str` | 否 | 加在 `HumanMessage` 内容前的前缀。 默认值：`'Human'`。 |
| <span id="ai_prefix"></span>`ai_prefix` | `str` | 否 | 加在 `AIMessage` 内容前的前缀。 默认值：`'AI'`。 |
| <span id="system_prefix"></span>`system_prefix` | `str` | 否 | 加在 `SystemMessage` 内容前的前缀。 默认值：`'System'`。 |
| <span id="function_prefix"></span>`function_prefix` | `str` | 否 | 加在 `FunctionMessage` 内容前的前缀。 默认值：`'Function'`。 |
| <span id="tool_prefix"></span>`tool_prefix` | `str` | 否 | 加在 `ToolMessage` 内容前的前缀。 默认值：`'Tool'`。 |
| <span id="message_separator"></span>`message_separator` | `str` | 否 | 用于分隔消息的字符串。 默认值：`'\n'`。 |
| <span id="format"></span>`format` | `Literal['prefix', 'xml']` | 否 | 输出格式。`'prefix'` 采用 `Role: content` 格式，是默认值。对于多模态消息，只包含字符串内容和 `text` 块，省略图像、音频、视频等非文本块。`'xml'` 采用 XML 风格的 `<message type='role'>` 格式，并对字符进行转义，适用于消息内容中含有类似角色前缀的文本、可能产生歧义的情况。如果需要以结构化方式表示受支持的多模态内容块，请使用 `'xml'`。 默认值：`'prefix'`。 |

## 返回值 {#returns}

`str`

将全部输入消息拼接后得到的一个字符串。

## 异常 {#raises}

- `ValueError`：遇到不支持的消息类型。
