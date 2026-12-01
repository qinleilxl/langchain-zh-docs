---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/Box"
title: "Box"
qualifiedName: "langchain_core.decisions.types.Box"
descriptionZh: "在输入状态中的图像里定位指令所描述的目标。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L209"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在输入状态中的图像里定位指令所描述的目标。

答案用相对于图像高、宽的比例表示边界框四条边的位置。

## 签名 {#signature}

~~~python
Box(
    *,
    type: Literal["box"] = "box",
    instructions: Content,
)
~~~

## 继承关系 {#extends}

- `pydantic.BaseModel`

## 属性 {#properties}

- <span id="member-model_config-0"></span>[`model_config`](https://reference.langchain.com/python/langchain-core/decisions/types/Box/model_config)：Pydantic 模型配置，禁止传入未定义字段。
- <span id="member-type-1"></span>[`type`](https://reference.langchain.com/python/langchain-core/decisions/types/Box/type)：序列化时用来区分问题类型的字段。图像定位问题使用 `"box"`。
- <span id="member-instructions-2"></span>[`instructions`](https://reference.langchain.com/python/langchain-core/decisions/types/Box/instructions)：说明需要在图像中定位的目标。
