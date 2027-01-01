# C# and Blazor

A live exchange rate dashboard with trend lines and a converter. Needs the .NET 10 SDK.

```bash
dotnet run
```

Open the address it prints. Without an API key, the dashboard uses daily rates from the Open Rates API. The log repeats an error about the live feed until you add a key.

## Live rates

```bash
dotnet user-secrets init
dotnet user-secrets set "CurrencyFreaks:ApiKey" "your_api_key"
```

Restart the app. `LiveRefreshMinutes` in `appsettings.json` sets how often it asks for new rates. Use 60 on Starter, 10 on Growth and 1 on Professional.

Guide: [Currency converter API in C#](https://currencyfreaks.com/blog/CSharp-Currency-Converter-API)
