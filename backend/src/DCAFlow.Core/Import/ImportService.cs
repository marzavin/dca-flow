using DCAFlow.Core.Helpers;
using DCAFlow.Core.Helpers.CSV;
using DCAFlow.Core.Transactions.Enums;
using DCAFlow.Data.Entities;
using DCAFlow.Data.Repositories;
using SideEffect.Extensions;

namespace DCAFlow.Core.Import;

public class ImportService
{
    private readonly TransactionRepository _transactionRepository;

    public ImportService(TransactionRepository transactionRepository)
    {
        _transactionRepository = transactionRepository ?? throw new ArgumentNullException(nameof(transactionRepository));
    }

    public async Task ImportAsCsvAsync(Stream file, CancellationToken cancellationToken)
    {
        var importedRecords = await FileHelper.ReadTransactionsAsync(file, cancellationToken);
        if (importedRecords.IsEmpty())
        {
            return;
        }

        foreach (var record in importedRecords)
        {
            var transaction = new TransactionEntity
            {
                Ticker = record.Ticker.ToUpperInvariant(),
                Network = record.Network?.ToUpperInvariant(),
                Type = (int)Enum.Parse<TransactionType>(record.Type, true),
                Amount = record.Amount,
                Cost = record.Cost,
                Timestamp = record.Timestamp.ToUniversalTime(),
                Tags = TagHelper.NormalizeTags([record.Tag, record.Network])
            };

            await _transactionRepository.InsertAsync(transaction, cancellationToken);
        }
    }
}
