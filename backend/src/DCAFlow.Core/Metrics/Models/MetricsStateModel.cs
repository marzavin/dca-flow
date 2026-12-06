namespace DCAFlow.Core.Metrics.Models;

public class MetricsStateModel
{
    public DateTime Timestamp { get; set; }

    public double TotalInvestments { get; set; }

    public double TotalHoldings { get; set; }

    public double ProfitAndLoss { get; set; }

    public double ReturnOfInvestments { get; set; }

    public double? AnnualizedReturn { get; set; }
}
