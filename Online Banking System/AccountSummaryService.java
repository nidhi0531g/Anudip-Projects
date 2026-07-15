package service;

import dto.AccountSummary;

public interface AccountSummaryService {

    AccountSummary getSummary(int accId) throws Exception;
}