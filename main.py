
import openai

openai.api_key = "SUA_API_KEY_AQUI"  # substitua pela sua chave

def chat_with_gpt(prompt):
    response = openai.ChatCompletion.create(
        model="gpt-5",
        messages=[
            {"role": "system", "content": "Você é um assistente que responde apenas perguntas sobre hardware de PC."},
            {"role": "user", "content": prompt}
        ]
    )
    # Retorna apenas o texto da resposta
    return response["choices"][0]["message"]["content"]

# Exemplo de uso:
user_input = input("Pergunte algo sobre PC: ")
reply = chat_with_gpt(user_input)
print("ChatGPT:", reply)


    