
from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),

    # Authentication APIs
    path('register/', views.register, name='register'),
    path('login/', views.login, name='login'),

    # Restaurant and Food APIs
    path('restaurants/', views.get_restaurants, name='get_restaurants'),
    path('foods/', views.get_foods, name='get_foods'),

    # Order APIs
    path('orders/', views.get_orders, name='get_orders'),
    path('orders/place/', views.place_order, name='place_order'),
]
