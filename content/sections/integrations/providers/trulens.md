---
title: "Trulens integrations"
titleZh: "TruLens 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/trulens"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 TruLens。"
---

# TruLens 集成

> [TruLens](https://trulens.org) 是一个[开源](https://github.com/truera/trulens)软件包，为基于大语言模型（LLM）的应用提供插装和评估工具。

本页介绍如何用 [TruLens](https://trulens.org) 评估和追踪基于 LangChain 构建的大语言模型应用。


## 安装与配置 {#installation-and-setup}

安装 Python 软件包 `trulens-eval`。

```bash pip
pip install trulens-eval
```

```bash uv
uv add trulens-eval
```

## 快速入门 {#quickstart}

集成详情见 [TruLens 文档](https://www.trulens.org/cookbook/frameworks/langchain/langchain_quickstart/)。

### 追踪 {#tracking}

创建大语言模型调用链后，可以用 TruLens 进行评估和追踪。
TruLens 内置多种[可直接使用的反馈函数](https://www.trulens.org/component_guides/evaluation/feedback_implementations/)，
同时也提供可扩展的大语言模型评估框架。

创建反馈函数：

```python
from trulens_eval.feedback import Feedback, Huggingface, OpenAI

# Initialize HuggingFace-based feedback function collection class:
hugs = Huggingface()
openai = OpenAI()

# Define a language match feedback function using HuggingFace.
lang_match = Feedback(hugs.language_match).on_input_output()
# By default this will check language match on the main app input and main app
# output.

# Question/answer relevance between overall question and answer.
qa_relevance = Feedback(openai.relevance).on_input_output()
# By default this will evaluate feedback on main app input and main app output.

# Toxicity of input
toxicity = Feedback(openai.toxicity).on_input()
```

### 链 {#chains}

配置用于评估大语言模型的反馈函数后，可以用
TruChain 封装应用，以进行详细追踪、记录日志和评估。

注意：创建 `chain` 的代码见
[TruLens 文档](https://www.trulens.org/cookbook/frameworks/langchain/langchain_quickstart/)。

```python
from trulens_eval import TruChain

# wrap your chain with TruChain
truchain = TruChain(
    chain,
    app_id='Chain1_ChatApplication',
    feedbacks=[lang_match, qa_relevance, toxicity]
)
# Note: any `feedbacks` specified here will be evaluated and logged whenever the chain is used.
truchain("que hora es?")
```

### 评估 {#evaluation}

现在可以分析你的大语言模型应用了。

这样就能直观了解应用表现。迭代新版本时，可以按已设置的各项质量指标对比各版本的表现。也可以逐条查看评估结果，并检查每条记录的链元数据。

```python
from trulens_eval import Tru

tru = Tru()
tru.run_dashboard() # open a Streamlit app to explore
```

有关 TruLens 的详情，请访问 [trulens.org](https://www.trulens.org/)。
