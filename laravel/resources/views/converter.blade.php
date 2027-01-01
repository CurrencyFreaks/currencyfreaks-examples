<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Currency converter</title>
  </head>
  <body>
    <h1>Currency converter</h1>
    <form>
      <input name="amount" type="number" min="0" step="any" value="{{ $amount }}" aria-label="Amount">
      <select name="from" aria-label="From">
        @foreach ($currencies as $code)
          <option @selected($code === $from)>{{ $code }}</option>
        @endforeach
      </select>
      to
      <select name="to" aria-label="To">
        @foreach ($currencies as $code)
          <option @selected($code === $to)>{{ $code }}</option>
        @endforeach
      </select>
      <button>Convert</button>
    </form>
    <p><strong>{{ $amount }} {{ $from }} = {{ number_format($result, 2) }} {{ $to }}</strong></p>
    <small>Rates from {{ $date }}</small>
  </body>
</html>
