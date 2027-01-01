namespace RateDashboard.Services;

public class LiveRatesFeed(IHttpClientFactory clients, IConfiguration config, ILogger<LiveRatesFeed> logger) : RatesFeed(logger)
{
    public RatesResponse? Latest { get; private set; }
    public RatesResponse? Previous { get; private set; }

    protected override TimeSpan Interval { get; } =
        TimeSpan.FromMinutes(config.GetValue("Dashboard:LiveRefreshMinutes", 60.0));

    protected override async Task<bool> RefreshAsync(CancellationToken token)
    {
        var http = clients.CreateClient("live-rates");
        var symbols = config["Dashboard:Currencies"];
        var next = (await http.GetFromJsonAsync<RatesResponse>($"rates/latest?symbols={symbols}", token))!;

        if (Latest is not null && next.Rates.All(r => Latest.Rates.GetValueOrDefault(r.Key) == r.Value))
        {
            return false;
        }

        (Previous, Latest) = (Latest, next);
        return true;
    }
}
