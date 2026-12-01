---
title: "Ray serve integrations"
titleZh: "Ray Serve 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/ray_serve"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Ray Serve。"
---

# Ray Serve 集成

[Ray Serve](https://docs.ray.io/en/latest/serve/index.html) 是一个可扩展的模型服务库，用于构建在线推理 API。Serve 尤其适合组合不同系统。你可以完全用 Python 代码将多条链和业务逻辑组合成复杂的推理服务。

## 本笔记本的目标 {#goal-of-this-notebook}

这个笔记本通过一个简单示例演示如何将 OpenAI 调用链部署到生产环境。也可以基于它部署自己的自托管模型，轻松指定模型在生产环境中高效运行所需的硬件资源量（GPU 和 CPU）。包括自动扩缩容在内的可用选项，详见 Ray Serve [文档](https://docs.ray.io/en/latest/serve/getting_started.html)。

## 配置 Ray Serve {#setup-ray-serve}

运行 `pip install ray[serve]` 安装 Ray。

## 通用部署框架 {#general-skeleton}

部署服务的通用代码框架如下：

```python
# 0: Import ray serve and request from starlette
from ray import serve
from starlette.requests import Request


# 1: Define a Ray Serve deployment.
@serve.deployment
class LLMServe:
    def __init__(self) -> None:
        # All the initialization code goes here
        pass

    async def __call__(self, request: Request) -> str:
        # You can parse the request here
        # and return a response
        return "Hello World"


# 2: Bind the model to deployment
deployment = LLMServe.bind()

# 3: Run the deployment
serve.api.run(deployment)
```

```python
# Shutdown the deployment
serve.api.shutdown()
```

## 部署带自定义提示的 OpenAI 调用链示例 {#example-of-deploying-and-openai-chain-with-custom-prompts}

在 [OpenAI API 密钥页面](https://platform.openai.com/account/api-keys)获取密钥。运行以下代码时，系统会提示你提供 API 密钥。

```python
from langchain_classic.chains import LLMChain
from langchain_core.prompts import PromptTemplate
from langchain_openai import OpenAI
```

```python
from getpass import getpass

OPENAI_API_KEY = getpass()
```

```python
@serve.deployment
class DeployLLM:
    def __init__(self):
        # We initialize the LLM, template and the chain here
        llm = OpenAI(openai_api_key=OPENAI_API_KEY)
        template = "Question: {question}\n\nAnswer: Let's think step by step."
        prompt = PromptTemplate.from_template(template)
        self.chain = LLMChain(llm=llm, prompt=prompt)

    def _run_chain(self, text: str):
        return self.chain(text)

    async def __call__(self, request: Request):
        # 1. Parse the request
        text = request.query_params["text"]
        # 2. Run the chain
        resp = self._run_chain(text)
        # 3. Return the response
        return resp["text"]
```

现在可以绑定部署。

```python
# Bind the model to deployment
deployment = DeployLLM.bind()
```

运行部署时，可指定端口号和主机。

```python
# Example port number
PORT_NUMBER = 8282
# Run the deployment
serve.api.run(deployment, port=PORT_NUMBER)
```

服务已经在 `localhost:8282` 上运行，可以发送 POST 请求获取结果。

```python
import requests

text = "What NFL team won the Super Bowl in the year Justin Beiber was born?"
response = requests.post(f"http://localhost:{PORT_NUMBER}/?text={text}")
print(response.content.decode())
```
