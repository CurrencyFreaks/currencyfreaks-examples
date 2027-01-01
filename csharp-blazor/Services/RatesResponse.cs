namespace RateDashboard.Services;

public record RatesResponse(string Date, string Base, Dictionary<string, decimal> Rates)
{
    public bool Has(string code) => code == Base || Rates.ContainsKey(code);

    public decimal Rate(string from, string to) => PerBase(to) / PerBase(from);

    private decimal PerBase(string code) => code == Base ? 1m : Rates[code];
}
