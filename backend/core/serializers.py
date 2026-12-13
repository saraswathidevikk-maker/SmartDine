
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.db import transaction
from rest_framework import serializers

from .models import Restaurant, Food, Order, OrderItem


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user


class RestaurantSerializer(serializers.ModelSerializer):
    class Meta:
        model = Restaurant
        fields = ['id', 'name', 'description', 'address', 'image']


class FoodSerializer(serializers.ModelSerializer):
    restaurant_name = serializers.CharField(
        source='restaurant.name',
        read_only=True
    )

    class Meta:
        model = Food
        fields = [
            'id',
            'restaurant',
            'restaurant_name',
            'name',
            'description',
            'price',
            'image',
            'is_available'
        ]


class OrderItemSerializer(serializers.ModelSerializer):
    food = serializers.PrimaryKeyRelatedField(
        queryset=Food.objects.filter(is_available=True),
        write_only=True
    )

    class Meta:
        model = OrderItem
        fields = ['id', 'food', 'food_name', 'price', 'quantity']
        read_only_fields = ['id', 'food_name', 'price']


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = ['id', 'items', 'total', 'status', 'created_at']
        read_only_fields = ['id', 'total', 'status', 'created_at']

    @transaction.atomic
    def create(self, validated_data):
        items_data = validated_data.pop('items')

        total = 0

        for item in items_data:
            food = item['food']
            quantity = item['quantity']
            total += food.price * quantity

        order = Order.objects.create(
            user=self.context['request'].user,
            total=total
        )

        for item in items_data:
            food = item['food']
            quantity = item['quantity']

            OrderItem.objects.create(
                order=order,
                food_name=food.name,
                price=food.price,
                quantity=quantity
            )

        return order
