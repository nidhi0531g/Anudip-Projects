package service;

import dto.TransactionHistory;
import java.util.List;

public interface TransactionHistoryService {

    List<TransactionHistory> getSentHistory(int accId) throws Exception;

    List<TransactionHistory> getReceivedHistory(int accId) throws Exception;
}