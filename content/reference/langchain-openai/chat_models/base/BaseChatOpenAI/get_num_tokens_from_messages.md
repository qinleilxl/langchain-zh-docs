---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/get_num_tokens_from_messages"
title: "get_num_tokens_from_messages"
kind: "method"
descriptionZh: "计算受支持的 OpenAI 聊天模型所用的词元数。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.base.BaseChatOpenAI.get_num_tokens_from_messages"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py#L2409"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

计算受支持的 OpenAI 聊天模型所用的词元数。


### 注意

对 Base64 字符串形式的图像计数，需要安装 `pillow`；对 URL 形式的图像计数，需要安装 `pillow` 和 `httpx`。如果缺少所需依赖，统计时将忽略图像输入。

参见 [OpenAI 的计数参考](https://github.com/openai/openai-cookbook/blob/main/examples/How_to_format_inputs_to_ChatGPT_models.ipynb)。


## 签名 {#signature}


~~~python
get_num_tokens_from_messages(
    self,
    messages: Sequence[BaseMessage],
    tools: Sequence[dict[str, Any] | type | Callable | BaseTool] | None = None,
    *,
    allow_fetching_images: bool = True,
) -> int
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="messages"></span>`messages` | `Sequence[BaseMessage]` | 是 | 需要分词的消息输入。 |
| <span id="tools"></span>`tools` | `Sequence[dict[str, Any] \| type \| Callable \| BaseTool] \| None` | 否 | 如果提供，应为由 `dict`、`BaseModel`、函数或 `BaseTool` 组成的序列，随后会转换成工具架构。（默认值：`None`） |
| <span id="allow_fetching_images"></span>`allow_fetching_images` | `bool` | 否 | 统计词元时是否允许下载图像。（默认值：`True`） |
