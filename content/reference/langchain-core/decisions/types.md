---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/decisions/types"
title: "types"
qualifiedName: "langchain_core.decisions.types"
descriptionZh: "定义决策模型共用的问题、答案、请求和响应类型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

定义决策模型共用的问题、答案、请求和响应类型。

## 属性 {#properties}

- <span id="member-Question-0"></span>[`Question`](https://reference.langchain.com/python/langchain-core/decisions/types/Question)：决策模型接受的各类问题组成的可辨识联合类型。
- <span id="member-Answer-1"></span>[`Answer`](https://reference.langchain.com/python/langchain-core/decisions/types/Answer)：决策模型返回的各类答案组成的可辨识联合类型。

## 类 {#classes}

- <span id="member-BaseMessage-0"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：LangChain 各类消息的基类。
- <span id="member-UsageMetadata-1"></span>[`UsageMetadata`](https://reference.langchain.com/python/langchain-core/messages/ai/UsageMetadata)：描述模型 token 用量的标准类型。
- <span id="member-NoulCriteria-2"></span>[`NoulCriteria`](https://reference.langchain.com/python/langchain-core/decisions/types/NoulCriteria)：为 `Noul` 问题的肯定和否定结果提供可选说明。
- <span id="member-Noul-3"></span>[`Noul`](https://reference.langchain.com/python/langchain-core/decisions/types/Noul)：提出一个二元问题，获取答案为“是”的概率。
- <span id="member-Choice-4"></span>[`Choice`](https://reference.langchain.com/python/langchain-core/decisions/types/Choice)：从一组给定的候选标签中选择一个。
- <span id="member-Score-5"></span>[`Score`](https://reference.langchain.com/python/langchain-core/decisions/types/Score)：按一组有序的评分标准评估状态。
- <span id="member-Box-6"></span>[`Box`](https://reference.langchain.com/python/langchain-core/decisions/types/Box)：在输入状态中的图像里定位指令所描述的目标。
- <span id="member-ClassifierRequest-7"></span>[`ClassifierRequest`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierRequest)：调用决策模型一次所需的完整输入。
- <span id="member-NoulAnswer-8"></span>[`NoulAnswer`](https://reference.langchain.com/python/langchain-core/decisions/types/NoulAnswer)：`Noul` 问题的答案为“是”的概率。
- <span id="member-ChoiceAnswer-9"></span>[`ChoiceAnswer`](https://reference.langchain.com/python/langchain-core/decisions/types/ChoiceAnswer)：`Choice` 选中的标签，以及各标签的概率分布和选中标签的置信度。
- <span id="member-ScoreAnswer-10"></span>[`ScoreAnswer`](https://reference.langchain.com/python/langchain-core/decisions/types/ScoreAnswer)：`Score` 的期望分数、评分标准、概率分布和置信度。
- <span id="member-BoxCoordinates-11"></span>[`BoxCoordinates`](https://reference.langchain.com/python/langchain-core/decisions/types/BoxCoordinates)：用 `0` 到 `1` 的比例表示边界框四条边在图像上的位置。
- <span id="member-BoxAnswer-12"></span>[`BoxAnswer`](https://reference.langchain.com/python/langchain-core/decisions/types/BoxAnswer)：`Box` 问题所描述目标的位置。
- <span id="member-ClassifierResponse-13"></span>[`ClassifierResponse`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse)：一次分类请求返回的带类型的答案和元数据。

## 类型别名 {#type-aliases}

- <span id="member-Content-0"></span>[`Content`](https://reference.langchain.com/python/langchain-core/decisions/types/Content)：问题指令可使用的文本、JSON 对象或 JSON 数组。
- <span id="member-State-1"></span>[`State`](https://reference.langchain.com/python/langchain-core/decisions/types/State)：决策模型接受的顶层状态。
