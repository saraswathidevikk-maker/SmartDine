
from django.http import JsonResponse
from django.contrib.auth import authenticate

from rest_framework import status
from rest_framework.decorators import (
    api_view,
    authentication_classes,
    permission_classes
)
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from rest_framework.authentication import TokenAuthentication
from rest_framework.permissions import IsAuthenticated

from .serializers import (
    RegisterSerializer,
    OrderSerializer,
    RestaurantSerializer,
    FoodSerializer
)
from .models import Order, Restaurant, Food


def home(request):
    return JsonResponse({
        'message': 'Welcome to SmartDine!',
        'status': 'success'
    })


@api_view(['GET'])
def get_restaurants(request):
    restaurants = Restaurant.objects.all().order_by('id')
    serializer = RestaurantSerializer(restaurants, many=True)
    return Response(serializer.data)


@api_view(['GET'])
def get_foods(request):
    foods = Food.objects.filter(
        is_available=True
    ).select_related('restaurant').order_by('id')

    restaurant_id = request.query_params.get('restaurant')

    if restaurant_id:
        foods = foods.filter(restaurant_id=restaurant_id)

    serializer = FoodSerializer(foods, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def register(request):
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        user = serializer.save()
        token, created = Token.objects.get_or_create(user=user)

        return Response({
            'message': 'Registration successful!',
            'user': serializer.data,
            'token': token.key
        }, status=status.HTTP_201_CREATED)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['POST'])
def login(request):
    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(username=username, password=password)

    if user is not None:
        token, created = Token.objects.get_or_create(user=user)

        return Response({
            'message': 'Login successful!',
            'username': user.username,
            'token': token.key
        }, status=status.HTTP_200_OK)

    return Response({
        'message': 'Invalid username or password!'
    }, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def place_order(request):
    serializer = OrderSerializer(
        data=request.data,
        context={'request': request}
    )

    if serializer.is_valid():
        order = serializer.save()

        return Response({
            'message': 'Order placed successfully!',
            'order': OrderSerializer(order).data
        }, status=status.HTTP_201_CREATED)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['GET'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def get_orders(request):
    orders = Order.objects.filter(
        user=request.user
    ).order_by('-created_at')

    serializer = OrderSerializer(orders, many=True)

    return Response(serializer.data, status=status.HTTP_200_OK)
