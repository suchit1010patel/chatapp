from django.http import HttpResponse
from .models import Message
# Create your views here.

def chat_view(request):
    return HttpResponse('Chat app is working')
