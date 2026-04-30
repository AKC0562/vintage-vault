from django.core.management.base import BaseCommand
from products.models import Category, Product
import random

class Command(BaseCommand):
    help = 'Load sample vintage Indian wear product data'

    def handle(self, *args, **options):
        # Create categories
        categories_data = [
            {'name': 'saree', 'description': 'Traditional and vintage sarees'},
            {'name': 'kurta', 'description': 'Ethnic kurtas and tunics'},
            {'name': 'lehenga', 'description': 'Festive lehengas'},
            {'name': 'sherwani', 'description': 'Elegant sherwanis'},
        ]

        categories = {}
        for cat_data in categories_data:
            cat, created = Category.objects.get_or_create(
                name=cat_data['name'],
                defaults={'description': cat_data['description']}
            )
            categories[cat_data['name']] = cat
            if created:
                self.stdout.write(self.style.SUCCESS(f'Created category: {cat.get_name_display()}'))

        # Sample products data
        products_data = [
            # Sarees
            {
                'category': 'saree',
                'brand': 'Heritage Weavers',
                'name': 'Magnificent Kanjivaram Silk Saree',
                'price': 4500,
                'discount': 15,
                'description': 'Exquisite antique Kanjivaram saree with gold thread embroidery and traditional motifs.',
                'fabric': 'Pure Silk',
                'color': 'Deep Crimson',
                'gender': 'women',
                'occasion': 'Wedding',
                'condition': 'vintage'
            },
            {
                'category': 'saree',
                'brand': 'Timeless Textiles',
                'name': 'Vintage Cotton Saree',
                'price': 2000,
                'discount': 10,
                'description': 'Handwoven cotton saree with traditional patterns from South India.',
                'fabric': 'Cotton',
                'color': 'Cream',
                'gender': 'women',
                'occasion': 'Casual',
                'condition': 'vintage'
            },
            {
                'category': 'saree',
                'brand': 'Royal Collections',
                'name': 'Ornate Banarasi Saree',
                'price': 5500,
                'discount': 20,
                'description': 'Magnificent Banarasi silk saree with intricate zari work and traditional brocade.',
                'fabric': 'Banarasi Silk',
                'color': 'Wine Red',
                'gender': 'women',
                'occasion': 'Wedding',
                'condition': 'vintage'
            },
            # Kurtas
            {
                'category': 'kurta',
                'brand': 'Ethnic Ensemble',
                'name': 'Traditional Printed Kurta',
                'price': 1500,
                'discount': 15,
                'description': 'Comfortable cotton kurta with traditional block prints.',
                'fabric': 'Cotton',
                'color': 'Indigo',
                'gender': 'women',
                'occasion': 'Casual',
                'condition': 'traditional',
                'size': 'm'
            },
            {
                'category': 'kurta',
                'brand': 'Classic Indian Wear',
                'name': 'Embroidered Viscose Kurta',
                'price': 2500,
                'discount': 10,
                'description': 'Sophisticated viscose kurta with hand embroidery details.',
                'fabric': 'Viscose',
                'color': 'Pistachio Green',
                'gender': 'women',
                'occasion': 'Festive',
                'condition': 'traditional',
                'size': 'm'
            },
            {
                'category': 'kurta',
                'brand': 'Heritage Threads',
                'name': 'Vintage Linen Kurta',
                'price': 1800,
                'discount': 12,
                'description': 'Lightweight vintage linen kurta perfect for summers.',
                'fabric': 'Linen',
                'color': 'Off-White',
                'gender': 'men',
                'occasion': 'Casual',
                'condition': 'vintage',
                'size': 'm'
            },
            # Lehengas
            {
                'category': 'lehenga',
                'brand': 'Festive Fashion',
                'name': 'Royal Embroidered Lehenga',
                'price': 6000,
                'discount': 25,
                'description': 'Stunning lehenga with intricate embroidery and matching dupatta.',
                'fabric': 'Silk and Cotton Blend',
                'color': 'Peacock Blue',
                'gender': 'women',
                'occasion': 'Wedding',
                'condition': 'traditional'
            },
            {
                'category': 'lehenga',
                'brand': 'Vintage Elegance',
                'name': 'Antique Printed Lehenga',
                'price': 4000,
                'discount': 18,
                'description': 'Beautifully crafted vintage lehenga with traditional prints.',
                'fabric': 'Cotton',
                'color': 'Terracotta',
                'gender': 'women',
                'occasion': 'Festive',
                'condition': 'vintage'
            },
            # Sherwanis
            {
                'category': 'sherwani',
                'brand': 'Regal Heritage',
                'name': 'Premium Sherwani',
                'price': 8000,
                'discount': 20,
                'description': 'Elegant sherwani with detailed embroidery, perfect for weddings.',
                'fabric': 'Silk',
                'color': 'Golden Cream',
                'gender': 'men',
                'occasion': 'Wedding',
                'condition': 'traditional',
                'size': 'm'
            },
            {
                'category': 'sherwani',
                'brand': 'Timeless Tradition',
                'name': 'Vintage Wool Sherwani',
                'price': 5500,
                'discount': 15,
                'description': 'Classic vintage wool sherwani with traditional patterns.',
                'fabric': 'Wool',
                'color': 'Charcoal Gray',
                'gender': 'men',
                'occasion': 'Formal',
                'condition': 'vintage',
                'size': 'm'
            },
        ]

        created_count = 0
        for product_data in products_data:
            category = categories[product_data['category']]
            product_data.pop('category')

            product, created = Product.objects.get_or_create(
                name=product_data['name'],
                brand=product_data['brand'],
                defaults={
                    'category': category,
                    'stock': random.randint(5, 50),
                    'rating': round(random.uniform(3.5, 5.0), 1),
                    'rating_count': random.randint(10, 500),
                    'images': [],
                    **product_data
                }
            )
            if created:
                created_count += 1

        self.stdout.write(
            self.style.SUCCESS(f'Successfully loaded {created_count} new products')
        )
