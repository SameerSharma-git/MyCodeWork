# from chunking import chunks
from embeddings import embedding_manager, vector_store, VectorStore, EmbeddingManager
from typing import List, Dict, Any
import os
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage, SystemMessage
from dotenv import load_dotenv
load_dotenv()

# texts = [doc.page_content for doc in chunks]

# # Generate The Embeddings
# embeddings = embedding_manager.generate_embedding(texts=texts)

# # Store in vector store
# vector_store.add_documents(chunks, embeddings) 

# class RAGRetriever:
#     """Handles query-based retrieval from the vector store"""

#     def __init__(self, vector_store: VectorStore, embedding_manager: EmbeddingManager):
#         "Initialize the retriever"
#         self.vector_store = vector_store
#         self.embedding_manager = embedding_manager
        
#     def retrieve(self, query: str, top_k: int = 5, score_threshold: float = 0.0) -> List[Dict[str, Any]]:
#         """
#         Retrieve relevant documents for a query
        
#         Args:
#             query: query string
#             top_k: Number of documents to show
#             score_threshold: Minimum simlarity between query and documents shown
#         """
#         print(f"Retriving documents for query: {query}")
#         print(f"Top K: {top_k}, Score threshold: {score_threshold}")

#         # Generate query embedding
#         query_embedding = self.embedding_manager.generate_embedding([query])[0]

#         # Search in vector store
#         try:
#             results = self.vector_store.collection.query(
#                query_embeddings=[query_embedding.tolist()],
#                n_results=top_k
#             )
            
#             # Process results
#             retrieved_docs = []

#             if results["documents"] and results["documents"][0]:
#                 documents = results["documents"][0]
#                 metadatas = results["metadatas"][0]
#                 distances = results["distances"][0]
#                 ids = results['ids'][0]
                
#                 for i, (doc_id, document, metadata, distance) in enumerate(zip(ids, documents, metadatas, distances)):
#                     # Convert distance to similarity score (ChromaDB uses cosine distance)
#                     similarity_score = 1 - distance
                    
#                     if similarity_score >= score_threshold:
#                         retrieved_docs.append({
#                             "id": doc_id,
#                             "content": document,
#                             "metadata": metadata,
#                             "similarity_score": similarity_score,
#                             "distance": distance,
#                             "rank": i + 1
#                         })
                
#                 print(f"Retrieved {len(retrieved_docs)} documents (after filtering)")
#             else:
#                 print("No documents found!")
                
#             return retrieved_docs
                
#         except Exception as e:
#             print(f"Error during retrieval: {e}")
#             return []
        
# rag_retriever = RAGRetriever(vector_store, embedding_manager)

query = """Looking to enhance your development experience or need a sample PDF for testing purposes? Our
1 MB sample PDF file offers an easy solution for various uses, such as:
Testing file upload functionality on your website or platform"""

Google_API_Key = os.environ.get("GOOGLE_API_KEY")

llm = ChatGoogleGenerativeAI(model="chat-bison-001", temperature=0.7)
response = llm.generate([HumanMessage(content="What is a fun fact about space ?")])
print("Result:", response.generations[0][0].text)