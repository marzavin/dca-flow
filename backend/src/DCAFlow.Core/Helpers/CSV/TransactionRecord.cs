using DCAFlow.Core.Transactions.Enums;

namespace DCAFlow.Core.Helpers.CSV;

public class TransactionRecord
{
    public DateTime Timestamp { get; set; }

    public string Ticker { get; set; }

    public string Network { get; set; }

    public string Type { get; set; }

    public double Cost { get; set; }

    public double Amount { get; set; }

    public string Tag { get; set; }
}
