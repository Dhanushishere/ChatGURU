import requests

BASE_URL = "http://127.0.0.1:8000/api"

def create_chats():
    # Login
    response = requests.post(f"{BASE_URL}/auth/login/", json={"username": "newuser123", "password": "password"})
    if response.status_code != 200:
        print("Login failed:", response.text)
        return
    
    token = response.json()["token"]
    headers = {"Authorization": f"Token {token}"}

    # Create chats
    for i in range(20):
        res = requests.post(f"{BASE_URL}/chat/conversations/", json={"title": f"Scroll Test Chat {i}"}, headers=headers)
        if res.status_code == 201:
            print(f"Created chat {i}")
        else:
            print(f"Failed to create chat {i}:", res.text)

if __name__ == "__main__":
    create_chats()
