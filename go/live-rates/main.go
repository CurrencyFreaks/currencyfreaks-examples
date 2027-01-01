// Convert amounts with the CurrencyFreaks API. Needs the CURRENCYFREAKS_API_KEY variable.
package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strconv"
	"time"
)

type latestRates struct {
	Date    string            `json:"date"`
	Rates   map[string]string `json:"rates"` // strings, so no digit gets lost
	Message string            `json:"message"`
}

func main() {
	apiKey := os.Getenv("CURRENCYFREAKS_API_KEY")
	if apiKey == "" {
		log.Fatal("Set CURRENCYFREAKS_API_KEY first. Sign up at https://currencyfreaks.com/signup")
	}

	req, err := http.NewRequest("GET", "https://api.currencyfreaks.com/v2.0/rates/latest?symbols=EUR,GBP,JPY,BTC", nil)
	if err != nil {
		log.Fatal(err)
	}
	req.Header.Set("X-apikey", apiKey)

	client := http.Client{Timeout: 10 * time.Second}
	res, err := client.Do(req)
	if err != nil {
		log.Fatal(err)
	}
	defer res.Body.Close()

	var data latestRates
	if err := json.NewDecoder(res.Body).Decode(&data); err != nil {
		log.Fatal(err)
	}
	if res.StatusCode >= 400 {
		log.Fatalf("%d: %s", res.StatusCode, data.Message)
	}

	rate := func(code string) float64 {
		value, err := strconv.ParseFloat(data.Rates[code], 64)
		if err != nil {
			log.Fatalf("no rate for %s", code)
		}
		return value
	}

	fmt.Println("Rates from", data.Date)
	fmt.Printf("100 USD = %.2f EUR\n", 100*rate("EUR"))
	fmt.Printf("100 USD = %.8f BTC\n", 100*rate("BTC"))

	// Every rate is quoted against USD, so divide two of them for any other pair.
	fmt.Printf("100 EUR = %.2f GBP\n", 100*rate("GBP")/rate("EUR"))
}
