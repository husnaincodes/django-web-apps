from django.shortcuts import render, redirect
from django.contrib import messages
from datetime import datetime
from Home.models import Contact


def index(request):
    return render(request, "project1.html")


def about(request):
    return render(request, "about.html")


def project(request):
    return render(request, "projects.html")


def contact(request):
    if request.method == "POST":
        name = request.POST.get("name")
        email = request.POST.get("email")
        message = request.POST.get("message")
        contact = Contact(name=name, email=email, message=message, date=datetime.today())
        contact.save()
        messages.success(request, "Your reservation request has been sent. We will contact you shortly.")
        return redirect("Contact")
    return render(request, "contact.html")