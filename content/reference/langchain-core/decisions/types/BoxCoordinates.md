---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/BoxCoordinates"
title: "BoxCoordinates"
qualifiedName: "langchain_core.decisions.types.BoxCoordinates"
descriptionZh: "用 0 到 1 的比例表示边界框四条边在图像上的位置。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L299"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用 `0` 到 `1` 的比例表示边界框四条边在图像上的位置。

纵向坐标从图像顶部起算，按图像高度归一化；横向坐标从图像左侧起算，按图像宽度归一化。

## 签名 {#signature}

~~~python
BoxCoordinates(
    *,
    top: float,
    bottom: float,
    left: float,
    right: float,
)
~~~

## 继承关系 {#extends}

- `pydantic.BaseModel`

## 属性 {#properties}

- <span id="member-top-0"></span>[`top`](https://reference.langchain.com/python/langchain-core/decisions/types/BoxCoordinates/top)：边界框上边到图像顶部的距离，占图像高度的比例。
- <span id="member-bottom-1"></span>[`bottom`](https://reference.langchain.com/python/langchain-core/decisions/types/BoxCoordinates/bottom)：边界框下边到图像顶部的距离，占图像高度的比例。
- <span id="member-left-2"></span>[`left`](https://reference.langchain.com/python/langchain-core/decisions/types/BoxCoordinates/left)：边界框左边到图像左侧的距离，占图像宽度的比例。
- <span id="member-right-3"></span>[`right`](https://reference.langchain.com/python/langchain-core/decisions/types/BoxCoordinates/right)：边界框右边到图像左侧的距离，占图像宽度的比例。
