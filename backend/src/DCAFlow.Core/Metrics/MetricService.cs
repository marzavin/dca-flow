using DCAFlow.Core.Common;
using DCAFlow.Core.ExchangeRates;
using DCAFlow.Core.Helpers;
using DCAFlow.Core.Metrics.Models;
using DCAFlow.Core.Transactions.Enums;
using DCAFlow.Data.Filters;
using DCAFlow.Data.Repositories;
using SideEffect.Extensions;

namespace DCAFlow.Core.Metrics;

public sealed class MetricService
{
    private readonly TransactionRepository _transactionRepository;

    private readonly ExchangeRateStorage _exchangeRateStorage;

    public MetricService(TransactionRepository transactionRepository, ExchangeRateStorage exchangeRateStorage)
    {
        _transactionRepository = transactionRepository ?? throw new ArgumentNullException(nameof(transactionRepository));
        _exchangeRateStorage = exchangeRateStorage ?? throw new ArgumentNullException(nameof(exchangeRateStorage));
    }

    public async Task<List<MetricsStateModel>> GetTimelineAsync(string tag, CancellationToken cancellationToken = default)
    {
        var filter = new TransactionFilter { TagEq = TagHelper.NormalizeTag(tag) };
        var transactions = await _transactionRepository.SearchAsync(filter, cancellationToken);
        if (transactions.IsEmpty())
        {
            return [];
        }

        var tickers = transactions.Select(x => x.Ticker).Distinct().ToList();
        var amountByTickers = tickers.ToDictionary(x => x, x => 0D);
        var minTransactionTimestamp = transactions.Min(x => x.Timestamp).ToUniversalTime();

        await _exchangeRateStorage.InitializeAsync(minTransactionTimestamp, tickers, cancellationToken);

        var date = DateOnly.FromDateTime(minTransactionTimestamp);

        var result = new List<MetricsStateModel>
        {
            new()
            {
                Timestamp = date.AddDays(-1).ToDateTime(TimeOnly.MaxValue, DateTimeKind.Utc),
                TotalInvestments = 0D,
                TotalHoldings = 0D,
                ProfitAndLoss = 0D,
                ReturnOfInvestments = 0D,
                AnnualizedReturn = null
            }
        };
        var cashFlowRecords = new List<KeyValueModel<DateTime, double>>();

        var utcNow = DateTime.UtcNow;
        var today = DateOnly.FromDateTime(utcNow);
        while (date <= today)
        {
            var dateWithMaxTime = date == today ? utcNow : date.ToDateTime(TimeOnly.MaxValue, DateTimeKind.Utc);
            var annualizedReturnTimestamp = date == today ? utcNow : date.AddDays(1).ToDateTime(TimeOnly.MinValue, DateTimeKind.Utc);

            var lastState = result[^1];
            var state = new MetricsStateModel { Timestamp = dateWithMaxTime, TotalInvestments = lastState.TotalInvestments, TotalHoldings = 0D };

            var transactionsToday = transactions.Where(x => DateOnly.FromDateTime(x.Timestamp) == date).OrderBy(x => x.Timestamp).ToList();
            foreach (var transaction in transactionsToday)
            {
                if (transaction.Type == (int)TransactionType.Buy || transaction.Type == (int)TransactionType.Sell)
                {
                    cashFlowRecords.Add(new KeyValueModel<DateTime, double>
                    {
                        Key = transaction.Timestamp,
                        Value = -GetImpactOnCost((TransactionType)transaction.Type, transaction.Cost)
                    });
                }

                state.TotalInvestments += GetImpactOnCost((TransactionType)transaction.Type, transaction.Cost);
            }

            var transactionsByTickers = transactionsToday.GroupBy(x => x.Ticker).ToDictionary(x => x.Key, x => x.ToList());
            foreach (var ticker in tickers)
            {
                if (transactionsByTickers.TryGetValue(ticker, out List<Data.Entities.TransactionEntity> tickerTransactions))
                {
                    amountByTickers[ticker] += tickerTransactions
                        .OrderBy(x => x.Timestamp)
                        .Sum(x => GetImpactOnAmount((TransactionType)x.Type, x.Amount));
                }

                if (amountByTickers[ticker] > 0D)
                {
                    var price = date == today
                        ? await _exchangeRateStorage.GetLatestExchangeRateAsync(ticker, cancellationToken)
                        : await _exchangeRateStorage.GetExchangeRateOnDateAsync(ticker, date, cancellationToken);

                    state.TotalHoldings += amountByTickers[ticker] * price;
                }
            }

            state.ProfitAndLoss = state.TotalHoldings - state.TotalInvestments;
            state.ReturnOfInvestments = CalculateTotalReturn(state.TotalInvestments, state.TotalHoldings);
            state.AnnualizedReturn = CalculateAnnualizedReturn(cashFlowRecords, annualizedReturnTimestamp, state.TotalHoldings)
                ?? lastState.AnnualizedReturn;

            result.Add(state);

            date = date.AddDays(1);
        }

        return result;
    }

    public static double? CalculateAnnualizedReturn(List<KeyValueModel<DateTime, double>> records, DateTime timestamp, double totalHoldings)
    {
        var cashFlowRecords = new List<KeyValueModel<DateTime, double>>(records) { new() { Key = timestamp, Value = totalHoldings } };

        try
        {
            return AnnualizedReturnCalculator.CalculateAnnualizedReturn(cashFlowRecords);
        }
        catch
        {
            return null;
        }
    }

    private static double CalculateTotalReturn(double totalInvestments, double totalHoldings)
    {
        if (totalInvestments < double.Epsilon)
        {
            return 1D;
        }

        return (totalHoldings - totalInvestments) / totalInvestments;
    }

    private static double GetImpactOnCost(TransactionType type, double value)
    {
        return type switch
        {
            TransactionType.Buy => value,
            TransactionType.Sell => -value,
            TransactionType.TransferIn or TransactionType.TransferOut => 0D,
            _ => 0D,
        };
    }

    private static double GetImpactOnAmount(TransactionType type, double value)
    {
        return type switch
        {
            TransactionType.Buy or TransactionType.TransferIn => value,
            TransactionType.Sell or TransactionType.TransferOut => -value,
            _ => 0D,
        };
    }
}
