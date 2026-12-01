---
title: "Google cloud storage file integration"
titleZh: "Google Cloud Storage 文件加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/google_cloud_storage_file"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Google Cloud Storage 文件加载器。"
integration:
  name: Google cloud storage file
  pypi: langchain-google-community
---

# Google Cloud Storage 文件加载器集成

> [Google Cloud Storage](https://en.wikipedia.org/wiki/Google_Cloud_Storage) 是一项用于存储非结构化数据的托管服务。

本页介绍如何从 Google Cloud Storage（GCS）的文件对象（`Google Cloud Storage (GCS) file object (blob)`）加载文档对象。

```python
pip install -qU  langchain-google-community[gcs]
```

```python
from langchain_google_community import GCSFileLoader
```

```python
loader = GCSFileLoader(project_name="aist", bucket="testing-hwc", blob="fake.docx")
```

```python
loader.load()
```

```text
/Users/harrisonchase/workplace/langchain/.venv/lib/python3.10/site-packages/google/auth/_default.py:83: UserWarning: Your application has authenticated using end user credentials from Google Cloud SDK without a quota project. You might receive a "quota exceeded" or "API not enabled" error. We recommend you rerun `gcloud auth application-default login` and make sure a quota project is added. Or you can use service accounts instead. For more information about service accounts, see https://cloud.google.com/docs/authentication/
  warnings.warn(_CLOUD_SDK_CREDENTIALS_WARNING)
```

```python
[Document(page_content='Lorem ipsum dolor sit amet.', lookup_str='', metadata={'source': '/var/folders/y6/8_bzdg295ld6s1_97_12m4lr0000gn/T/tmp3srlf8n8/fake.docx'}, lookup_index=0)]
```

如果要换用其他加载器，可以提供一个自定义函数，例如：

> [!WARNING]
>
> `langchain-community` 包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。


```python
from langchain_community.document_loaders import PyPDFLoader


def load_pdf(file_path):
    return PyPDFLoader(file_path)


loader = GCSFileLoader(
    project_name="aist", bucket="testing-hwc", blob="fake.pdf", loader_func=load_pdf
)
```
