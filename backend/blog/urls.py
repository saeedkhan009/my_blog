from django.urls import path
from . import views

urlpatterns = [
    path('posts/', views.PostListCreateView.as_view(), name='post-list-create'),
    path('posts/my/', views.MyPostsView.as_view(), name='my-posts'),
    path('posts/<slug:slug>/', views.PostDetailView.as_view(), name='post-detail'),
    path('posts/<slug:slug>/comments/', views.CommentListCreateView.as_view(), name='comment-list-create'),
    path('posts/<slug:slug>/like/', views.LikeToggleView.as_view(), name='like-toggle'),
    path('comments/<int:pk>/', views.CommentDeleteView.as_view(), name='comment-delete'),
    path('categories/', views.CategoryListView.as_view(), name='category-list'),
    path('tags/', views.TagListView.as_view(), name='tag-list'),
]
