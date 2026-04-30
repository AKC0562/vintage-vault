from django.db import models

class Category(models.Model):
    CATEGORY_CHOICES = [
        ('saree', 'Saree'),
        ('kurta', 'Kurta'),
        ('lehenga', 'Lehenga'),
        ('sherwani', 'Sherwani'),
        ('dupatta', 'Dupatta'),
        ('jacket', 'Jacket'),
        ('gown', 'Gown'),
        ('dhoti', 'Dhoti'),
    ]
    
    name = models.CharField(max_length=100, choices=CATEGORY_CHOICES, unique=True)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name_plural = 'Categories'
        ordering = ['name']

    def __str__(self):
        return self.get_name_display()

class Product(models.Model):
    CONDITION_CHOICES = [
        ('vintage', 'Vintage'),
        ('traditional', 'Traditional'),
        ('neo-vintage', 'Neo-Vintage'),
    ]

    SIZE_CHOICES = [
        ('xs', 'XS'),
        ('s', 'S'),
        ('m', 'M'),
        ('l', 'L'),
        ('xl', 'XL'),
        ('xxl', 'XXL'),
    ]

    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name='products')
    brand = models.CharField(max_length=100)
    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    discount_percentage = models.IntegerField(default=0)
    image = models.ImageField(upload_to='products/')
    images = models.JSONField(default=list, blank=True)  # Multiple images
    stock = models.IntegerField(default=0)
    rating = models.FloatField(default=0)
    rating_count = models.IntegerField(default=0)
    condition = models.CharField(max_length=20, choices=CONDITION_CHOICES, default='vintage')
    fabric = models.CharField(max_length=100, blank=True)
    care_instructions = models.TextField(blank=True)
    size = models.CharField(max_length=10, choices=SIZE_CHOICES, default='m')
    color = models.CharField(max_length=50, blank=True)
    occasion = models.CharField(max_length=100, blank=True)
    gender = models.CharField(max_length=20, choices=[('men', 'Men'), ('women', 'Women'), ('unisex', 'Unisex')], default='women')
    in_wishlist_count = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['category', '-created_at']),
            models.Index(fields=['-rating']),
            models.Index(fields=['price']),
        ]

    def __str__(self):
        return self.name

    @property
    def discounted_price(self):
        return self.price * (1 - self.discount_percentage / 100)

class Review(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='reviews')
    user = models.ForeignKey('users.User', on_delete=models.CASCADE)
    rating = models.IntegerField(choices=[(i, i) for i in range(1, 6)])
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('product', 'user')
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.product.name} - {self.rating} stars"

class Wishlist(models.Model):
    user = models.OneToOneField('users.User', on_delete=models.CASCADE, related_name='wishlist')
    products = models.ManyToManyField(Product, related_name='wishlists')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username}'s Wishlist"
