from django.urls import path
from .views import create_payment, verify_payment, refund_payment

urlpatterns = [
    path('payments/create/', create_payment, name='create_payment'),
    path('payments/verify/', verify_payment, name='verify_payment'),
    path('payments/refund/', refund_payment, name='refund_payment'),
]
