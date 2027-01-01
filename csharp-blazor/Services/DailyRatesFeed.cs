namespace RateDashboard.Services;

public class DailyRatesFeed(IHttpClientFactory clients, ILogger<DailyRatesFeed> logger) : RatesFeed(logger)
{
    // Oldest day first, today last.
    public IReadOnlyList<RatesResponse> Days { get; private set; } = [];

    protected override TimeSpan Interval => TimeSpan.FromHours(1);

    protected override async Task<bool> RefreshAsync(CancellationToken token)
    {
        var http = clients.CreateClient("open-rates");
        var latest = (await http.GetFromJsonAsync<RatesResponse>("rates?base=USD", token))!;
        if (Days.Count > 0 && Days[^1].Date == latest.Date)
        {
            return false;
        }

        var today = DateOnly.Parse(latest.Date);
        var days = new List<RatesResponse>();
        for (var daysAgo = 7; daysAgo > 0; daysAgo--)
        {
            var date = today.AddDays(-daysAgo).ToString("yyyy-MM-dd");
            days.Add((await http.GetFromJsonAsync<RatesResponse>($"rates?base=USD&date={date}", token))!);
        }
        days.Add(latest);

        Days = days;
        return true;
    }
}
