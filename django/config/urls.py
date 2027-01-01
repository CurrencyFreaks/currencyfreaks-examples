from django.urls import path

from rates import views

urlpatterns = [
    path("", views.converter),
    path("rates/", views.rates_json),
]
