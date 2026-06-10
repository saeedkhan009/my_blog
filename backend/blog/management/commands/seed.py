from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from blog.models import Post, Category, Tag, Comment

User = get_user_model()

class Command(BaseCommand):
    help = 'Seed the database with sample data'

    def handle(self, *args, **kwargs):
        user1, _ = User.objects.get_or_create(username='alice', defaults={'email': 'alice@example.com', 'bio': 'Tech writer & developer'})
        user1.set_password('password123')
        user1.save()

        user2, _ = User.objects.get_or_create(username='bob', defaults={'email': 'bob@example.com', 'bio': 'Full-stack developer'})
        user2.set_password('password123')
        user2.save()

        tech, _ = Category.objects.get_or_create(name='Technology', slug='technology')
        programming, _ = Category.objects.get_or_create(name='Programming', slug='programming')
        lifestyle, _ = Category.objects.get_or_create(name='Lifestyle', slug='lifestyle')

        django_tag, _ = Tag.objects.get_or_create(name='Django', slug='django')
        react_tag, _ = Tag.objects.get_or_create(name='React', slug='react')
        python_tag, _ = Tag.objects.get_or_create(name='Python', slug='python')
        web_tag, _ = Tag.objects.get_or_create(name='Web Dev', slug='web-dev')

        posts_data = [
            {
                'author': user1, 'title': 'Getting Started with Django REST Framework',
                'slug': 'getting-started-django-rest-framework',
                'content': 'Django REST Framework (DRF) is a powerful toolkit for building Web APIs.\n\nDRF comes with a browsable API, authentication policies, and serialization that supports ORM and non-ORM data sources.\n\nTo install: pip install djangorestframework\n\nAdd it to INSTALLED_APPS and configure DEFAULT_AUTHENTICATION_CLASSES in settings.',
                'excerpt': 'A beginner guide to building REST APIs with Django REST Framework.',
                'category': programming, 'status': 'published', 'tags': [django_tag, python_tag]
            },
            {
                'author': user1, 'title': 'React + Vite: The Modern Frontend Setup',
                'slug': 'react-vite-modern-frontend',
                'content': 'Vite is a next-generation build tool that provides a faster and leaner development experience.\n\nWith React + Vite you get HMR, optimized builds, and a great developer experience out of the box.\n\nCreate a project: npm create vite@latest my-app -- --template react\n\nPair it with Tailwind CSS for a complete modern stack.',
                'excerpt': 'Set up a blazing fast React development environment with Vite.',
                'category': tech, 'status': 'published', 'tags': [react_tag, web_tag]
            },
            {
                'author': user2, 'title': 'Building Full-Stack Apps with Django + React',
                'slug': 'fullstack-django-react',
                'content': 'Combining Django on the backend with React on the frontend gives you the best of both worlds.\n\nKey steps:\n1. Set up Django with DRF for your API\n2. Configure JWT authentication\n3. Set up CORS headers\n4. Build your React frontend with Axios\n5. Store JWT tokens securely and refresh them',
                'excerpt': 'A complete guide to building full-stack web applications.',
                'category': programming, 'status': 'published', 'tags': [django_tag, react_tag]
            },
            {
                'author': user2, 'title': 'Tailwind CSS Tips and Tricks',
                'slug': 'tailwind-css-tips-tricks',
                'content': 'Tailwind CSS is a utility-first CSS framework.\n\nTips:\n- Use @apply to extract repeated patterns\n- Leverage JIT mode for faster builds\n- Use responsive prefixes for mobile-first design\n- Customize your theme in tailwind.config.js',
                'excerpt': 'Level up your Tailwind CSS skills with these practical tips.',
                'category': tech, 'status': 'published', 'tags': [web_tag]
            },
        ]

        for data in posts_data:
            tags = data.pop('tags')
            post, created = Post.objects.get_or_create(slug=data['slug'], defaults=data)
            if created:
                post.tags.set(tags)
                Comment.objects.create(post=post, author=user2, content='Great post! Very helpful.')

        self.stdout.write(self.style.SUCCESS('Database seeded! Users: alice@example.com / bob@example.com (password: password123)'))
