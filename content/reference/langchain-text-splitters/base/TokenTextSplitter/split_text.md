---
source: "https://reference.langchain.com/python/langchain-text-splitters/base/TokenTextSplitter/split_text"
title: "split_text"
kind: "method"
descriptionZh: "先将输入编码成 token，再切分为较小的文本块。"
status: "translated"
qualifiedName: "langchain_text_splitters.base.TokenTextSplitter.split_text"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L410"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

先将输入编码成 token，再切分为较小的文本块。

该方法按给定的分词配置对输入编码，按指定大小及重叠量将 token 序列分块，再解码成文本块。切分由 `split_text_on_tokens` 完成。

## 签名 {#signature}

~~~python
def split_text(self, text: str) -> list[str]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="text"></span>`text` | `str` | 是 | 待切分为较小文本块的输入文本。 |

## 返回值 {#returns}

`list[str]`

文本块列表，各块按分词和切分规则从输入文本中取得。

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L410)
