from langchain_core.documents import Document
from langchain_community.document_loaders import TextLoader, DirectoryLoader, PyMuPDFLoader

loader = TextLoader("./requirements.txt")
document = loader.load()

textLoader = DirectoryLoader(
    "./data/",
    glob="**/*.txt",
    loader_cls=TextLoader,
    loader_kwargs={"encoding": "utf-8"},
    show_progress=False,
)

pdfLoader = DirectoryLoader(
    "./data/",
    glob="**/*.pdf",
    loader_cls=PyMuPDFLoader,
    show_progress=False,
)

# print(textLoader.load())
print(f"{pdfLoader.load()}\n")