---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/exceptions/create_message"
title: "create_message"
qualifiedName: "langchain_core.exceptions.create_message"
descriptionZh: "生成附带 LangChain 故障排查链接的消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L202"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

生成附带 LangChain 故障排查链接的消息。

原始消息之后换行追加故障排查 URL。链接的最后一段为 `ErrorCode.value`。

## 签名 {#signature}

~~~python
def create_message(*, message: str, error_code: ErrorCode) -> str:
~~~

## 参数 {#parameters}

- <span id="message"></span>`message`（`str`）：要显示的消息。
- <span id="error_code"></span>`error_code`（`ErrorCode`）：决定故障排查链接的 `ErrorCode` 枚举成员。

## 返回值 {#returns}

`str`：原始消息及完整故障排查链接。

## 示例 {#description}

**阅读提示：** 示例最后一行是原文对输出的简写。实际返回值会换行，并附上完整的故障排查 URL。

~~~python
create_message(
    message="Failed to parse output",
    error_code=ErrorCode.OUTPUT_PARSING_FAILURE,
)
"Failed to parse output. For troubleshooting, visit: ..."
~~~
