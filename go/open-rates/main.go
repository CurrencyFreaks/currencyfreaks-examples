// Convert an amount with the CurrencyFreaks Open Rates API. No signup, no API key.
package main

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"time"
)

func main() {
	client := http.Client{Timeout: 10 * time.Second}
	res, err := client.Get("https://open-rates.currencyfreaks.com/rates?base=USD")
	if err != nil {
		log.Fatal(err)
	}
	defer res.Body.Close()
	if res.StatusCode != http.StatusOK {
		log.Fatal(res.Status)
	}

	var data struct {
		Date  string             `json:"date"`
		Rates map[string]float64 `json:"rates"`
	}
	if err := json.NewDecoder(res.Body).Decode(&data); err != nil {
		log.Fatal(err)
	}
	fmt.Printf("%s: 100 USD = %.2f EUR\n", data.Date, 100*data.Rates["EUR"])
}
