from django.contrib import admin

# Register your models here.
class MessageAdmin(admin.ModelAdmin):
    list_display = ('sender', 'content', 'timestamp', 'room')
    search_fields = ('sender__username', 'content', 'room__name')

class RoomAdmin(admin.ModelAdmin):
    list_display = ('name',)
    search_fields = ('name',)

from .models import Message, Room
admin.site.register(Message, MessageAdmin)
admin.site.register(Room, RoomAdmin)
