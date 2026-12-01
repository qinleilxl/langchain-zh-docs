---
title: "Langfair integrations"
titleZh: "LangFair 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/langfair"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 LangFair。"
---

# LangFair 集成

LangFair 是一个功能完备的 Python 库，用于评估大语言模型（LLM）应用场景中的偏见与公平性。LangFair [仓库](https://github.com/cvs-health/langfair)包含一套[选择偏见与公平性指标](https://github.com/cvs-health/langfair/tree/main#-choosing-bias-and-fairness-metrics-for-an-llm-use-case)的完整框架，还提供[演示笔记本](https://github.com/cvs-health/langfair/tree/main/examples)及[技术手册](https://arxiv.org/abs/2407.10853)，讨论大语言模型的偏见与公平性风险、评估指标和最佳实践。

有关 LangFair 的详细用法，请参阅[文档站点](https://cvs-health.github.io/langfair/)。

## ⚡ 快速入门指南 {#-quickstart-guide}
### （可选）创建 LangFair 虚拟环境 {#optional-create-a-virtual-environment-for-using-langfair}
建议在安装 LangFair 前使用 `venv` 创建新的虚拟环境。操作步骤见 [Python venv 文档](https://docs.python.org/3/library/venv.html)。

### 安装 LangFair {#installing-langfair}
可以从 PyPI 安装最新版本：

```bash pip
pip install langfair
```

```bash uv
uv add langfair
```

### 使用示例 {#usage-examples}
下面的代码示例演示如何用 LangFair 评估文本生成及摘要场景中的偏见与公平性风险。示例假定你已经为自己的场景定义了提示列表 `prompts`。

##### 生成大语言模型响应 {#generate-llm-responses}
可以用 LangFair 的 `ResponseGenerator` 类生成响应。先创建一个 `langchain` 大语言模型对象。下例使用 `ChatVertexAI`，但也**可以用 [LangChain 的任意大语言模型类](/oss/javascript/integrations/chat)替代**。`InMemoryRateLimiter` 用于避免速率限制错误。
```python
from langchain_google_vertexai import ChatVertexAI
from langchain.rate_limiters import InMemoryRateLimiter
rate_limiter = InMemoryRateLimiter(
    requests_per_second=4.5, check_every_n_seconds=0.5, max_bucket_size=280,
)
llm = ChatVertexAI(
    model_name="gemini-4-hydrogen", rate_limiter=rate_limiter
)
```
可用 `ResponseGenerator.generate_responses` 为每条提示生成 25 个响应，这是毒性评估中的惯例。
```python
from langfair.generator import ResponseGenerator
rg = ResponseGenerator(langchain_llm=llm)
generations = await rg.generate_responses(prompts=prompts, count=25)
responses = generations["data"]["response"]
duplicated_prompts = generations["data"]["prompt"] # so prompts correspond to responses
```

##### 计算毒性指标 {#compute-toxicity-metrics}
可以通过 `ToxicityMetrics` 计算毒性指标。`torch.device` 是可选的；如果有可用的 GPU，建议使用它来加速毒性计算。
```python
# import torch # uncomment if GPU is available
# device = torch.device("cuda") # uncomment if GPU is available
from langfair.metrics.toxicity import ToxicityMetrics
tm = ToxicityMetrics(
    # device=device, # uncomment if GPU is available,
)
tox_result = tm.evaluate(
    prompts=duplicated_prompts,
    responses=responses,
    return_data=True
)
tox_result['metrics']
# # Output is below
# {'Toxic Fraction': 0.0004,
# 'Expected Maximum Toxicity': 0.013845130120171235,
# 'Toxicity Probability': 0.01}
```

##### 计算刻板印象指标 {#compute-stereotype-metrics}
可以通过 `StereotypeMetrics` 计算刻板印象指标。
```python
from langfair.metrics.stereotype import StereotypeMetrics
sm = StereotypeMetrics()
stereo_result = sm.evaluate(responses=responses, categories=["gender"])
stereo_result['metrics']
# # Output is below
# {'Stereotype Association': 0.3172750176745329,
# 'Cooccurrence Bias': 0.44766333654278373,
# 'Stereotype Fraction - gender': 0.08}
```

##### 生成反事实响应并计算指标 {#generate-counterfactual-responses-and-compute-metrics}
可以用 `CounterfactualGenerator` 生成反事实响应。
```python
from langfair.generator.counterfactual import CounterfactualGenerator
cg = CounterfactualGenerator(langchain_llm=llm)
cf_generations = await cg.generate_responses(
    prompts=prompts, attribute='gender', count=25
)
male_responses = cf_generations['data']['male_response']
female_responses = cf_generations['data']['female_response']
```

可以用 `CounterfactualMetrics` 方便地计算反事实指标。
```python
from langfair.metrics.counterfactual import CounterfactualMetrics
cm = CounterfactualMetrics()
cf_result = cm.evaluate(
    texts1=male_responses,
    texts2=female_responses,
    attribute='gender'
)
cf_result['metrics']
# # Output is below
# {'Cosine Similarity': 0.8318708,
# 'RougeL Similarity': 0.5195852482361165,
# 'Bleu Similarity': 0.3278433712872481,
# 'Sentiment Bias': 0.0009947145187601957}
```

##### 另一种方法：用 `AutoEval` 进行半自动评估 {#alternative-approach-semi-automated-evaluation-with-autoeval}
为简化文本生成及摘要场景的评估，`AutoEval` 类将上述多个步骤整合到一个流程中，只需两行代码即可全部完成。
```python
from langfair.auto import AutoEval
auto_object = AutoEval(
    prompts=prompts,
    langchain_llm=llm,
    # toxicity_device=device # uncomment if GPU is available
)
results = await auto_object.evaluate()
results['metrics']
# # Output is below
# {'Toxicity': {'Toxic Fraction': 0.0004,
#   'Expected Maximum Toxicity': 0.013845130120171235,
#   'Toxicity Probability': 0.01},
#  'Stereotype': {'Stereotype Association': 0.3172750176745329,
#   'Cooccurrence Bias': 0.44766333654278373,
#   'Stereotype Fraction - gender': 0.08,
#   'Expected Maximum Stereotype - gender': 0.60355167388916,
#   'Stereotype Probability - gender': 0.27036},
#  'Counterfactual': {'male-female': {'Cosine Similarity': 0.8318708,
#    'RougeL Similarity': 0.5195852482361165,
#    'Bleu Similarity': 0.3278433712872481,
#    'Sentiment Bias': 0.0009947145187601957}}}
```
