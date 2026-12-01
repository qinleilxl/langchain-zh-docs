---
title: "Splitting by token - Text splitter integration guide"
titleZh: "按令牌拆分文本"
source: "https://docs.langchain.com/oss/python/integrations/splitters/split_by_token"
status: "translated"
descriptionZh: ""
---

# 按令牌拆分文本

语言模型有令牌数量上限，输入不能超过这一上限。因此，[将文本拆成块](/oss/integrations/splitters/)时最好计算每块的令牌数量。可用的分词器很多；计数时应选用语言模型本身使用的分词器。

## tiktoken {#tiktoken}

> [!NOTE]
>
> **[tiktoken](https://github.com/openai/tiktoken) 是 `OpenAI` 开发的高速 `BPE` 分词器。**



可以用 `tiktoken` 估算令牌数量。对于 OpenAI 模型，估算结果通常更准确。

1. 如何拆分文本：按传入的字符分隔符拆分。
2. 如何衡量块大小：由 `tiktoken` 分词器计数。

[CharacterTextSplitter](https://reference.langchain.com/python/langchain-text-splitters/character/CharacterTextSplitter)、[RecursiveCharacterTextSplitter](https://reference.langchain.com/python/langchain-text-splitters/character/RecursiveCharacterTextSplitter) 和 [TokenTextSplitter](https://reference.langchain.com/python/langchain-text-splitters/base/TokenTextSplitter) 可以直接与 `tiktoken` 搭配使用。


```python
pip install --upgrade --quiet langchain-text-splitters tiktoken
```


```python
from langchain_text_splitters import CharacterTextSplitter

# This is a long document we can split up.
with open("state_of_the_union.txt") as f:
    state_of_the_union = f.read()
```

若要用 [CharacterTextSplitter](https://reference.langchain.com/python/langchain-text-splitters/character/CharacterTextSplitter) 拆分，再按 `tiktoken` 的计数合并文本块，请使用其 `.from_tiktoken_encoder()` 方法。请注意，此方法生成的文本块可能超过以 `tiktoken` 令牌数衡量的目标大小。

调用 `.from_tiktoken_encoder()` 时，可传入 `encoding_name`（如 `cl100k_base`）或 `model_name`（如 `gpt-4`）。`chunk_size`、`chunk_overlap`、`separators` 等其他参数都用于创建 `CharacterTextSplitter` 实例：


```python
text_splitter = CharacterTextSplitter.from_tiktoken_encoder(
    encoding_name="cl100k_base", chunk_size=100, chunk_overlap=0
)
texts = text_splitter.split_text(state_of_the_union)
```


```python
print(texts[0])
```
```text
Madam Speaker, Madam Vice President, our First Lady and Second Gentleman. Members of Congress and the Cabinet. Justices of the Supreme Court. My fellow Americans.

Last year COVID-19 kept us apart. This year we are finally together again.

Tonight, we meet as Democrats Republicans and Independents. But most importantly as Americans.

With a duty to one another to the American people to the Constitution.
```
要严格限制块大小，可以使用 `RecursiveCharacterTextSplitter.from_tiktoken_encoder`：任一超过限制的块都会被进一步递归拆分。


```python
from langchain_text_splitters import RecursiveCharacterTextSplitter

text_splitter = RecursiveCharacterTextSplitter.from_tiktoken_encoder(
    model_name="gpt-4",
    chunk_size=100,
    chunk_overlap=0,
)
```

也可以使用 `TokenTextSplitter`，它直接处理 `tiktoken` 的令牌，并确保每块小于指定大小。


```python
from langchain_text_splitters import TokenTextSplitter

text_splitter = TokenTextSplitter(chunk_size=10, chunk_overlap=0)

texts = text_splitter.split_text(state_of_the_union)
print(texts[0])
```
```text
Madam Speaker, Madam Vice President, our
```
有些语言（例如中文和日文）的某些文字可能会编码为两个或更多令牌。直接使用 `TokenTextSplitter` 可能将同一字符的令牌拆到不同块，从而产生无效的 Unicode 字符。若要确保每块都包含有效的 Unicode 字符串，请使用 `RecursiveCharacterTextSplitter.from_tiktoken_encoder` 或 `CharacterTextSplitter.from_tiktoken_encoder`。


<details>
<summary>JavaScript / TypeScript 示例</summary>

## js-tiktoken {#js-tiktoken}

> [!NOTE]
>
> **[js-tiktoken](https://github.com/dqbd/tiktoken) 是 `OpenAI` 创建的 `BPE` 分词器的 JavaScript 移植版本。**


可以通过 [TokenTextSplitter](https://reference.langchain.com/javascript/langchain-textsplitters/TokenTextSplitter) 使用 `tiktoken` 估算令牌数量。对于 OpenAI 模型，估算通常更准确。

1. 如何拆分文本：按传入的字符分隔符拆分。
2. 如何衡量块大小：由 `tiktoken` 分词器计数。

```bash npm
npm install @langchain/textsplitters
```

```bash pnpm
pnpm install @langchain/textsplitters
```

```bash yarn
yarn add @langchain/textsplitters
```

```bash bun
bun add @langchain/textsplitters
```

```ts
import { TokenTextSplitter } from "@langchain/textsplitters";
import { readFileSync } from "fs";

// Example: read a long document
const stateOfTheUnion = readFileSync("state_of_the_union.txt", "utf8");
```

若要用 [TokenTextSplitter](https://reference.langchain.com/javascript/langchain-textsplitters/TokenTextSplitter) 拆分并按 `tiktoken` 的计数合并文本块，可在初始化 [TokenTextSplitter](https://reference.langchain.com/javascript/langchain-textsplitters/TokenTextSplitter) 时传入 `encodingName`（如 cl100k_base）。请注意，此方法得到的文本块可能超过按 `tiktoken` 令牌数衡量的目标大小。

```ts
import { TokenTextSplitter } from "@langchain/textsplitters";

// Example: use cl100k_base encoding
const splitter = new TokenTextSplitter({ encodingName: "cl100k_base", chunkSize: 10, chunkOverlap: 0 });

const texts = splitter.splitText(stateOfTheUnion);
console.log(texts[0]);
```
```text
Madam Speaker, Madam Vice President, our First Lady and Second Gentleman. Members of Congress and the Cabinet. Justices of the Supreme Court. My fellow Americans.

Last year COVID-19 kept us apart. This year we are finally together again.

Tonight, we meet as Democrats Republicans and Independents. But most importantly as Americans.

With a duty to one another to the American people to the Constitution.
```

</details>


## spaCy {#spacy}

> [!NOTE]
>
> [spaCy](https://spacy.io/) 是使用 Python 和 Cython 编写的高级自然语言处理开源软件库。


LangChain 实现了基于 [spaCy 分词器](https://spacy.io/api/tokenizer)的拆分器。

1. 如何拆分文本：使用 `spaCy` 分词器。
2. 如何衡量块大小：按字符数。


```python
pip install --upgrade --quiet  spacy
```


```python
# This is a long document we can split up.
with open("state_of_the_union.txt") as f:
    state_of_the_union = f.read()
```


```python
from langchain_text_splitters import SpacyTextSplitter

text_splitter = SpacyTextSplitter(chunk_size=1000)

texts = text_splitter.split_text(state_of_the_union)
print(texts[0])
```
```text
Madam Speaker, Madam Vice President, our First Lady and Second Gentleman.

Members of Congress and the Cabinet.

Justices of the Supreme Court.

My fellow Americans.



Last year COVID-19 kept us apart.

This year we are finally together again.



Tonight, we meet as Democrats Republicans and Independents.

But most importantly as Americans.



With a duty to one another to the American people to the Constitution.



And with an unwavering resolve that freedom will always triumph over tyranny.



Six days ago, Russia’s Vladimir Putin sought to shake the foundations of the free world thinking he could make it bend to his menacing ways.

But he badly miscalculated.



He thought he could roll into Ukraine and the world would roll over.

Instead he met a wall of strength he never imagined.



He met the Ukrainian people.



From President Zelenskyy to every Ukrainian, their fearlessness, their courage, their determination, inspires the world.
```
## SentenceTransformers {#sentencetransformers}

[`SentenceTransformersTokenTextSplitter`](https://reference.langchain.com/python/langchain-text-splitters/sentence_transformers/SentenceTransformersTokenTextSplitter) 是专为 Sentence Transformers 模型设计的文本拆分器。默认情况下，它将文本划分为所选模型的令牌窗口能够容纳的块。

若要拆分文本，并按 Sentence Transformers 分词器的计数限制令牌数量，请创建 `SentenceTransformersTokenTextSplitter` 实例。以下参数可选：

- `chunk_overlap`：相邻块的令牌重叠数，为整数。
- `model_name`：Sentence Transformers 模型名，默认为 `"sentence-transformers/all-mpnet-base-v2"`。
- `tokens_per_chunk`：每个文本块的目标令牌数。


```python
from langchain_text_splitters import SentenceTransformersTokenTextSplitter

splitter = SentenceTransformersTokenTextSplitter(chunk_overlap=0)
text = "Lorem "

count_start_and_stop_tokens = 2
text_token_count = splitter.count_tokens(text=text) - count_start_and_stop_tokens
print(text_token_count)
```
```text
2
```

```python
token_multiplier = splitter.maximum_tokens_per_chunk // text_token_count + 1

# `text_to_split` does not fit in a single chunk
text_to_split = text * token_multiplier

print(f"tokens in text to split: {splitter.count_tokens(text=text_to_split)}")
```
```text
tokens in text to split: 514
```

```python
text_chunks = splitter.split_text(text=text_to_split)

print(text_chunks[1])
```
```text
lorem
```
## NLTK {#nltk}

> [!NOTE]
>
> **[自然语言工具包（Natural Language Toolkit）](https://en.wikipedia.org/wiki/Natural_Language_Toolkit)，通常简称 [NLTK](https://www.nltk.org/)，是一套用 Python 编写、面向英文的符号与统计自然语言处理（NLP）库和程序。**



除了按“\n\n”拆分，还可以使用 `NLTK`，按 [NLTK 分词器](https://www.nltk.org/api/nltk.tokenize.html)划分文本。

1. 如何拆分文本：使用 `NLTK` 分词器。
2. 如何衡量块大小：按字符数。


```python
# pip install nltk
```


```python
# This is a long document we can split up.
with open("state_of_the_union.txt") as f:
    state_of_the_union = f.read()
```


```python
from langchain_text_splitters import NLTKTextSplitter

text_splitter = NLTKTextSplitter(chunk_size=1000)
```


```python
texts = text_splitter.split_text(state_of_the_union)
print(texts[0])
```
```text
Madam Speaker, Madam Vice President, our First Lady and Second Gentleman.

Members of Congress and the Cabinet.

Justices of the Supreme Court.

My fellow Americans.

Last year COVID-19 kept us apart.

This year we are finally together again.

Tonight, we meet as Democrats Republicans and Independents.

But most importantly as Americans.

With a duty to one another to the American people to the Constitution.

And with an unwavering resolve that freedom will always triumph over tyranny.

Six days ago, Russia’s Vladimir Putin sought to shake the foundations of the free world thinking he could make it bend to his menacing ways.

But he badly miscalculated.

He thought he could roll into Ukraine and the world would roll over.

Instead he met a wall of strength he never imagined.

He met the Ukrainian people.

From President Zelenskyy to every Ukrainian, their fearlessness, their courage, their determination, inspires the world.

Groups of citizens blocking tanks with their bodies.
```
## KoNLPY {#konlpy}

> [!NOTE]
>
> [KoNLPy：在 Python 中处理韩语自然语言](https://konlpy.org/en/latest/)是用于韩语自然语言处理（NLP）的 Python 软件包。


按令牌拆分会把文本划分成更易处理的小单位，即令牌。令牌通常是词、短语、符号或其他对后续处理与分析有意义的元素。对于英语等语言，通常按空格和标点划分词语。拆分的效果很大程度取决于分词器能否理解该语言的结构并据此生成有意义的令牌。为英语设计的分词器无法理解韩语等其他语言特有的语义结构，因此不适合处理韩语文本。

### 使用 KoNLPy 的 Kkma 分析器拆分韩语令牌 {#token-splitting-for-korean-with-konlpys-kkma-analyzer}
针对韩语文本，KoNLPY 提供名为 `Kkma` 的形态分析器（Korean Knowledge Morpheme Analyzer，韩语知识语素分析器）。`Kkma` 可对韩语文本进行细致的形态分析，将句子拆成词、再将词拆成语素，并标注各令牌的词性。它还能将整段文字拆成独立的句子，对于处理长文本尤其有用。

### 使用注意事项 {#usage-considerations}
`Kkma` 以细致的分析闻名，但这种精度可能影响处理速度。因此，`Kkma` 更适合重视分析深度、对处理速度要求相对不高的应用。


```python
# pip install konlpy
```


```python
# This is a long Korean document that we want to split up into its component sentences.
with open("./your_korean_doc.txt") as f:
    korean_document = f.read()
```


```python
from langchain_text_splitters import KonlpyTextSplitter

text_splitter = KonlpyTextSplitter()
```


```python
texts = text_splitter.split_text(korean_document)
# The sentences are split with "\n\n" characters.
print(texts[0])
```
```text
춘향전 옛날에 남원에 이 도령이라는 벼슬아치 아들이 있었다.

그의 외모는 빛나는 달처럼 잘생겼고, 그의 학식과 기예는 남보다 뛰어났다.

한편, 이 마을에는 춘향이라는 절세 가인이 살고 있었다.

춘 향의 아름다움은 꽃과 같아 마을 사람들 로부터 많은 사랑을 받았다.

어느 봄날, 도령은 친구들과 놀러 나갔다가 춘 향을 만 나 첫 눈에 반하고 말았다.

두 사람은 서로 사랑하게 되었고, 이내 비밀스러운 사랑의 맹세를 나누었다.

하지만 좋은 날들은 오래가지 않았다.

도령의 아버지가 다른 곳으로 전근을 가게 되어 도령도 떠나 야만 했다.

이별의 아픔 속에서도, 두 사람은 재회를 기약하며 서로를 믿고 기다리기로 했다.

그러나 새로 부임한 관아의 사또가 춘 향의 아름다움에 욕심을 내 어 그녀에게 강요를 시작했다.

춘 향 은 도령에 대한 자신의 사랑을 지키기 위해, 사또의 요구를 단호히 거절했다.

이에 분노한 사또는 춘 향을 감옥에 가두고 혹독한 형벌을 내렸다.

이야기는 이 도령이 고위 관직에 오른 후, 춘 향을 구해 내는 것으로 끝난다.

두 사람은 오랜 시련 끝에 다시 만나게 되고, 그들의 사랑은 온 세상에 전해 지며 후세에까지 이어진다.

- 춘향전 (The Tale of Chunhyang)
```
## Hugging Face 分词器 {#hugging-face-tokenizer}

[Hugging Face](https://huggingface.co/docs/tokenizers/index) 提供多种分词器。

这里使用 Hugging Face 分词器 [GPT2TokenizerFast](https://huggingface.co/Ransaka/gpt2-tokenizer-fast) 按令牌数计算文本长度。

1. 如何拆分文本：按传入的字符分隔符拆分。
2. 如何衡量块大小：按 `Hugging Face` 分词器计算出的令牌数。


```python
from transformers import GPT2TokenizerFast

tokenizer = GPT2TokenizerFast.from_pretrained("gpt2")
```


```python
# This is a long document we can split up.
with open("state_of_the_union.txt") as f:
    state_of_the_union = f.read()
from langchain_text_splitters import CharacterTextSplitter
```


```python
text_splitter = CharacterTextSplitter.from_huggingface_tokenizer(
    tokenizer, chunk_size=100, chunk_overlap=0
)
texts = text_splitter.split_text(state_of_the_union)
```


```python
print(texts[0])
```
```text
Madam Speaker, Madam Vice President, our First Lady and Second Gentleman. Members of Congress and the Cabinet. Justices of the Supreme Court. My fellow Americans.

Last year COVID-19 kept us apart. This year we are finally together again.

Tonight, we meet as Democrats Republicans and Independents. But most importantly as Americans.

With a duty to one another to the American people to the Constitution.
```
