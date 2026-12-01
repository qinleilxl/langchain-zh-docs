---
title: "Replicate integrations"
titleZh: "Replicate 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/replicate"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Replicate。"
---

# Replicate 集成

本页介绍如何通过 LangChain 运行 Replicate 上的模型。

## 安装与配置 {#installation-and-setup}
- 创建 [Replicate](https://replicate.com) 账号。获取 API 密钥后，将其设置为环境变量 `REPLICATE_API_TOKEN`。
- 执行 `pip install replicate` 安装 [Replicate Python 客户端](https://github.com/replicate/replicate-python)。

## 调用模型 {#calling-a-model}

在 [Replicate 模型浏览页面](https://replicate.com/explore)找到模型，然后按 `owner-name/model-name:version` 格式填入模型名称和版本。

以这个 [Dolly 模型](https://replicate.com/replicate/dolly-v2-12b)为例，点击 API 选项卡。模型的名称与版本是 `"replicate/dolly-v2-12b:ef0e1aefc61f8e096ebe4db6b2bacc297daf2ef6899f0f7e001ec445893500e5"`。

只有 `model` 参数必填，其他模型参数也可以按 `input={model_param: value, ...}` 格式传入。


例如，运行 Stable Diffusion 时，如果想修改图像尺寸，可以这样做：

```
Replicate(model="stability-ai/stable-diffusion:db21e45d3f7023abc2a46ee38a23973f6dce16bb082a930b0c49861f96d1e5bf", input={'image_dimensions': '512x512'})
```

*注意：只会返回模型的第一个输出。*
接下来可以初始化模型：

```python
llm = Replicate(model="replicate/dolly-v2-12b:ef0e1aefc61f8e096ebe4db6b2bacc297daf2ef6899f0f7e001ec445893500e5")
```

并运行模型：

```python
prompt = """
Answer the following yes/no question by reasoning step by step.
Can a dog drive a car?
"""
llm(prompt)
```

通过这种语法，可以调用任意 Replicate 模型，不限于大语言模型。例如，可以调用 [Stable Diffusion](https://replicate.com/stability-ai/stable-diffusion)：

```python
text2image = Replicate(model="stability-ai/stable-diffusion:db21e45d3f7023abc2a46ee38a23973f6dce16bb082a930b0c49861f96d1e5bf", input={'image_dimensions':'512x512'})

image_output = text2image("A cat riding a motorcycle by Picasso")
```
