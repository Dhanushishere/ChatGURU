import random

def generate_response(user_message):
    message = user_message.lower()
    
    if "hello" in message or "hi" in message:
        return "Hello! How can I help you today?"
    elif "how are you" in message:
        return "I'm just a bot, but I'm functioning perfectly! How about you?"
    elif "name" in message:
        return "I am a custom-built chat assistant."
    elif "weather" in message:
        return "I can't check the weather, but I hope it's sunny where you are!"
    elif "help" in message:
        return "I can chat with you, answer simple questions, and keep you company."
    else:
        responses = [
            "That's interesting! Tell me more.",
            "I see. Go on.",
            "Could you elaborate on that?",
            "I'm listening.",
            "I'm not sure I understand, but I'm learning every day."
        ]
        return random.choice(responses)
