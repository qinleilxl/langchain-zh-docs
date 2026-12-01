---
title: decisions
kind: module
source: https://reference.langchain.com/javascript/langchain-core/decisions
descriptionZh: "使用决策模型对文字、消息或结构化状态提出带类型的问题。"
status: translated
qualifiedName: "@langchain/core/decisions"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/decisions/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

一个决策模型可以针对同一份状态回答多道问题。按需要选择二元概率、类别、多级评分或图像定位，并由应用自行设定置信度阈值。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/decisions";
```

## 函数 {#functions}

### [`parseClassifierResponse`](https://reference.langchain.com/javascript/langchain-core/decisions/parseClassifierResponse) {#member-parseClassifierResponse-0}

验证提供方的响应并返回 `ClassifierResponse`。未知的回答类型会被拒绝，未知字段会被丢弃。使用量不完整时用零补齐计数，并求和得到 `total_tokens`。

### [`parseQuestions`](https://reference.langchain.com/javascript/langchain-core/decisions/parseQuestions) {#member-parseQuestions-1}

验证问题映射。每道题必须符合其类型的模式，包括必填指令和相应的最少选项数；未知键会被拒绝。验证通过后原样返回映射。

## 类 {#classes}

### [`BaseDecisionModel`](https://reference.langchain.com/javascript/langchain-core/decisions/BaseDecisionModel) {#member-BaseDecisionModel-0}

回答有关文字、消息或结构化状态的带类型问题。模型用一道或多道问题评估同一份状态，返回 `Noul` 的概率、`Choice` 选中的标签、`Score` 的期望等级，或 `Box` 的位置。回答保留概率分布和置信度，应用可按需选择阈值。子类通过实现 `_classify` 调用模型提供方。基类验证问题，并处理回调、追踪元数据和词元用量报告。

## 接口 {#interfaces}

### [`BaseDecisionModelFields`](https://reference.langchain.com/javascript/langchain-core/decisions/BaseDecisionModelFields) {#member-BaseDecisionModelFields-0}

所有决策模型共有的字段。

### [`ClassifierRequest`](https://reference.langchain.com/javascript/langchain-core/decisions/ClassifierRequest) {#member-ClassifierRequest-1}

单次决策模型调用的完整输入。将状态和问题一起放入可运行组件的输入，能让两者都参与组合、批处理和追踪。

### [`ClassifierResponse`](https://reference.langchain.com/javascript/langchain-core/decisions/ClassifierResponse) {#member-ClassifierResponse-2}

单次分类请求返回的带类型回答和元数据。从 `answers` 读取全部回答，或用 `nouls`、`choices`、`scores` 和 `boxes` 按回答类型查看。每个映射都保留 `ClassifierRequest.questions` 中传入的问题 ID。这些视图不可枚举，因此不会在追踪记录或 `JSON.stringify` 的结果中重复出现。泛型 `Q` 是原问题映射；如果已知它的类型，回答和视图会按问题 ID 推导，`Choice` 回答的 `choice` 也会限定为该题的某个标签。

### [`ClassifierResponseFields`](https://reference.langchain.com/javascript/langchain-core/decisions/ClassifierResponseFields) {#member-ClassifierResponseFields-3}

模型提供方构建 `ClassifierResponse` 时填入的字段。

## 类型别名 {#type-aliases}

### [`Answer`](https://reference.langchain.com/javascript/langchain-core/decisions/Answer) {#member-Answer-0}

决策模型所返回回答的辨识联合类型。

### [`AnswerFor`](https://reference.langchain.com/javascript/langchain-core/decisions/AnswerFor) {#member-AnswerFor-1}

从问题类型推导其回答类型。对于 `Choice`，回答里的 `choice` 限定为该题的某个标签。

### [`Answers`](https://reference.langchain.com/javascript/langchain-core/decisions/Answers) {#member-Answers-2}

按问题 ID 索引的回答，其类型由所提问题推导。

### [`Box`](https://reference.langchain.com/javascript/langchain-core/decisions/Box) {#member-Box-3}

按指令在状态中的图像内定位目标。回答将框的各边表示为图像高或宽的比例。

### [`BoxAnswer`](https://reference.langchain.com/javascript/langchain-core/decisions/BoxAnswer) {#member-BoxAnswer-4}

`Box` 问题所描述目标的位置。`confidence` 是 0 到 1 之间的置信度；提供方未报告时为 `undefined`。

### [`BoxCoordinates`](https://reference.langchain.com/javascript/langchain-core/decisions/BoxCoordinates) {#member-BoxCoordinates-5}

框的各边用 0 到 1 的图像高宽比例表示。上边和下边从图像顶部量起，左边和右边从左侧量起。

### [`Choice`](https://reference.langchain.com/javascript/langchain-core/decisions/Choice) {#member-Choice-6}

从一组固定备选项中选出一个标签。适用于没有自然顺序的分类决策，如分派支持请求、识别文档类型或判断意图。回答包含选中标签、各标签的概率及置信度。`criteria` 把标签映射到文字、JSON 或 `null` 形式的说明。如果这些标签可能无法涵盖全部输入，可以加上 `other` 或 `none_of_the_above`。

### [`ChoiceAnswer`](https://reference.langchain.com/javascript/langchain-core/decisions/ChoiceAnswer) {#member-ChoiceAnswer-7}

`Choice` 选中的标签及其概率分布和置信度。`choice` 是在 `Choice.criteria` 中提供的某个标签。`probabilities` 按标签保存完整概率分布，便于应用采用不同于提供方的置信度计算方式或风险策略。`confidence` 是选中标签 0 到 1 之间的置信度。各提供方会说明如何计算它；请结合自动决策出错的后果设定阈值。

### [`Content`](https://reference.langchain.com/javascript/langchain-core/decisions/Content) {#member-Content-8}

问题指令中使用的文字、JSON 对象或 JSON 数组。与 `State` 一样，LangChain 标准媒体块可出现在指令和判定标准的任意位置。提供方会将其作为媒体发送；如果 API 不接受问题中的媒体，则报错。

### [`JsonValue`](https://reference.langchain.com/javascript/langchain-core/decisions/JsonValue) {#member-JsonValue-9}

任何能用 JSON 表示的值。

### [`Noul`](https://reference.langchain.com/javascript/langchain-core/decisions/Noul) {#member-Noul-10}

提出一个二元问题，得到答案为「是」的概率。适用于应用本身需要这一概率的场景，例如判断消息是否在报告故障或申请退款。接近 1 表示强烈支持「是」，接近 0 表示强烈支持「否」，接近 0.5 表示不确定；回答没有单独的置信度字段。即使问题 ID 看起来已能说明含义，也应在 `instructions` 写出完整的判断要求。可选的 `criteria` 用于界定「是」和「否」。

### [`NoulAnswer`](https://reference.langchain.com/javascript/langchain-core/decisions/NoulAnswer) {#member-NoulAnswer-11}

`Noul` 问题的答案为「是」的概率，范围是 0 到 1。

### [`NoulCriteria`](https://reference.langchain.com/javascript/langchain-core/decisions/NoulCriteria) {#member-NoulCriteria-12}

`Noul` 两种结果的可选说明。当指令本身有歧义时，可以说明什么应算作「是」或「否」。两个值都接受任意 JSON 值，调用者可以给出简短说明或结构化示例；键名固定为 `true` 和 `false`。

### [`Question`](https://reference.langchain.com/javascript/langchain-core/decisions/Question) {#member-Question-13}

决策模型可接受的问题类型组成的辨识联合类型。

### [`Score`](https://reference.langchain.com/javascript/langchain-core/decisions/Score) {#member-Score-14}

按有顺序的评分标准评估状态。适用于能描述不同等级的问题，比如严重程度、紧急程度或客户不满程度。`criteria` 按传入顺序列出至少两个等级，从 0 开始编号。返回的分数是期望值，可能介于两个整数等级之间；仍可读取完整的概率分布来制定自己的决策逻辑。

### [`ScoreAnswer`](https://reference.langchain.com/javascript/langchain-core/decisions/ScoreAnswer) {#member-ScoreAnswer-15}

`Score` 的期望值及评分标准、概率分布和置信度。`score` 是在评分尺度上的期望位置，可以是小数，因为它汇总了分布而非挑选一个等级。`legend` 保留原等级说明，`probabilities` 保留概率分布，两者都使用从零起算的等级作键。`confidence` 介于 0 和 1 之间，来自等级分布。由于 JSON 键是字符串，`legend` 和 `probabilities` 的类型是 `Record<string, ...>`，不过仍可用 `legend[0]` 访问。

### [`State`](https://reference.langchain.com/javascript/langchain-core/decisions/State) {#member-State-16}

决策模型接受的根状态，可以是字符串、JSON 对象或 JSON 数组。LangChain 的 `BaseMessage` 对象及消息数组可出现在根位置，也可以嵌套在对象或数组中的任意深度。LangChain 标准媒体块可出现在状态的任何位置，例如 `{ type: "image", data: ..., mimeType: ... }`。各提供方会说明支持哪些媒体，以及如何发送其原生 API 无法直接接收的状态。

### [`StateValue`](https://reference.langchain.com/javascript/langchain-core/decisions/StateValue) {#member-StateValue-17}

`State` 根节点以下允许出现的值。
