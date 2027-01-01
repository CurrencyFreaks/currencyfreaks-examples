namespace RateDashboard.Services;

public abstract class RatesFeed(ILogger logger) : BackgroundService
{
    public event Action? Updated;

    protected abstract TimeSpan Interval { get; }

    // Loads new rates. Returns true if they changed.
    protected abstract Task<bool> RefreshAsync(CancellationToken token);

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            var wait = Interval;
            try
            {
                if (await RefreshAsync(stoppingToken))
                {
                    Updated?.Invoke();
                }
            }
            catch (Exception e) when (!stoppingToken.IsCancellationRequested)
            {
                logger.LogError(e, "Could not refresh the exchange rates");
                wait = TimeSpan.FromMinutes(1);
            }
            await Task.Delay(wait, stoppingToken);
        }
    }
}
