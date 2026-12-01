---
source: "https://reference.langchain.com/python/langchain-text-splitters/konlpy/KonlpyTextSplitter/split_text"
title: "split_text"
kind: "method"
descriptionZh: "用 KoNLPy 的 Kkma 对输入断句，再按切分配置合并为文本块。"
status: "translated"
qualifiedName: "langchain_text_splitters.konlpy.KonlpyTextSplitter.split_text"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/konlpy.py#L42"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

用 KoNLPy 的 `Kkma` 对输入断句，再按切分配置合并为文本块。

## 签名 {#signature}

~~~python
def split_text(self, text: str) -> list[str]: ...
~~~

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `text` | `str` | 是 | 待切分的文本。 |

## 返回值 {#returns}

`list[str]`

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/konlpy.py#L42)
