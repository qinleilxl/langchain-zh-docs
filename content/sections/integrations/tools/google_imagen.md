---
title: "Google imagen integration"
titleZh: "Google Imagen 工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/google_imagen"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Google Imagen 工具。"
integration:
  name: Google imagen
  pypi: langchain-google-vertexai
---

# Google Imagen 工具集成



> [Gemini Enterprise Agent Platform 上的 Imagen](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/overview) 为应用开发者提供 Google 的先进生成式图像 AI 能力。开发者可以构建新一代 AI 产品，在数秒内把用户的创意变成高质量的视觉素材。

在 LangChain 中使用 Imagen，可以执行以下任务：

- [VertexAIImageGeneratorChat](#image-generation)：仅凭文本提示生成新图像，即 AI 文生图。
- [VertexAIImageEditorChat](#image-editing)：根据文本提示编辑整张已上传或已生成的图像。
- [VertexAIImageCaptioning](#image-captioning)：为图像生成文字说明。
- [VertexAIVisualQnAChat](#visual-question-answering-vqa)：通过视觉问答（VQA）回答与图像有关的问题。
  - 注意：目前视觉问答（VQA）仅支持单轮对话。

## 图像生成 {#image-generation}

仅凭文本提示生成新图像，即 AI 文生图。

```python
from langchain.messages import AIMessage, HumanMessage
from langchain_google_vertexai.vision_models import VertexAIImageGeneratorChat
```

```python
# Create Image Generation model Object
generator = VertexAIImageGeneratorChat()
```

```python
messages = [HumanMessage(content=["a cat at the beach"])]
response = generator.invoke(messages)
```

```python
# To view the generated Image
generated_image = response.content[0]
```

```python
import base64
import io

from PIL import Image

# Parse response object to get base64 string for image
img_base64 = generated_image["image_url"]["url"].split(",")[-1]

# Convert base64 string to Image
img = Image.open(io.BytesIO(base64.decodebytes(bytes(img_base64, "utf-8"))))

# view Image
img
```

![Imagen 生成的猫](/images/integrations/imagen-generated-cat.jpg)

## 图像编辑 {#image-editing}

根据文本提示编辑整张已上传或已生成的图像。

### 编辑生成的图像 {#edit-generated-image}

```python
from langchain.messages import AIMessage, HumanMessage
from langchain_google_vertexai.vision_models import (
    VertexAIImageEditorChat,
    VertexAIImageGeneratorChat,
)
```

```python
# Create Image Generation model Object
generator = VertexAIImageGeneratorChat()

# Provide a text input for image
messages = [HumanMessage(content=["a cat at the beach"])]

# call the model to generate an image
response = generator.invoke(messages)

# read the image object from the response
generated_image = response.content[0]
```

```python
# Create Image Editor model Object
editor = VertexAIImageEditorChat()
```

```python
# Write prompt for editing and pass the "generated_image"
messages = [HumanMessage(content=[generated_image, "a dog at the beach "])]

# Call the model for editing Image
editor_response = editor.invoke(messages)
```

```python
import base64
import io

from PIL import Image

# Parse response object to get base64 string for image
edited_img_base64 = editor_response.content[0]["image_url"]["url"].split(",")[-1]

# Convert base64 string to Image
edited_img = Image.open(
    io.BytesIO(base64.decodebytes(bytes(edited_img_base64, "utf-8")))
)

# view Image
edited_img
```

![Imagen 编辑后的猫图像](/images/integrations/imagen-edited-cat.jpg)

## 图像描述 {#image-captioning}

```python
from langchain_google_vertexai import VertexAIImageCaptioning

# Initialize the Image Captioning Object
model = VertexAIImageCaptioning()
```

注意：此处使用[图像生成一节](#image-generation)中生成的图像。

```python
# use image generated in Image Generation Section
img_base64 = generated_image["image_url"]["url"]
response = model.invoke(img_base64)
print(f"Generated Caption : {response}")

# Convert base64 string to Image
img = Image.open(
    io.BytesIO(base64.decodebytes(bytes(img_base64.split(",")[-1], "utf-8")))
)

# display Image
img
```

```text
Generated Caption : a cat sitting on the beach looking at the camera
```

![Imagen 生成的海滩猫图像](/images/integrations/imagen-cat-beach.jpg)

## 视觉问答（VQA） {#visual-question-answering-vqa}

```python
from langchain_google_vertexai import VertexAIVisualQnAChat

model = VertexAIVisualQnAChat()
```

注意：此处使用[图像生成一节](#image-generation)中生成的图像。

```python
question = "What animal is shown in the image?"
response = model.invoke(
    input=[
        HumanMessage(
            content=[
                {"type": "image_url", "image_url": {"url": img_base64}},
                question,
            ]
        )
    ]
)

print(f"question : {question}\nanswer : {response.content}")

# Convert base64 string to Image
img = Image.open(
    io.BytesIO(base64.decodebytes(bytes(img_base64.split(",")[-1], "utf-8")))
)

# display Image
img
```

```text
question : What animal is shown in the image?
answer : cat
```

![Imagen 生成的海滩猫图像](/images/integrations/imagen-cat-beach.jpg)
