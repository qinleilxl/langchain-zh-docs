---
source: "https://reference.langchain.com/python/langchain-text-splitters/base/TokenTextSplitter/from_tiktoken_encoder"
title: "from_tiktoken_encoder"
kind: "method"
descriptionZh: "创建使用 tiktoken 编码器计算文本长度的切分器。"
status: "translated"
qualifiedName: "langchain_text_splitters.base.TokenTextSplitter.from_tiktoken_encoder"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L369"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

创建使用 `tiktoken` 编码器计算文本长度的切分器。

与基类的实现相比，此方法还会把 tiktoken 配置传给构造函数，使切分和计长使用同一种编码。

## 签名 {#signature}

~~~python
@classmethod
def from_tiktoken_encoder(
    cls,
    encoding_name: str='gpt2',
    model_name: str | None=None,
    allowed_special: Literal['all'] | AbstractSet[str] | None=None,
    disallowed_special: Literal['all'] | Collection[str]='all',
    **kwargs: Any,
) -> Self: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="encoding_name"></span>`encoding_name` | `str` | 否 | 要使用的 tiktoken 编码名称。默认：`'gpt2'`。 |
| <span id="model_name"></span>`model_name` | `str \| None` | 否 | 模型名称。指定后优先使用模型对应的编码，忽略 `encoding_name`。默认：`None`。 |
| <span id="allowed_special"></span>`allowed_special` | `Literal['all'] \| AbstractSet[str] \| None` | 否 | 编码时允许出现的特殊 token。默认：`None`。 |
| <span id="disallowed_special"></span>`disallowed_special` | `Literal['all'] \| Collection[str]` | 否 | 编码时禁止出现的特殊 token。默认：`'all'`。 |
| `**kwargs` | `Any` | 否 | 传给父类或切分器构造函数的其他关键字参数。 |

## 返回值 {#returns}

`Self`

使用 tiktoken 计算长度的 `TokenTextSplitter` 实例。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L369)
