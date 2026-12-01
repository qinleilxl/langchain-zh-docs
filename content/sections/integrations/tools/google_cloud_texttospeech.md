---
title: "Google cloud text-to-speech integration"
titleZh: "Google Cloud Text-to-Speech 工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/google_cloud_texttospeech"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Google Cloud Text-to-Speech 工具。"
integration:
  name: Google cloud text-to-speech
  pypi: langchain-google-community
---

# Google Cloud Text-to-Speech 工具集成



> [Google Cloud Text-to-Speech](https://cloud.google.com/text-to-speech) 可帮助开发者合成自然流畅的语音，提供 100 多种声音，覆盖多种语言和变体。它结合了 DeepMind 在 WaveNet 上的开创性研究与 Google 的神经网络，以尽可能高的保真度输出语音。
>
> 支持英语、德语、波兰语、西班牙语、意大利语、法语、葡萄牙语和印地语等多种语言。

本笔记本演示如何调用 `Google Cloud Text-to-Speech API` 来合成语音。

首先需要设置 Google Cloud 项目。请参照 [Google Cloud Text-to-Speech 配置说明](https://cloud.google.com/text-to-speech/docs/before-you-begin)。

```python
!pip install -U langchain-google-community[texttospeech]
```

## 实例化 {#instantiation}

```python
from langchain_google_community import TextToSpeechTool
```

## 已弃用的 GoogleCloudTextToSpeechTool {#deprecated-googlecloudtexttospeechtool}

> [!WARNING]
>
> `langchain-community` 软件包已停止维护。从 `langchain_community` 导入功能的示例可能已经过时或无法运行，请谨慎使用。


```python
from langchain_community.tools import GoogleCloudTextToSpeechTool
```

```python
text_to_speak = "Hello world!"

tts = GoogleCloudTextToSpeechTool()
tts.name
```

可以先生成音频并保存到临时文件，再播放该文件。

```python
speech_file = tts.run(text_to_speak)
```
