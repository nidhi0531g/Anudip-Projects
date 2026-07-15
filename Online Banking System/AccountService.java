package service;

import dto.Account;
import java.util.List;

public interface AccountService {

    void add(Account acc) throws Exception;

    void delete(int id) throws Exception;

    void update(Account acc) throws Exception;

    Account get(int id) throws Exception;

    List<Account> getAll() throws Exception;
}