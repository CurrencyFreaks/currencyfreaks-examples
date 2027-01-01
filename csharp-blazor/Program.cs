using RateDashboard.Components;
using RateDashboard.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();

builder.Services.AddHttpClient("open-rates", http =>
{
    http.BaseAddress = new Uri("https://open-rates.currencyfreaks.com/");
    http.Timeout = TimeSpan.FromSeconds(10);
});
builder.Services.AddSingleton<DailyRatesFeed>();
builder.Services.AddHostedService(services => services.GetRequiredService<DailyRatesFeed>());

builder.Services.AddHttpClient("live-rates", http =>
{
    http.BaseAddress = new Uri("https://api.currencyfreaks.com/v2.0/");
    http.DefaultRequestHeaders.Add("X-apikey", builder.Configuration["CurrencyFreaks:ApiKey"]);
    http.Timeout = TimeSpan.FromSeconds(10);
});
builder.Services.AddSingleton<LiveRatesFeed>();
builder.Services.AddHostedService(services => services.GetRequiredService<LiveRatesFeed>());

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error", createScopeForErrors: true);
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}
app.UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true);
app.UseHttpsRedirection();

app.UseAntiforgery();

app.MapStaticAssets();
app.MapRazorComponents<App>()
    .AddInteractiveServerRenderMode();

app.Run();
