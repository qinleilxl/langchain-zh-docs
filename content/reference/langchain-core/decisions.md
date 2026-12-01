---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/decisions"
title: "decisions"
qualifiedName: "langchain_core.decisions"
descriptionZh: "决策模型针对文本、消息或结构化状态作答，返回带类型的概率结果。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

决策模型针对文本、消息或结构化状态作答，返回带类型的概率结果。

输入由待判断的状态和一组带类型的问题组成。可以询问某个判断成立的概率、从预设标签中选择一项、按有序标准评分，或定位图像中的目标。

## 属性 {#properties}

- <span id="member-Answer-0"></span>[`Answer`](https://reference.langchain.com/python/langchain-core/decisions/types/Answer)：决策模型返回的各类答案组成的可辨识联合类型。
- <span id="member-Question-1"></span>[`Question`](https://reference.langchain.com/python/langchain-core/decisions/types/Question)：决策模型接受的各类问题组成的可辨识联合类型。

## 函数 {#functions}

- <span id="member-import_attr-0"></span>[`import_attr()`](https://reference.langchain.com/python/langchain-core/_import_utils/import_attr)：从包中的模块导入指定属性。

## 类 {#classes}

- <span id="member-BaseDecisionModel-0"></span>[`BaseDecisionModel`](https://reference.langchain.com/python/langchain-core/decisions/base/BaseDecisionModel)：针对文本、消息或结构化状态回答带类型的问题。
- <span id="member-Box-1"></span>[`Box`](https://reference.langchain.com/python/langchain-core/decisions/types/Box)：在输入状态中的图像里定位指令所描述的目标。
- <span id="member-BoxAnswer-2"></span>[`BoxAnswer`](https://reference.langchain.com/python/langchain-core/decisions/types/BoxAnswer)：`Box` 问题所描述目标的位置。
- <span id="member-BoxCoordinates-3"></span>[`BoxCoordinates`](https://reference.langchain.com/python/langchain-core/decisions/types/BoxCoordinates)：用 `0` 到 `1` 的比例表示边界框四条边在图像上的位置。
- <span id="member-Choice-4"></span>[`Choice`](https://reference.langchain.com/python/langchain-core/decisions/types/Choice)：从一组给定的候选标签中选择一个。
- <span id="member-ChoiceAnswer-5"></span>[`ChoiceAnswer`](https://reference.langchain.com/python/langchain-core/decisions/types/ChoiceAnswer)：`Choice` 选中的标签，以及各标签的概率分布和选中标签的置信度。
- <span id="member-ClassifierRequest-6"></span>[`ClassifierRequest`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierRequest)：调用决策模型一次所需的完整输入。
- <span id="member-ClassifierResponse-7"></span>[`ClassifierResponse`](https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse)：一次分类请求返回的带类型的答案和元数据。
- <span id="member-Noul-8"></span>[`Noul`](https://reference.langchain.com/python/langchain-core/decisions/types/Noul)：提出一个二元问题，获取答案为“是”的概率。
- <span id="member-NoulAnswer-9"></span>[`NoulAnswer`](https://reference.langchain.com/python/langchain-core/decisions/types/NoulAnswer)：`Noul` 问题的答案为“是”的概率。
- <span id="member-NoulCriteria-10"></span>[`NoulCriteria`](https://reference.langchain.com/python/langchain-core/decisions/types/NoulCriteria)：为 `Noul` 问题的肯定和否定结果提供可选说明。
- <span id="member-Score-11"></span>[`Score`](https://reference.langchain.com/python/langchain-core/decisions/types/Score)：按一组有序的评分标准评估状态。
- <span id="member-ScoreAnswer-12"></span>[`ScoreAnswer`](https://reference.langchain.com/python/langchain-core/decisions/types/ScoreAnswer)：`Score` 的期望分数、评分标准、概率分布和置信度。

## 类型别名 {#type-aliases}

- <span id="member-Content-0"></span>[`Content`](https://reference.langchain.com/python/langchain-core/decisions/types/Content)：问题指令可使用的文本、JSON 对象或 JSON 数组。
- <span id="member-State-1"></span>[`State`](https://reference.langchain.com/python/langchain-core/decisions/types/State)：决策模型接受的顶层状态。

## 模块 {#modules}

- <span id="member-base-0"></span>[`base`](https://reference.langchain.com/python/langchain-core/decisions/base)：定义决策模型的基类。
- <span id="member-types-1"></span>[`types`](https://reference.langchain.com/python/langchain-core/decisions/types)：定义决策模型共用的问题、答案、请求和响应类型。
