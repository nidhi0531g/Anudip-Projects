package service;

import dto.Transaction;

public interface TransactionService {

    void transfer(Transaction txn) throws Exception;

    void deposit(int id, double amt) throws Exception;

    void withdraw(int id, double amt) throws Exception;
}