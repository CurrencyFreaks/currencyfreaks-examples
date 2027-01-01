# Java and Spring Boot

A currency converter web app with a cache, a REST API and a job that saves the rates every day. Needs Java 17 or later.

## Without an API key

`quickstart/QuickStart.java` is a single file that uses the Open Rates API:

```bash
cd quickstart
curl -O https://repo1.maven.org/maven2/com/google/code/gson/gson/2.15.0/gson-2.15.0.jar
java -cp gson-2.15.0.jar QuickStart.java
```

## With an API key

Set `CURRENCYFREAKS_API_KEY`, then start the app:

```bash
./mvnw spring-boot:run
```

On Windows, use `mvnw.cmd spring-boot:run`. Open `http://localhost:8080`, or call the API:

```bash
curl "http://localhost:8080/api/convert?amount=100&from=EUR&to=JPY"
```

Guide: [Currency converter API in Java](https://currencyfreaks.com/blog/Java-Currency-Converter-API)
