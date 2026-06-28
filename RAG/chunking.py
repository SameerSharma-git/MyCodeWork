from langchain_community.document_loaders import PyMuPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from pathlib import Path

def process_all_pdfs(pdf_directory):
    all_documents = []
    pdf_dir = Path(pdf_directory)

    pdf_files = list(pdf_dir.glob("*.pdf"))

    print(f"There are {len(pdf_files)} pdfs to process")

    for pdf_file in pdf_files:
        print(f"\nPocessing {pdf_file.name}")
        try:
            loader = PyMuPDFLoader(str(pdf_file))
            documents = loader.load()

            for doc in documents:
                doc.metadata['source_file'] = pdf_file.name
                doc.metadata['file_type'] = 'pdf'

            all_documents.extend(documents)
            print(f"Loaded {len(documents)} pages")

        except Exception as e:
            print(e)
        
    print(f"\nTotal documents loaded: {len(all_documents)}")
    return all_documents

def split_documents(documents, chunk_size=1000, chunk_overlap=200):
    textsplitter = RecursiveCharacterTextSplitter(
        chunk_size=chunk_size,
        chunk_overlap=chunk_overlap,
        length_function=len,
        separators=["\n\n", "\n", " ", ""]
    )
    split_docs = textsplitter.split_documents(documents)
    print(f"Split {len(documents)} documents into {len(split_docs)} chunks")
        
    return split_docs
            
all_pdf_documents = process_all_pdfs("./data/pdfs")

chunks = split_documents(all_pdf_documents)