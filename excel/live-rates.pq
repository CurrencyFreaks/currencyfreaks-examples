// Live rates from the CurrencyFreaks API. Replace YOUR_API_KEY with your key.
// The key is saved in the workbook, so remove it before you share the file.
let
    ApiKey = "YOUR_API_KEY",
    Source = Json.Document(Web.Contents(
        "https://api.currencyfreaks.com/v2.0/rates/latest?symbols=EUR,GBP,JPY,CAD,AUD,CHF,BTC,XAU",
        [Headers = [#"X-apikey" = ApiKey]]
    )),
    RateTable = Record.ToTable(Source[rates]),
    Renamed = Table.RenameColumns(RateTable, {{"Name", "Currency"}, {"Value", "Rate"}}),
    // Rates arrive as strings with a decimal point, so read them as en-US numbers.
    Typed = Table.TransformColumnTypes(Renamed, {{"Currency", type text}, {"Rate", type number}}, "en-US")
in
    Typed
