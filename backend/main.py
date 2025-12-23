from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import AutoModelForSeq2SeqLM, AutoTokenizer, pipeline

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# BlenderBot small model
tokenizer = AutoTokenizer.from_pretrained("facebook/blenderbot-400M-distill")
model = AutoModelForSeq2SeqLM.from_pretrained("facebook/blenderbot-400M-distill")
generator = pipeline("text2text-generation", model=model, tokenizer=tokenizer)

class ChatRequest(BaseModel):
    message: str

chat_history = []

@app.post("/chat")
def chat(req: ChatRequest):
    chat_history.append(f"User: {req.message}")

    history_slice = chat_history[-4:]
    prompt = "\n".join(history_slice) + "\nAI:"

    output = generator(prompt, max_new_tokens=100)
    reply = output[0]["generated_text"].strip()

    chat_history.append(f"AI: {reply}")

    return {"reply": reply}

@app.post("/reset")
def reset_chat():
    global chat_history
    chat_history = []
    return {"status": "chat reset"}
