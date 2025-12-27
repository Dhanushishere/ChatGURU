from django.urls import path
from .views import ConversationListCreate, MessageListCreate, ConversationDetail

urlpatterns = [
    path('conversations/', ConversationListCreate.as_view(), name='conversation-list-create'),
    path('conversations/<int:conversation_id>/', ConversationDetail.as_view(), name='conversation-detail'),
    path('conversations/<int:conversation_id>/messages/', MessageListCreate.as_view(), name='message-list-create'),
]
