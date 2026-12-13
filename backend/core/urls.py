
from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('register/', views.register, name='register'),
    path('login/', views.login, name='login'),

    # Order APIs
    path('orders/', views.get_orders, name='get_orders'),
    path('orders/place/', views.place_order, name='place_order'),
]
