import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Account } from '../models/account.model';
import { Transaction } from '../models/transaction.model';

@Injectable()
export class BankingService {
  private readonly baseUrl = `${environment.apiUrl}/accounts`;

  constructor(private http: HttpClient) {}

  getAccounts(): Observable<Account[]> {
    return this.http.get<Account[]>(`${environment.apiUrl}/accounts`);
  }

  getTransactions(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${environment.apiUrl}/transactions`);
  }

  deposit(accountId: number, amount: number): Observable<Account> {
    return this.http.post<Account>(`${this.baseUrl}/${accountId}/deposit`, { amount });
  }

  withdraw(accountId: number, amount: number): Observable<Account> {
    return this.http.post<Account>(`${this.baseUrl}/${accountId}/withdraw`, { amount });
  }

  transfer(fromAccountId: number, toAccountId: number, amount: number): Observable<void> {
    return this.http.post<void>(`${environment.apiUrl}/accounts/transfer`, {
      fromAccountId,
      toAccountId,
      amount,
    });
  }
}
