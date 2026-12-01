---
title: "Upstage groundedness check integration"
titleZh: "Upstage 依据性检查工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/upstage_groundedness_check"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Upstage 依据性检查工具。"
integration:
  name: Upstage groundedness check
  pypi: langchain-upstage
---

# Upstage 依据性检查工具集成


本笔记本介绍如何开始使用 Upstage 依据性检查模型。

## 安装 {#installation}

安装 `langchain-upstage` 软件包。

```bash
pip install -U langchain-upstage
```

## 环境配置 {#environment-setup}

请务必设置以下环境变量：

- `UPSTAGE_API_KEY`：在 [Upstage 开发者文档](https://developers.upstage.ai/docs/getting-started/quick-start)中获取的 Upstage API 密钥。

```python
import os

os.environ["UPSTAGE_API_KEY"] = "YOUR_API_KEY"
```

## 用法 {#usage}

初始化 `UpstageGroundednessCheck` 类。

```python
from langchain_upstage import UpstageGroundednessCheck

groundedness_check = UpstageGroundednessCheck()
```

使用 `run` 方法检查输入文本是否有依据。

```python
request_input = {
    "context": "Mauna Kea is an inactive volcano on the island of Hawai'i. Its peak is 4,207.3 m above sea level, making it the highest point in Hawaii and second-highest peak of an island on Earth.",
    "answer": "Mauna Kea is 5,207.3 meters tall.",
}

response = groundedness_check.invoke(request_input)
print(response)
```
