// Daily rates from the CurrencyFreaks Open Rates API. No signup, no API key.
let
    Source = Json.Document(Web.Contents("https://open-rates.currencyfreaks.com/rates?base=USD")),
    RateTable = Record.ToTable(Source[rates]),
    Renamed = Table.RenameColumns(RateTable, {{"Name", "Currency"}, {"Value", "Rate"}}),
    Typed = Table.TransformColumnTypes(Renamed, {{"Currency", type text}, {"Rate", type number}})
in
    Typed
