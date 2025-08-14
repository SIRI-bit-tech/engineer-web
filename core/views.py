from django.shortcuts import render, get_object_or_404, redirect
from django.contrib import messages
from django.core.paginator import Paginator, EmptyPage, PageNotAnInteger
from .models import Service, Project, TeamMember, BlogPost, Testimonial
from .forms import ContactForm

def home(request):
    services = Service.objects.filter(is_active=True)[:6]
    featured_projects = Project.objects.filter(is_featured=True)[:3]
    testimonials = Testimonial.objects.filter(is_active=True)[:4]
    team_members = TeamMember.objects.filter(is_active=True)[:4]
    
    context = {
        'services': services,
        'featured_projects': featured_projects,
        'testimonials': testimonials,
        'team_members': team_members,
    }
    return render(request, 'core/home.html', context)

def about(request):
    team_members = TeamMember.objects.filter(is_active=True)
    testimonials = Testimonial.objects.filter(is_active=True)
    
    context = {
        'team_members': team_members,
        'testimonials': testimonials,
    }
    return render(request, 'core/about.html', context)

def services(request):
    services_list = Service.objects.filter(is_active=True)
    
    context = {
        'services': services_list,
    }
    return render(request, 'core/services.html', context)

def projects(request):
    category = request.GET.get('category', '')
    
    if category:
        projects_list = Project.objects.filter(category=category)
    else:
        projects_list = Project.objects.all()
    
    paginator = Paginator(projects_list, 9)  # Show 9 projects per page
    page = request.GET.get('page')
    
    try:
        projects_page = paginator.page(page)
    except PageNotAnInteger:
        # If page is not an integer, deliver first page
        projects_page = paginator.page(1)
    except EmptyPage:
        # If page is out of range, deliver last page of results
        projects_page = paginator.page(paginator.num_pages)
    
    context = {
        'projects': projects_page,
        'current_category': category,
        'categories': Project.CATEGORY_CHOICES,
    }
    return render(request, 'core/projects.html', context)

def project_detail(request, project_id):
    project = get_object_or_404(Project, id=project_id)
    related_projects = Project.objects.filter(category=project.category).exclude(id=project_id)[:3]
    
    context = {
        'project': project,
        'related_projects': related_projects,
    }
    return render(request, 'core/project_detail.html', context)

def blog(request):
    posts_list = BlogPost.objects.filter(is_published=True)
    
    paginator = Paginator(posts_list, 6)  # Show 6 posts per page
    page = request.GET.get('page')
    
    try:
        posts = paginator.page(page)
    except PageNotAnInteger:
        # If page is not an integer, deliver first page
        posts = paginator.page(1)
    except EmptyPage:
        # If page is out of range, deliver last page of results
        posts = paginator.page(paginator.num_pages)
    
    context = {
        'posts': posts,
    }
    return render(request, 'core/blog.html', context)

def blog_detail(request, post_id):
    post = get_object_or_404(BlogPost, id=post_id, is_published=True)
    recent_posts = BlogPost.objects.filter(is_published=True).exclude(id=post_id)[:3]
    
    context = {
        'post': post,
        'recent_posts': recent_posts,
    }
    return render(request, 'core/blog_detail.html', context)

def contact(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request, 'Thank you for your message! We will get back to you soon.')
            return redirect('core:contact')
    else:
        form = ContactForm()
    
    context = {
        'form': form,
    }
    return render(request, 'core/contact.html', context)
