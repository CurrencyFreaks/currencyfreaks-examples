# Excel

Two Power Query scripts that load exchange rates into a table.

1. Go to **Data > Get Data > From Other Sources > Blank Query**.
2. Open **Advanced Editor**, replace everything with one of the files below, and select **Done**.
3. If Excel asks how to connect, choose **Anonymous**.
4. Name the query `Rates`, then select **Close & Load**.

| File | Rates | API key |
| --- | --- | --- |
| [open-rates.pq](./open-rates.pq) | Daily, 170 currencies | No |
| [live-rates.pq](./live-rates.pq) | Real-time, 1000+ currencies | Yes, replace `YOUR_API_KEY` |

To convert the USD amount in A2 to euros:

```
=A2*INDEX(Rates[Rate], MATCH("EUR", Rates[Currency], 0))
```

Select **Data > Refresh All** to update the rates.

Guide: [Exchange rates in Excel](https://currencyfreaks.com/blog/Calculate-Exchange-Rate-In-Excel)
