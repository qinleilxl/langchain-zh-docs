---
title: "Splitting recursively - Text splitter integration guide"
titleZh: "递归拆分文本"
source: "https://docs.langchain.com/oss/python/integrations/splitters/recursive_text_splitter"
status: "translated"
descriptionZh: ""
---

# 递归拆分文本

对于通用文本，推荐使用这种[文本拆分器](/oss/integrations/splitters/)。它接收一组字符作为参数，按给定顺序尝试拆分，直到各文本块足够小。默认列表是 `["\n\n", "\n", " ", ""]`。这样会尽可能保留完整的段落，其次是句子，再其次是词，因为这些往往是语义联系最紧密的文本单位。

1. 如何拆分文本：按字符列表依次尝试。
2. 如何衡量块大小：按字符数。

以下演示用法。

```shell
pip install -qU langchain-text-splitters
```

<details>
<summary>JavaScript / TypeScript 示例</summary>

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

</details>


要直接获取字符串内容，请使用 `.split_text`。

要创建 LangChain [Document](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象（例如供后续任务使用），请使用 `.create_documents`。

```python
from langchain_text_splitters import RecursiveCharacterTextSplitter

# Load example document
with open("state_of_the_union.txt") as f:
    state_of_the_union = f.read()

text_splitter = RecursiveCharacterTextSplitter(
    # Set a really small chunk size, just to show.
    chunk_size=100,
    chunk_overlap=20,
    length_function=len,
    is_separator_regex=False,
)
texts = text_splitter.create_documents([state_of_the_union])
print(texts[0])
print(texts[1])
```
```python
page_content='Madam Speaker, Madam Vice President, our First Lady and Second Gentleman. Members of Congress and'
page_content='of Congress and the Cabinet. Justices of the Supreme Court. My fellow Americans.'
```

```python
print(text_splitter.split_text(state_of_the_union)[:2])
```

```python
['Madam Speaker, Madam Vice President, our First Lady and Second Gentleman. Members of Congress and',
 'of Congress and the Cabinet. Justices of the Supreme Court. My fellow Americans.']
```


<details>
<summary>JavaScript / TypeScript 示例</summary>

要直接获取字符串内容，请使用 `.splitText`。

要创建 LangChain [Document](https://reference.langchain.com/javascript/langchain-core/documents/Document) 对象（例如供后续任务使用），请使用 `.createDocuments`。

```ts
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 100, chunkOverlap: 0 })
const texts = splitter.createDocuments([{ pageContent: "..." }])
```
```javascript
[
  { pageContent: "...", metadata: {} },
]
```

</details>


下面逐一说明上面为 `RecursiveCharacterTextSplitter` 设置的参数：

- `chunk_size`：文本块的最大大小，具体大小由 `length_function` 计算。
- `chunk_overlap`：相邻文本块的目标重叠量。保留重叠内容可减少因上下文被拆到不同块而造成的信息丢失。
- `length_function`：计算文本块大小的函数。
- `is_separator_regex`：是否将分隔符列表（默认为 `["\n\n", "\n", " ", ""]`）解释为正则表达式。


<details>
<summary>JavaScript / TypeScript 示例</summary>

- `chunkSize`：文本块的最大大小，具体大小由 `lengthFunction` 计算。
- `chunkOverlap`：相邻文本块的目标重叠量。保留重叠内容可减少因上下文被拆到不同块而造成的信息丢失。

</details>


## 拆分没有显式词边界的语言 {#splitting-text-from-languages-without-word-boundaries}

一些书写系统没有显式[词边界](https://en.wikipedia.org/wiki/Category:Writing_systems_without_word_boundaries)，例如中文、日文和泰文。使用默认分隔符列表 `["\n\n", "\n", " ", ""]` 可能会把一个词拆到不同的文本块中。为尽量保留完整词语，可以自定义分隔符列表，补充下列标点：

* 添加 ASCII 句点“`.`”、中文使用的 [Unicode 全角](https://en.wikipedia.org/wiki/Halfwidth_and_Fullwidth_Forms_(Unicode_block))句点“`．`”，以及中日文使用的[表意句号](https://en.wikipedia.org/wiki/CJK_Symbols_and_Punctuation)“`。`”。
* 添加泰文、缅甸文、高棉文和日文使用的[零宽空格](https://en.wikipedia.org/wiki/Zero-width_space)。
* 添加 ASCII 逗号“`,`”、Unicode 全角逗号“`，`”和 Unicode 表意逗号“`、`”。

```python
text_splitter = RecursiveCharacterTextSplitter(
    separators=[
        "\n\n",
        "\n",
        " ",
        ".",
        ",",
        "\u200b",  # Zero-width space
        "\uff0c",  # Fullwidth comma
        "\u3001",  # Ideographic comma
        "\uff0e",  # Fullwidth full stop
        "\u3002",  # Ideographic full stop
        "",
    ],
    # Existing args
)
```

<details>
<summary>JavaScript / TypeScript 示例</summary>

```ts
const splitter = new RecursiveCharacterTextSplitter({
  separators: [
    "\n\n",
    "\n",
    " ",
    ".",
    ",",
    "\u200b",  // Zero-width space
    "\uff0c",  // Fullwidth comma
    "\u3001",  // Ideographic comma
    "\uff0e",  // Fullwidth full stop
    "\u3002",  // Ideographic stop
    "",
  ],
});
```

</details>
