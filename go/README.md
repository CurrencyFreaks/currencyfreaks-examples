# Go

Uses only the standard library. Needs Go 1.22 or later.

```bash
go run ./open-rates
```

`open-rates` needs no API key. For real-time rates, set `CURRENCYFREAKS_API_KEY` and run:

```bash
go run ./live-rates
```

Guide: [Golang currency API integration](https://currencyfreaks.com/blog/Mastering-Golang-Currency)
