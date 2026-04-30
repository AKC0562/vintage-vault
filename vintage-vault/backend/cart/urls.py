from django.urls import path
from .views import CartViewSet

urlpatterns = [
    path('cart/', CartViewSet.as_view({'get': 'get_cart'}), name='get-cart'),
    path('cart/add/', CartViewSet.as_view({'post': 'add_to_cart'}), name='add-to-cart'),
    path('cart/update/', CartViewSet.as_view({'put': 'update_cart_item'}), name='update-cart'),
    path('cart/remove/', CartViewSet.as_view({'delete': 'remove_from_cart'}), name='remove-from-cart'),
    path('cart/clear/', CartViewSet.as_view({'delete': 'clear_cart'}), name='clear-cart'),
]
