from decimal import Decimal, InvalidOperation

import requests
from django.http import JsonResponse
from django.shortcuts import render

from .services import CURRENCIES, convert, get_rates


def converter(request):
    amount = request.GET.get("amount", "100")
    source = request.GET.get("from", "USD")
    target = request.GET.get("to", "EUR")
    context = {"amount": amount, "source": source, "target": target, "currencies": CURRENCIES}
    try:
        value = Decimal(amount)
        if not 0 <= value <= 10**12:
            raise ValueError
        data = get_rates()
        context["result"] = convert(value, source, target, data["rates"])
        context["date"] = data["date"]
    except (InvalidOperation, ValueError):
        context["error"] = "Enter an amount between 0 and 1 trillion."
    except KeyError:
        context["error"] = "Choose a currency from the list."
    except requests.RequestException:
        context["error"] = "Exchange rates are unavailable right now."
    return render(request, "converter.html", context)


def rates_json(request):
    try:
        return JsonResponse(get_rates())
    except requests.RequestException:
        return JsonResponse({"message": "Exchange rates are unavailable"}, status=503)
