import requests

BASE_URL = "http://127.0.0.1:8000/api"

def create_messages():
    # Login
    response = requests.post(f"{BASE_URL}/auth/login/", json={"username": "newuser123", "password": "password"})
    if response.status_code != 200:
        print("Login failed:", response.text)
        return
    
    token = response.json()["token"]
    headers = {"Authorization": f"Token {token}"}

    # Get first conversation
    res = requests.get(f"{BASE_URL}/chat/conversations/", headers=headers)
    if res.status_code != 200 or not res.json():
        print("No conversations found. Create one first.")
        return
    
    conversation_id = res.json()[0]["id"]

    # Create messages
    for i in range(20):
        res = requests.post(f"{BASE_URL}/chat/conversations/{conversation_id}/messages/", json={"content": f"Scroll Test Message {i}"}, headers=headers)
        if res.status_code == 201:
            print(f"Created message {i}")
        else:
            print(f"Failed to create message {i}:", res.text)

if __name__ == "__main__":
    create_messages()
