---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/BoxAnswer"
title: "BoxAnswer"
qualifiedName: "langchain_core.decisions.types.BoxAnswer"
descriptionZh: "Box 问题所描述目标的位置。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L315"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

[`Box`](https://reference.langchain.com/python/langchain-core/decisions/types/Box) 问题所描述目标的位置。

## 签名 {#signature}

~~~python
BoxAnswer(
    *,
    type: Literal["box"],
    box: BoxCoordinates,
    confidence: float | None = None,
)
~~~

## 继承关系 {#extends}

- `pydantic.BaseModel`

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain-core/decisions/types/BoxAnswer/type)：序列化时用来区分答案类型的字段。图像定位答案使用 `"box"`。
- <span id="member-box-1"></span>[`box`](https://reference.langchain.com/python/langchain-core/decisions/types/BoxAnswer/box)：定位到的边界框的四条边。
- <span id="member-confidence-2"></span>[`confidence`](https://reference.langchain.com/python/langchain-core/decisions/types/BoxAnswer/confidence)：对定位结果的置信度，取值范围为 `0` 到 `1`；提供方未报告时为 `None`。
