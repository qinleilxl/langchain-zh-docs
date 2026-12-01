---
source: "https://reference.langchain.com/python/langchain-text-splitters/base/TextSplitter/from_huggingface_tokenizer"
title: "from_huggingface_tokenizer"
kind: "method"
descriptionZh: "用 Hugging Face 分词器计算文本长度，并创建切分器。"
status: "translated"
qualifiedName: "langchain_text_splitters.base.TextSplitter.from_huggingface_tokenizer"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L211"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

用 Hugging Face 分词器计算文本长度，并创建切分器。

## 签名 {#signature}

~~~python
@classmethod
def from_huggingface_tokenizer(
    cls,
    tokenizer: PreTrainedTokenizerBase,
    **kwargs: Any,
) -> TextSplitter: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="tokenizer"></span>`tokenizer` | `PreTrainedTokenizerBase` | 是 | 要使用的 Hugging Face 分词器。 |
| `**kwargs` | `Any` | 否 | 传给父类或切分器构造函数的其他关键字参数。 |

## 返回值 {#returns}

`TextSplitter`

通过 Hugging Face 分词器计算长度的 `TextSplitter` 实例。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L211)
