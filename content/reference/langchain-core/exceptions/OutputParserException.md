---
kind: "exception"
source: "https://reference.langchain.com/python/langchain-core/exceptions/OutputParserException"
title: "OutputParserException"
qualifiedName: "langchain_core.exceptions.OutputParserException"
descriptionZh: "输出解析器无法解析模型输出时抛出的异常。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L20"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

输出解析器无法解析模型输出时抛出的异常。

用它区分格式解析失败和解析器内出现的其他代码错误或执行错误。调用方可专门捕获该异常，尝试修正输出格式，而让其他异常继续抛出。

传入字符串作为 `error` 时，构造器会追加 `OUTPUT_PARSING_FAILURE` 的故障排查链接。传入异常对象时，直接用它构造异常，不会追加该链接。

## 签名 {#signature}

~~~python
OutputParserException(
    error: Any,
    observation: str | None = None,
    llm_output: str | None = None,
    send_to_llm: bool = False,
) -> None
~~~

## 继承关系 {#extends}

`ValueError`、[`LangChainException`](https://reference.langchain.com/python/langchain-core/exceptions/LangChainException)

## 参数 {#parameters}

- <span id="error"></span>`error`（`Any`）：要重新抛出的错误对象，或说明错误原因的字符串。
- <span id="observation"></span>`observation`（`str | None`）：可传给模型的错误说明，帮助模型修正输出。默认为 `None`。
- <span id="llm_output"></span>`llm_output`（`str | None`）：引发错误的模型输出字符串。默认为 `None`。
- <span id="send_to_llm"></span>`send_to_llm`（`bool`）：是否应将说明和原始输出反馈给智能体使用的模型，以便重新生成符合格式的内容。默认为 `False`。

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

~~~python
def __init__(
    self,
    error: Any,
    observation: str | None = None,
    llm_output: str | None = None,
    send_to_llm: bool = False,
):
~~~

## 异常 {#raises}

`ValueError`：`send_to_llm=True`，但 `observation` 或 `llm_output` 未提供（值为 `None`）。

## 属性 {#properties}

- <span id="member-observation-0"></span>[`observation`](https://reference.langchain.com/python/langchain-core/exceptions/OutputParserException/observation)：可反馈给模型的解析错误说明。
- <span id="member-llm_output-1"></span>[`llm_output`](https://reference.langchain.com/python/langchain-core/exceptions/OutputParserException/llm_output)：引发解析错误的原始模型输出文本。
- <span id="member-send_to_llm-2"></span>[`send_to_llm`](https://reference.langchain.com/python/langchain-core/exceptions/OutputParserException/send_to_llm)：标记是否应把解析错误说明和原始输出反馈给智能体使用的模型。
