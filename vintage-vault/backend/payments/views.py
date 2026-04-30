from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
import razorpay
from django.conf import settings
from orders.models import Order

# Initialize Razorpay client
client = razorpay.Client(auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET))

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_payment(request):
    """Create a Razorpay payment order"""
    order_id = request.data.get('order_id')

    try:
        order = Order.objects.get(id=order_id, user=request.user)
    except Order.DoesNotExist:
        return Response({'error': 'Order not found'}, status=status.HTTP_404_NOT_FOUND)

    if order.payment_status == 'completed':
        return Response({'error': 'Payment already completed'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        # Create Razorpay order
        razorpay_order = client.order.create({
            'amount': int(order.total_amount * 100),  # Amount in paise
            'currency': 'INR',
            'receipt': order.order_number,
            'notes': {
                'order_id': order.id,
                'user_id': request.user.id
            }
        })

        order.razorpay_order_id = razorpay_order['id']
        order.save()

        return Response({
            'success': True,
            'razorpay_order_id': razorpay_order['id'],
            'razorpay_key_id': settings.RAZORPAY_KEY_ID,
            'total_amount': int(order.total_amount * 100),
            'customer_name': request.user.get_full_name() or request.user.username,
            'customer_email': request.user.email,
            'customer_phone': order.phone_number
        }, status=status.HTTP_201_CREATED)

    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def verify_payment(request):
    """Verify Razorpay payment"""
    razorpay_payment_id = request.data.get('razorpay_payment_id')
    razorpay_order_id = request.data.get('razorpay_order_id')
    razorpay_signature = request.data.get('razorpay_signature')
    order_id = request.data.get('order_id')

    try:
        order = Order.objects.get(id=order_id, user=request.user)
    except Order.DoesNotExist:
        return Response({'error': 'Order not found'}, status=status.HTTP_404_NOT_FOUND)

    # Verify signature
    params_dict = {
        'razorpay_order_id': razorpay_order_id,
        'razorpay_payment_id': razorpay_payment_id,
        'razorpay_signature': razorpay_signature
    }

    try:
        client.utility.verify_payment_signature(params_dict)
        
        # Payment verified successfully
        order.razorpay_payment_id = razorpay_payment_id
        order.payment_status = 'completed'
        order.status = 'confirmed'
        order.save()

        return Response({
            'success': True,
            'message': 'Payment verified successfully',
            'order_id': order.id,
            'order_number': order.order_number
        }, status=status.HTTP_200_OK)

    except Exception as e:
        order.payment_status = 'failed'
        order.save()
        return Response({'error': 'Payment verification failed'}, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def refund_payment(request):
    """Refund a payment"""
    order_id = request.data.get('order_id')

    try:
        order = Order.objects.get(id=order_id, user=request.user)
    except Order.DoesNotExist:
        return Response({'error': 'Order not found'}, status=status.HTTP_404_NOT_FOUND)

    if not order.razorpay_payment_id:
        return Response({'error': 'No payment found for this order'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        refund = client.payment.refund(order.razorpay_payment_id, {
            'amount': int(order.total_amount * 100)
        })

        order.payment_status = 'refunded'
        order.status = 'returned'
        order.save()

        return Response({
            'success': True,
            'message': 'Refund initiated',
            'refund_id': refund['id']
        }, status=status.HTTP_200_OK)

    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
