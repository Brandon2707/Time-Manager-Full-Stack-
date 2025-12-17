from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import *

router = DefaultRouter()
router.register("exercises", ExerciseViewSet)
router.register("study-sessions", StudySessionViewSet)
router.register("home-tasks", HomeTaskViewSet)
router.register("events", EventViewSet)
router.register("chats", ChatViewSet)
router.register("messages", MessageViewSet)

urlpatterns = [
    path("", include(router.urls)),
]
