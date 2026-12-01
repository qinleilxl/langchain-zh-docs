---
title: "LengthBasedExampleSelector"
kind: "class"
descriptionZh: "按提示词的长度预算选取示例。"
qualifiedName: "langchain_core.example_selectors.length_based.LengthBasedExampleSelector"
source: "https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/example_selectors/length_based.py#L17"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按提示词的长度预算选取示例。

选择器先从 `max_length` 扣除当前输入的长度，再按列表顺序加入格式化后的示例，直到遇到放不下的下一条。默认按空格或换行符分隔后的片段计数，并非模型词元计数。构造时必须提供 `examples` 和 `example_prompt`；其余参数见下方属性。

以下构造参数由 Pydantic 根据模型字段生成。上游参考页的空括号未列出这些字段。

## 签名 {#signature}

~~~python
LengthBasedExampleSelector(
    *,
    examples: list[dict[str, Any]],
    example_prompt: PromptTemplate,
    get_text_length: Callable[[str], int] = _get_length_based,
    max_length: int = 2048,
    example_text_lengths: list[int] = Field(default_factory=list),
)
~~~

## 示例 {#example}

下面的示例用一组反义词构造选择器，然后为新输入挑选长度预算内的例子。

~~~python
from langchain_core.example_selectors import LengthBasedExampleSelector
from langchain_core.prompts import PromptTemplate

# Define examples
examples = [
    {"input": "happy", "output": "sad"},
    {"input": "tall", "output": "short"},
    {"input": "fast", "output": "slow"},
]

# Create prompt template
example_prompt = PromptTemplate(
    input_variables=["input", "output"],
    template="Input: {input}\nOutput: {output}",
)

# Create selector with max length constraint
selector = LengthBasedExampleSelector(
    examples=examples,
    example_prompt=example_prompt,
    max_length=50,  # Maximum prompt length
)

# Select examples for a new input
selected = selector.select_examples({"input": "large", "output": "tiny"})
# Returns examples that fit within max_length constraint
~~~

## 基类 {#extends}

[`BaseExampleSelector`](https://reference.langchain.com/python/langchain-core/example_selectors/base/BaseExampleSelector)、`BaseModel`

## 属性 {#properties}

- <span id="member-examples-0"></span>[`examples`](https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/examples)：可供提示词模板格式化的示例列表。
- <span id="member-example_prompt-1"></span>[`example_prompt`](https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/example_prompt)：用于格式化每条示例的提示词模板。
- <span id="member-get_text_length-2"></span>[`get_text_length`](https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/get_text_length)：计算输入或已格式化示例长度的函数。
- <span id="member-max_length-3"></span>[`max_length`](https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/max_length)：用于选择示例的总长度上限。
- <span id="member-example_text_lengths-4"></span>[`example_text_lengths`](https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/example_text_lengths)：每条格式化后示例的长度，顺序与 `examples` 一致。

## 方法 {#methods}

- <span id="member-add_example-0"></span>[`add_example`](https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/add_example)：将新示例加入示例列表。
- <span id="member-aadd_example-1"></span>[`aadd_example`](https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/aadd_example)：通过异步接口将新示例加入示例列表。
- <span id="member-post_init-2"></span>[`post_init`](https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/post_init)：在模型初始化后格式化示例并计算长度。
- <span id="member-select_examples-3"></span>[`select_examples`](https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/select_examples)：根据当前输入的长度，选取预算内的示例。
- <span id="member-aselect_examples-4"></span>[`aselect_examples`](https://reference.langchain.com/python/langchain-core/example_selectors/length_based/LengthBasedExampleSelector/aselect_examples)：通过异步接口，按当前输入的长度选取预算内的示例。
