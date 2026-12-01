---
source: "https://reference.langchain.com/python/langchain-openai/chat_models/base/BaseChatOpenAI/validate_temperature"
title: "validate_temperature"
kind: "method"
descriptionZh: "按模型检查采样温度参数。"
status: "translated"
qualifiedName: "langchain_openai.chat_models.base.BaseChatOpenAI.validate_temperature"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/chat_models/base.py#L1354"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

按模型检查采样温度参数。

- GPT-5 系列模型（`gpt-5-chat` 除外）只接受 `temperature=1` 或不设置（默认值为 1）。


## 签名 {#signature}


~~~python
validate_temperature(
    cls,
    values: dict[str, Any],
) -> Any
~~~
